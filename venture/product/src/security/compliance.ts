import type { MemberRole } from "../auth/roles.js";

export type AuditEventType =
  | "SIGN_IN"
  | "ROLE_CHANGED"
  | "DATA_EXPORT"
  | "DELETION_REQUESTED"
  | "ADMIN_ACTION";

export interface AuditLogEntry {
  id: string;
  companyId: string;
  actorUserId: string;
  eventType: AuditEventType;
  detail: string;
  timestamp: string;
}

export interface AccessReviewEntry {
  userId: string;
  role: MemberRole;
  active: boolean;
}

export interface RetentionItem {
  id: string;
  companyId: string;
  dataClass: "privacy_mapping" | "gateway_log" | "working_draft";
  createdAtMs: number;
}

const RETENTION_MS: Record<RetentionItem["dataClass"], number> = {
  privacy_mapping: 30 * 24 * 60 * 60 * 1000, // 30 days
  gateway_log: 30 * 24 * 60 * 60 * 1000, // 30 days
  working_draft: 90 * 24 * 60 * 60 * 1000 // 90 days
};

export class ComplianceService {
  private auditLog: AuditLogEntry[] = [];
  private members = new Map<string, AccessReviewEntry[]>();
  private retentionItems: RetentionItem[] = [];

  recordAuditEvent(input: Omit<AuditLogEntry, "id" | "timestamp">): AuditLogEntry {
    const entry: AuditLogEntry = {
      ...input,
      id: `AUD-${this.auditLog.length + 1}`,
      timestamp: new Date().toISOString()
    };
    this.auditLog.push(entry);
    return entry;
  }

  // Strictly readable by the company's owner only
  getAuditLogForOwner(companyId: string, callerRole: MemberRole): AuditLogEntry[] {
    if (callerRole !== "owner") {
      throw new Error("FORBIDDEN: only the company owner may read the audit log");
    }
    return this.auditLog.filter((e) => e.companyId === companyId);
  }

  setCompanyMembers(companyId: string, list: AccessReviewEntry[]) {
    this.members.set(companyId, list);
  }

  generateAccessReview(companyId: string, callerRole: MemberRole): AccessReviewEntry[] {
    if (callerRole !== "owner") {
      throw new Error("FORBIDDEN: only the company owner may run access reviews");
    }
    return [...(this.members.get(companyId) ?? [])];
  }

  trackRetentionItem(item: RetentionItem) {
    this.retentionItems.push(item);
  }

  purgeExpiredRecords(nowMs: number): { purgedCount: number; remainingCount: number } {
    const before = this.retentionItems.length;
    this.retentionItems = this.retentionItems.filter((item) => {
      const ttl = RETENTION_MS[item.dataClass];
      return nowMs - item.createdAtMs <= ttl;
    });
    return {
      purgedCount: before - this.retentionItems.length,
      remainingCount: this.retentionItems.length
    };
  }
}