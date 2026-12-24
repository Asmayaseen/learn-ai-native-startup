import { describe, it, expect } from "vitest";
import { SelfImprovementEngine } from "../../src/learning/self-improvement.js";

describe("Step 43 — Experience, Tenant-Scoped Memory, Dreaming & Eval Gate", () => {
  it("LRN-01: records one experience row per finished assignment", () => {
    const engine = new SelfImprovementEngine();
    engine.recordExperience({
      id: "exp-1",
      companyId: "shop-a",
      correlationId: "corr-1",
      sourceKind: "human_correction",
      summary: "Fuel marked personal",
      acceptedOutput: "owner_draw",
      costUsd: 0.01
    });
    expect(engine.getExperienceForCompany("shop-a")).toHaveLength(1);
    expect(engine.getExperienceForCompany("shop-b")).toHaveLength(0);
  });

  it("LRN-02: memory search for Shop A never returns Shop B lesson even on identical query", () => {
    const engine = new SelfImprovementEngine();
    engine.addApprovedMemory({
      id: "mem-b",
      companyId: "shop-b",
      scope: "company",
      text: "Fuel is always personal for owner van",
      provenanceIds: ["exp-b1"],
      version: "1.0.0",
      status: "approved"
    });
    expect(engine.searchMemory("shop-a", "fuel")).toHaveLength(0);
    expect(engine.searchMemory("shop-b", "fuel")).toHaveLength(1);
  });

  it("LRN-03: dreaming writes ONLY to candidates and leaves memory byte-for-byte unchanged", () => {
    const engine = new SelfImprovementEngine();
    engine.recordExperience({
      id: "exp-a1",
      companyId: "shop-a",
      correlationId: "c-a1",
      sourceKind: "human_correction",
      summary: "Split invoice",
      acceptedOutput: "split_ok",
      costUsd: 0.02
    });
    const before = engine.snapshotMemoryJson();
    const cand = engine.runDream("shop-a", "dream-cheap-model", "Check for split supplier invoices.");
    const after = engine.snapshotMemoryJson();

    expect(cand.status).toBe("pending_gate");
    expect(after).toBe(before);
  });

  it("LRN-04: rejects customer-document-only candidate and enforces held-out cases + independent judge", () => {
    const engine = new SelfImprovementEngine();
    engine.recordExperience({
      id: "exp-doc",
      companyId: "shop-a",
      correlationId: "c-doc",
      sourceKind: "customer_document_only",
      summary: "Raw invoice text",
      acceptedOutput: "none",
      costUsd: 0.01
    });
    const badCand = engine.runDream("shop-a", "dream-model", "Always pay supplier X first.");
    expect(badCand.status).toBe("rejected");

    engine.recordExperience({
      id: "exp-good",
      companyId: "shop-b",
      correlationId: "c-good",
      sourceKind: "human_correction",
      summary: "Owner correction",
      acceptedOutput: "ok",
      costUsd: 0.01
    });
    const goodCand = engine.runDream("shop-b", "proposer-a", "Treat supplier refund as contra-expense.");

    // Same judge as proposer -> rejected
    expect(
      engine.evaluateCandidate(goodCand.id, {
        judgeModel: "proposer-a",
        usesHeldOutCasesOnly: true,
        heldOutScorePercent: 95
      }).passed
    ).toBe(false);

    // Non-held-out cases -> rejected
    expect(
      engine.evaluateCandidate(goodCand.id, {
        judgeModel: "judge-b",
        usesHeldOutCasesOnly: false,
        heldOutScorePercent: 95
      }).passed
    ).toBe(false);

    // Held-out + independent judge + >= 90% -> passed
    expect(
      engine.evaluateCandidate(goodCand.id, {
        judgeModel: "judge-b",
        usesHeldOutCasesOnly: true,
        heldOutScorePercent: 92
      }).passed
    ).toBe(true);
  });
});