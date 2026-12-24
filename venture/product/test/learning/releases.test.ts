import { describe, it, expect } from "vitest";
import { ReleaseManager } from "../../src/learning/releases.js";
import { parseStatementLine } from "../../src/tools/parse-statement-line.js";

describe("Step 44 — Immutable Releases, 10% Canary, Rollback, Budget & Typed Tool", () => {
  it("REL-01: creates immutable releases and blocks promotion if privacy canary failed", () => {
    const rm = new ReleaseManager();
    expect(() =>
      rm.createRelease({ companyId: "shop-a", candidateIds: ["c1"], approvedBy: "owner", privacyCanaryPassed: false })
    ).toThrow("PRIVACY_CANARY_FAILED");

    const r1 = rm.createRelease({ companyId: "shop-a", candidateIds: ["c1"], approvedBy: "owner", privacyCanaryPassed: true });
    expect(Object.isFrozen(r1)).toBe(true);
    expect(Object.isFrozen(r1.candidateIds)).toBe(true);
  });

  it("REL-02: routes ~1 in 10 assignments to canary strictly per company, and rolls back auto/manual", () => {
    const rm = new ReleaseManager();
    const r1 = rm.createRelease({ companyId: "shop-a", candidateIds: ["c1"], approvedBy: "owner", privacyCanaryPassed: true });
    const r2 = rm.createRelease({ companyId: "shop-a", candidateIds: ["c2"], approvedBy: "owner", privacyCanaryPassed: true });
    rm.createRelease({ companyId: "shop-b", candidateIds: ["cb1"], approvedBy: "owner-b", privacyCanaryPassed: true });

    rm.startCanary("shop-a", r2.releaseId);

    // 10 assignments -> index 0 goes to canary, others stay on r1
    expect(rm.selectReleaseForAssignment("shop-a", 0).releaseId).toBe(r2.releaseId);
    expect(rm.selectReleaseForAssignment("shop-a", 1).releaseId).toBe(r1.releaseId);
    // Shop B never gets Shop A's canary
    expect(rm.selectReleaseForAssignment("shop-b", 0).companyId).toBe("shop-b");

    // Auto-rollback if canary autonomy is worse
    expect(rm.evaluateCanary("shop-a", 0.7, 0.6)).toBe("AUTO_ROLLED_BACK");
    expect(rm.getActiveRelease("shop-a")?.releaseId).toBe(r1.releaseId);

    // Promote when equal/better, then manual rollback in one step
    rm.startCanary("shop-a", r2.releaseId);
    expect(rm.evaluateCanary("shop-a", 0.7, 0.8)).toBe("PROMOTED");
    expect(rm.getActiveRelease("shop-a")?.releaseId).toBe(r2.releaseId);
    expect(rm.rollback("shop-a").releaseId).toBe(r1.releaseId);
  });

  it("REL-03: enforces learning budget and 3-failed-dreams stop rule", () => {
    const rm = new ReleaseManager();
    rm.setBudget({ companyId: "shop-a", monthlyBudgetUsd: 10, spentUsd: 10, consecutiveFailedDreams: 0 });
    expect(rm.canRunDream("shop-a").allowed).toBe(false);

    rm.setBudget({ companyId: "shop-b", monthlyBudgetUsd: 10, spentUsd: 2, consecutiveFailedDreams: 3 });
    expect(rm.canRunDream("shop-b").allowed).toBe(false);
  });

  it("TOOL-01: typed tool parseStatementLine calls zero models and parses exact cents", () => {
    const parsed = parseStatementLine("2026-12-15|METRO FLOUR|4,250.50");
    expect(parsed.date).toBe("2026-12-15");
    expect(parsed.description).toBe("METRO FLOUR");
    expect(parsed.amountCents).toBe(425050);
    expect(parsed.modelCallsUsed).toBe(0);
  });
});