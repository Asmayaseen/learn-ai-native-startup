import { describe, it, expect } from "vitest";
import { INTERNAL_TENANT_ID, InternalWorkersService } from "../../src/platform/internal-workers.js";

describe("Step 46 — Internal Workers Role Contracts, Escalation & Tenant Isolation", () => {
  it("INT-01: support triage handles FAQ alone and escalates SEV-0 / high refunds with SLA", () => {
    const svc = new InternalWorkersService();

    const faq = svc.runSupportTriage({ callerTenantId: INTERNAL_TENANT_ID, category: "faq" });
    expect(faq.action).toBe("HANDLED_ALONE");

    const leak = svc.runSupportTriage({ callerTenantId: INTERNAL_TENANT_ID, category: "suspected_leak" });
    expect(leak.action).toBe("ESCALATED");
    expect(leak.escalatedToRole).toBe("security_owner");
    expect(leak.slaMinutes).toBe(15);

    const refund = svc.runSupportTriage({ callerTenantId: INTERNAL_TENANT_ID, category: "refund_above_limit" });
    expect(refund.action).toBe("ESCALATED");
    expect(refund.escalatedToRole).toBe("backup_ops");
  });

  it("INT-02: renewal tracker drafts reminders alone and escalates discounts to owner", () => {
    const svc = new InternalWorkersService();

    const draft = svc.runRenewalTracking({ callerTenantId: INTERNAL_TENANT_ID, actionRequested: "draft_reminder" });
    expect(draft.action).toBe("HANDLED_ALONE");

    const discount = svc.runRenewalTracking({ callerTenantId: INTERNAL_TENANT_ID, actionRequested: "apply_discount" });
    expect(discount.action).toBe("ESCALATED");
    expect(discount.escalatedToRole).toBe("owner");
  });

  it("INT-03: internal workers refuse calls outside internal:ledger-desk tenant", () => {
    const svc = new InternalWorkersService();
    expect(() => svc.runSupportTriage({ callerTenantId: "shop-a", category: "faq" })).toThrow("TENANT_ISOLATION_DENIED");
    expect(() => svc.runRenewalTracking({ callerTenantId: "shop-b", actionRequested: "check_status" })).toThrow("TENANT_ISOLATION_DENIED");
  });
});