export interface TenantContext {
  companyId: string;
  userId: string;
  role: "owner" | "reviewer" | "worker";
}

export interface LedgerEntry {
  id: string;
  idempotencyKey: string;
  description: string;
  amount: string; // exact decimal string
  currency: string;
  category: string;
  ruleRef: string;
  receiptHash?: string;
}

export interface EvidenceRecord {
  id: string;
  companyId: string;
  action: string;
  decision: "ALLOWED" | "REFUSED" | "PENDING_APPROVAL" | "OUTCOME_UNKNOWN";
  reason: string;
  idempotencyKey?: string;
  timestamp: string;
}

export interface LedgerPort {
  listEntries(ctx: TenantContext): LedgerEntry[];
  postEntry(ctx: TenantContext, entry: Omit<LedgerEntry, "id">): { status: "POSTED" | "ALREADY_POSTED"; entry: LedgerEntry };
  getEvidence(ctx: TenantContext): EvidenceRecord[];
  recordEvidence(record: Omit<EvidenceRecord, "id" | "timestamp">): EvidenceRecord;
}

// In-memory Fake adapter (strictly scoped by ctx.companyId)
export class FakeLedgerAdapter implements LedgerPort {
  private entries = new Map<string, LedgerEntry[]>();
  private evidence = new Map<string, EvidenceRecord[]>();

  private getCompanyEntries(companyId: string): LedgerEntry[] {
    if (!this.entries.has(companyId)) this.entries.set(companyId, []);
    return this.entries.get(companyId)!;
  }

  private getCompanyEvidence(companyId: string): EvidenceRecord[] {
    if (!this.evidence.has(companyId)) this.evidence.set(companyId, []);
    return this.evidence.get(companyId)!;
  }

  listEntries(ctx: TenantContext): LedgerEntry[] {
    return [...this.getCompanyEntries(ctx.companyId)];
  }

  postEntry(ctx: TenantContext, entry: Omit<LedgerEntry, "id">): { status: "POSTED" | "ALREADY_POSTED"; entry: LedgerEntry } {
    const list = this.getCompanyEntries(ctx.companyId);
    const existing = list.find((e) => e.idempotencyKey === entry.idempotencyKey);
    if (existing) {
      return { status: "ALREADY_POSTED", entry: existing };
    }
    const created: LedgerEntry = { ...entry, id: `ENT-${list.length + 1}` };
    list.push(created);
    return { status: "POSTED", entry: created };
  }

  getEvidence(ctx: TenantContext): EvidenceRecord[] {
    return [...this.getCompanyEvidence(ctx.companyId)];
  }

  recordEvidence(record: Omit<EvidenceRecord, "id" | "timestamp">): EvidenceRecord {
    const list = this.getCompanyEvidence(record.companyId);
    const ev: EvidenceRecord = {
      ...record,
      id: `EV-${list.length + 1}`,
      timestamp: new Date().toISOString()
    };
    list.push(ev);
    return ev;
  }
}

// Governed Door pipeline: Identity -> Authority -> Rules -> Approval -> Idempotency -> Evidence
export function governedPostEntry(
  port: LedgerPort,
  ctx: TenantContext,
  entry: Omit<LedgerEntry, "id">,
  approvalThreshold = 5000,
  approved = false
): { status: "POSTED" | "ALREADY_POSTED" | "REFUSED" | "PENDING_APPROVAL"; reason: string; entry?: LedgerEntry } {
  if (!ctx.companyId || !ctx.userId) {
    return { status: "REFUSED", reason: "Missing verified tenant context." };
  }
  if (ctx.role !== "owner" && ctx.role !== "reviewer" && ctx.role !== "worker") {
    port.recordEvidence({ companyId: ctx.companyId, action: "post_entry", decision: "REFUSED", reason: "Invalid role." });
    return { status: "REFUSED", reason: "Insufficient role authority." };
  }

  const numericAmount = Number(entry.amount);
  if (Number.isNaN(numericAmount) || numericAmount <= 0) {
    port.recordEvidence({ companyId: ctx.companyId, action: "post_entry", decision: "REFUSED", reason: "Unreadable or invalid amount." });
    return { status: "REFUSED", reason: "Unreadable or invalid amount; ask owner first." };
  }

  // Check duplicate receipt hash
  if (entry.receiptHash) {
    const duplicate = port.listEntries(ctx).find((e) => e.receiptHash === entry.receiptHash);
    if (duplicate && duplicate.idempotencyKey !== entry.idempotencyKey) {
      port.recordEvidence({ companyId: ctx.companyId, action: "post_entry", decision: "REFUSED", reason: "Possible duplicate receipt hash." });
      return { status: "REFUSED", reason: "Possible duplicate receipt detected; flagged for review." };
    }
  }

  // Threshold approval gate
  if (numericAmount > approvalThreshold && !approved) {
    port.recordEvidence({
      companyId: ctx.companyId,
      action: "post_entry",
      decision: "PENDING_APPROVAL",
      reason: `Amount ${entry.amount} ${entry.currency} exceeds approval threshold (${approvalThreshold}).`,
      idempotencyKey: entry.idempotencyKey
    });
    return { status: "PENDING_APPROVAL", reason: "Waiting for reviewer approval." };
  }

  // Write intent / evidence before posting
  const posted = port.postEntry(ctx, entry);
  port.recordEvidence({
    companyId: ctx.companyId,
    action: "post_entry",
    decision: "ALLOWED",
    reason: posted.status === "ALREADY_POSTED" ? "Idempotent replay skipped duplicate write." : `Posted via ${entry.ruleRef}.`,
    idempotencyKey: entry.idempotencyKey
  });

  return { status: posted.status, reason: "OK", entry: posted.entry };
}