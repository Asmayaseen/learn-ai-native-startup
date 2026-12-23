import { describe, it, expect } from "vitest";
import { validateBankImport } from "../../src/import/csv-importer.js";

describe("Step 26 — Governed Import Validation", () => {
  it("IMP-01: accepts valid rows and refuses malformed bank export rows", () => {
    const res = validateBankImport([
      { date: "2026-12-01", description: "METRO FLOUR", amount: "4250.00", currency: "PKR" },
      { date: "bad-date", description: "BROKEN", amount: "100.00", currency: "PKR" },
      { date: "2026-12-02", description: "BAD AMOUNT", amount: "abc", currency: "PKR" },
      { date: "2026-12-03", description: "NO CURRENCY", amount: "200.00", currency: "" }
    ]);

    expect(res.accepted).toHaveLength(1);
    expect(res.rejected).toHaveLength(3);
  });
});