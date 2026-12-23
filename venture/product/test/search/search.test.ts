import { describe, it, expect } from "vitest";
import { HybridSearchIndex } from "../../src/search/hybrid-search.js";

describe("Step 32 — Hybrid Search by Meaning (Citations, Abstention, KSoR & Tenant Walls)", () => {
  const setup = () => {
    const idx = new HybridSearchIndex();
    idx.ingestPassage({
      id: "p1",
      orgId: "shop-a",
      sourceKind: "customer_policy",
      document: "expense-policy.md",
      line: 12,
      text: "Vehicle running costs for business deliveries are reimbursable with receipt."
    });
    idx.ingestPassage({
      id: "p2",
      orgId: "shop-a",
      sourceKind: "customer_policy",
      document: "suppliers.md",
      line: 4,
      text: "SUP-4471 Metro Flour is an approved recurring supplier."
    });
    idx.ingestPassage({
      id: "pB",
      orgId: "shop-b",
      sourceKind: "customer_policy",
      document: "shop-b-secret.md",
      line: 1,
      text: "Shop B secret van fuel bonus policy."
    });
    idx.ingestPassage({
      id: "k1",
      orgId: "GLOBAL_KSOR",
      sourceKind: "ksor_rule",
      document: "ksor/rule-03.md",
      line: 1,
      version: "v1",
      admitted: true,
      text: "Supplier refunds are recorded as contra-expense, never as revenue."
    });
    idx.ingestPassage({
      id: "kDraft",
      orgId: "GLOBAL_KSOR",
      sourceKind: "ksor_rule",
      document: "ksor/draft-99.md",
      line: 1,
      version: "draft",
      admitted: false,
      text: "DRAFT: Secret crypto staking rule."
    });
    return idx;
  };

  it("SRCH-01: finds paraphrased policy by meaning and cites document + line", () => {
    const idx = setup();
    const res = idx.search("shop-a", "can we claim van fuel");
    expect(res.abstained).toBe(false);
    expect(res.hits[0].document).toBe("expense-policy.md");
    expect(res.hits[0].line).toBe(12);
    expect(res.answer).toContain("expense-policy.md, line 12");
  });

  it("SRCH-02: never returns Shop B passage even if it matches query words closer", () => {
    const idx = setup();
    const res = idx.search("shop-a", "Shop B secret van fuel bonus policy");
    expect(res.hits.some((h) => h.document === "shop-b-secret.md")).toBe(false);
  });

  it("SRCH-03: abstains plainly when documents do not answer", () => {
    const idx = setup();
    const res = idx.search("shop-a", "corporate tax rate in Japan");
    expect(res.abstained).toBe(true);
    expect(res.answer).toContain("do not answer");
  });

  it("SRCH-04: returns admitted KSoR rules with version and never returns drafts", () => {
    const idx = setup();
    const admitted = idx.search("shop-a", "supplier refunds contra-expense");
    expect(admitted.abstained).toBe(false);
    expect(admitted.hits[0].version).toBe("v1");

    const draft = idx.search("shop-a", "crypto staking rule");
    expect(draft.abstained).toBe(true);
  });

  it("SRCH-05: re-ingesting same document and line creates no duplicates", () => {
    const idx = setup();
    const insertedAgain = idx.ingestPassage({
      id: "p1-dup",
      orgId: "shop-a",
      sourceKind: "customer_policy",
      document: "expense-policy.md",
      line: 12,
      text: "Duplicate"
    });
    expect(insertedAgain).toBe(false);
  });
});