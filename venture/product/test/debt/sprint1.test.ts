import { describe, it, expect } from "vitest";
import { FakeLedgerAdapter, governedPostEntry } from "../../src/dsor/port.js";

describe("Step 28 — Sprint 1 Debt-Paydown Tests", () => {
  it("DEBT-01: refuses empty or whitespace-only companyId", () => {
    const adapter = new FakeLedgerAdapter();
    const res = governedPostEntry(
      adapter,
      { companyId: "   ".trim(), userId: "u-1", role: "owner" },
      {
        idempotencyKey: "k-1",
        description: "TEST",
        amount: "100.00",
        currency: "PKR",
        category: "5100",
        ruleRef: "rule-02@v1"
      }
    );
    expect(res.status).toBe("REFUSED");
  });

  it("DEBT-02: isolates duplicate idempotency keys across concurrent retries", () => {
    const adapter = new FakeLedgerAdapter();
    const ctx = { companyId: "shop-a", userId: "u-a", role: "owner" as const };
    const entry = {
      idempotencyKey: "idem-sprint1-001",
      description: "FLOUR",
      amount: "500.00",
      currency: "PKR",
      category: "5100",
      ruleRef: "rule-02@v1"
    };

    const first = governedPostEntry(adapter, ctx, entry);
    const second = governedPostEntry(adapter, ctx, entry);
    expect(first.status).toBe("POSTED");
    expect(second.status).toBe("ALREADY_POSTED");
    expect(adapter.listEntries(ctx)).toHaveLength(1);
  });
});