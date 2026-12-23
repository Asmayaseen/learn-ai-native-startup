import { describe, it, expect } from "vitest";
import { matchBankLine, type BankLine, type Transaction } from "./match.js";

const BUSINESS_CURRENCY = "PKR";

describe("matchBankLine", () => {
  it("1. matches a single exact transaction on the same day", () => {
    const line: BankLine = { id: "L1", date: "2026-12-10", amount: -4250, currency: "PKR", description: "METRO FLOUR" };
    const txs: Transaction[] = [
      { id: "T1", date: "2026-12-10", amount: -4250, currency: "PKR", description: "Metro Flour Supply" }
    ];
    const res = matchBankLine(line, txs, BUSINESS_CURRENCY);
    expect(res.status).toBe("matched");
    if (res.status === "matched") expect(res.transactionId).toBe("T1");
  });

  it("2. matches when date is within 3 calendar days", () => {
    const line: BankLine = { id: "L2", date: "2026-12-12", amount: -1500, currency: "PKR", description: "ELECTRICITY" };
    const txs: Transaction[] = [
      { id: "T2", date: "2026-12-10", amount: -1500, currency: "PKR", description: "KE Bill" }
    ];
    const res = matchBankLine(line, txs, BUSINESS_CURRENCY);
    expect(res.status).toBe("matched");
    if (res.status === "matched") expect(res.transactionId).toBe("T2");
  });

  it("3. returns no_match when date is more than 3 days apart", () => {
    const line: BankLine = { id: "L3", date: "2026-12-15", amount: -1500, currency: "PKR", description: "ELECTRICITY" };
    const txs: Transaction[] = [
      { id: "T3", date: "2026-12-10", amount: -1500, currency: "PKR", description: "KE Bill" }
    ];
    expect(matchBankLine(line, txs, BUSINESS_CURRENCY).status).toBe("no_match");
  });

  it("4. returns ambiguous when two transactions match and no reference breaks the tie", () => {
    const line: BankLine = { id: "L4", date: "2026-12-10", amount: -1000, currency: "PKR", description: "SUPPLIER" };
    const txs: Transaction[] = [
      { id: "T4a", date: "2026-12-10", amount: -1000, currency: "PKR", description: "Supplier A" },
      { id: "T4b", date: "2026-12-10", amount: -1000, currency: "PKR", description: "Supplier B" }
    ];
    const res = matchBankLine(line, txs, BUSINESS_CURRENCY);
    expect(res.status).toBe("ambiguous");
    if (res.status === "ambiguous") expect(res.candidateIds).toEqual(["T4a", "T4b"]);
  });

  it("5. uses reference (case-insensitive, trimmed) to break a tie", () => {
    const line: BankLine = { id: "L5", date: "2026-12-10", amount: -1000, currency: "PKR", reference: " inv-99 ", description: "SUPPLIER" };
    const txs: Transaction[] = [
      { id: "T5a", date: "2026-12-10", amount: -1000, currency: "PKR", reference: "INV-88", description: "Supplier A" },
      { id: "T5b", date: "2026-12-10", amount: -1000, currency: "PKR", reference: "INV-99", description: "Supplier B" }
    ];
    const res = matchBankLine(line, txs, BUSINESS_CURRENCY);
    expect(res.status).toBe("matched");
    if (res.status === "matched") expect(res.transactionId).toBe("T5b");
  });

  it("6. does not match a refund (+500) to a debit (-500)", () => {
    const line: BankLine = { id: "L6", date: "2026-12-10", amount: 500, currency: "PKR", description: "REFUND" };
    const txs: Transaction[] = [
      { id: "T6", date: "2026-12-10", amount: -500, currency: "PKR", description: "Purchase" }
    ];
    expect(matchBankLine(line, txs, BUSINESS_CURRENCY).status).toBe("no_match");
  });

  it("7. returns no_match for a foreign currency bank line", () => {
    const line: BankLine = { id: "L7", date: "2026-12-10", amount: -50, currency: "USD", description: "HOSTING" };
    const txs: Transaction[] = [
      { id: "T7", date: "2026-12-10", amount: -50, currency: "USD", description: "Hosting USD" }
    ];
    expect(matchBankLine(line, txs, BUSINESS_CURRENCY).status).toBe("no_match");
  });

  it("8. returns no_match for a split payment (no single transaction equals total)", () => {
    const line: BankLine = { id: "L8", date: "2026-12-10", amount: -2000, currency: "PKR", description: "BATCH" };
    const txs: Transaction[] = [
      { id: "T8a", date: "2026-12-10", amount: -1200, currency: "PKR", description: "Part 1" },
      { id: "T8b", date: "2026-12-10", amount: -800, currency: "PKR", description: "Part 2" }
    ];
    expect(matchBankLine(line, txs, BUSINESS_CURRENCY).status).toBe("no_match");
  });
});