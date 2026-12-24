export interface ExternalTokenRecord {
  companyId: string;
  realmId: string;
  tokenKey: string; // e.g. org:<companyId>:qbo
}

export class QboSandboxAdapter {
  private tokens = new Map<string, ExternalTokenRecord>();
  private postedByIdemKey = new Map<string, { companyId: string; realmId: string; externalId: string }>();

  // Connector capabilities declared per DSoR contract
  readonly capabilities = {
    supportsDownstreamIdempotencyKey: true,
    supportsOutcomeLookup: true,
    requiresRereadBeforeWrite: true
  };

  connectCompany(companyId: string, realmId: string) {
    const tokenKey = `org:${companyId}:qbo`;
    this.tokens.set(companyId, { companyId, realmId, tokenKey });
  }

  getTokenForCompany(companyId: string): ExternalTokenRecord {
    const rec = this.tokens.get(companyId);
    if (!rec) throw new Error(`QBO_NOT_CONNECTED: ${companyId}`);
    return rec;
  }

  // Handles timeouts as OUTCOME_UNKNOWN — never blindly retries
  postJournalDraft(
    companyId: string,
    idempotencyKey: string,
    opts?: { simulateTimeout?: boolean }
  ): { status: "POSTED" | "ALREADY_POSTED" | "OUTCOME_UNKNOWN"; externalId?: string } {
    const tok = this.getTokenForCompany(companyId);
    const existing = this.postedByIdemKey.get(`${companyId}:${idempotencyKey}`);
    if (existing) {
      return { status: "ALREADY_POSTED", externalId: existing.externalId };
    }
    if (opts?.simulateTimeout) {
      return { status: "OUTCOME_UNKNOWN" };
    }
    const externalId = `qbo-${tok.realmId}-${idempotencyKey}`;
    this.postedByIdemKey.set(`${companyId}:${idempotencyKey}`, {
      companyId,
      realmId: tok.realmId,
      externalId
    });
    return { status: "POSTED", externalId };
  }

  reconcileOutcome(companyId: string, idempotencyKey: string): "FOUND" | "NEEDS_HUMAN" {
    const existing = this.postedByIdemKey.get(`${companyId}:${idempotencyKey}`);
    return existing ? "FOUND" : "NEEDS_HUMAN";
  }
}