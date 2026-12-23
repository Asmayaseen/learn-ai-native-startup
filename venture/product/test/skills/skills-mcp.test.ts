import { describe, it, expect } from "vitest";
import { McpSkillsService } from "../../src/mcp/skills-server.js";
import { ComplianceService } from "../../src/security/compliance.js";

describe("Step 39 — Skills over MCP (Tenant Isolation, Private Caching, Approval & Connect Rules)", () => {
  it("SKL-01: never lists or serves Company A skill to Company B, and caches privately", () => {
    const compliance = new ComplianceService();
    const svc = new McpSkillsService(compliance);

    svc.addSkillDraft({
      id: "ledger-desk-monthly-close",
      scope: "shared",
      version: "1.0.0",
      ksorRef: "ksor/close-v1",
      content: "Shared firm monthly close method."
    });
    svc.approveSkill("ledger-desk-monthly-close", "1.0.0", "expert-1", "human:expert", "shop-a");

    svc.addSkillDraft({
      id: "shop-a-rules",
      scope: "company",
      companyId: "shop-a",
      version: "1.0.0",
      content: "Fuel is always the van, never personal."
    });
    svc.approveSkill("shop-a-rules", "1.0.0", "owner-a", "owner", "shop-a");

    const listA = svc.listSkillsForCaller("shop-a", "owner");
    expect(listA.cacheControl).toBe("private, no-store");
    expect(listA.data.map((s) => s.id)).toContain("shop-a-rules");

    const listB = svc.listSkillsForCaller("shop-b", "owner");
    expect(listB.cacheControl).toBe("private, no-store");
    expect(listB.data.map((s) => s.id)).not.toContain("shop-a-rules");
    expect(() => svc.getSkillForCaller("shop-b", "owner", "shop-a-rules")).toThrow("SKILL_NOT_FOUND_OR_FORBIDDEN");
  });

  it("SKL-02: never serves draft versions and records approvals in owner audit log", () => {
    const compliance = new ComplianceService();
    const svc = new McpSkillsService(compliance);

    svc.addSkillDraft({ id: "shop-a-draft", scope: "company", companyId: "shop-a", version: "0.1.0", content: "Draft rule" });
    expect(() => svc.getSkillForCaller("shop-a", "owner", "shop-a-draft")).toThrow("SKILL_NOT_FOUND_OR_FORBIDDEN");

    svc.approveSkill("shop-a-draft", "0.1.0", "owner-a", "owner", "shop-a");
    expect(svc.getSkillForCaller("shop-a", "owner", "shop-a-draft").cacheControl).toBe("private, no-store");
    expect(compliance.getAuditLogForOwner("shop-a", "owner")).toHaveLength(1);
  });

  it("SKL-03: enforces company owner connection rules at sign-in/listing", () => {
    const svc = new McpSkillsService();
    svc.setAllowedConnectRoles("shop-a", ["owner", "reviewer"]);

    expect(() => svc.listSkillsForCaller("shop-a", "viewer")).toThrow("CONNECT_FORBIDDEN");
    expect(() => svc.listSkillsForCaller("shop-a", "reviewer")).not.toThrow();
  });
});