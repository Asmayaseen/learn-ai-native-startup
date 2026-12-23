import { describe, it, expect } from "vitest";
import { ComplianceService } from "../../src/security/compliance.js";

describe("Step 33 — Audit Logging, Access Reviews & Data Retention", () => {
  it("COMP-01: audit log is owner-only and strictly isolated per company", () => {
    const svc = new ComplianceService();
    svc.recordAuditEvent({ companyId: "shop-a", actorUserId: "u-a", eventType: "SIGN_IN", detail: "Owner signed in" });
    svc.recordAuditEvent({ companyId: "shop-b", actorUserId: "u-b", eventType: "ROLE_CHANGED", detail: "Viewer added" });

    expect(svc.getAuditLogForOwner("shop-a", "owner")).toHaveLength(1);
    expect(() => svc.getAuditLogForOwner("shop-a", "viewer")).toThrow("FORBIDDEN");
    expect(() => svc.getAuditLogForOwner("shop-a", "reviewer")).toThrow("FORBIDDEN");
  });

  it("COMP-02: access review returns only the caller company's members to its owner", () => {
    const svc = new ComplianceService();
    svc.setCompanyMembers("shop-a", [{ userId: "u-a", role: "owner", active: true }]);
    svc.setCompanyMembers("shop-b", [{ userId: "u-b", role: "owner", active: true }]);

    const review = svc.generateAccessReview("shop-a", "owner");
    expect(review).toHaveLength(1);
    expect(review[0].userId).toBe("u-a");
    expect(() => svc.generateAccessReview("shop-a", "reviewer")).toThrow("FORBIDDEN");
  });

  it("COMP-03: retention job purges expired records and keeps active ones", () => {
    const svc = new ComplianceService();
    const now = 100 * 24 * 60 * 60 * 1000;
    svc.trackRetentionItem({ id: "old-1", companyId: "shop-a", dataClass: "privacy_mapping", createdAtMs: now - 40 * 24 * 60 * 60 * 1000 });
    svc.trackRetentionItem({ id: "new-1", companyId: "shop-a", dataClass: "privacy_mapping", createdAtMs: now - 5 * 24 * 60 * 60 * 1000 });

    const res = svc.purgeExpiredRecords(now);
    expect(res.purgedCount).toBe(1);
    expect(res.remainingCount).toBe(1);
  });
});