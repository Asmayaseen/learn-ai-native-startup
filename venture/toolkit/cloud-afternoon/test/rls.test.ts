import { describe, it, expect } from "vitest";
import { queryNotesWithRls, incrementCompanyCounter, type NoteRow } from "../src/index.js";

const SAMPLE_ROWS: NoteRow[] = [
  { company_id: "shop-a", body: "Shop A: Flour delivery paid on Dec 10" },
  { company_id: "shop-b", body: "Shop B: Packaging boxes ordered on Dec 11" }
];

describe("Multi-tenant RLS & Durable Object isolation", () => {
  it("1. query as company A returns only A's rows", () => {
    const rows = queryNotesWithRls(SAMPLE_ROWS, "shop-a");
    expect(rows).toHaveLength(1);
    expect(rows[0].company_id).toBe("shop-a");
  });

  it("2. query as company A filtering for company B returns nothing", () => {
    const rows = queryNotesWithRls(SAMPLE_ROWS, "shop-a", "shop-b");
    expect(rows).toHaveLength(0);
  });

  it("3. query with no company set returns nothing, not everything", () => {
    const rows = queryNotesWithRls(SAMPLE_ROWS, null);
    expect(rows).toHaveLength(0);
  });

  it("4. fails to isolate when FORCE ROW LEVEL SECURITY is removed", () => {
    const leakedRows = queryNotesWithRls(SAMPLE_ROWS, "shop-a", "shop-b", false);
    expect(leakedRows).toHaveLength(1);
    expect(leakedRows[0].company_id).toBe("shop-b");
  });

  it("5. keeps Durable Object counters separate per company name", () => {
    const a1 = incrementCompanyCounter("shop-a");
    const b1 = incrementCompanyCounter("shop-b");
    const a2 = incrementCompanyCounter("shop-a");
    expect(a1.count).toBe(1);
    expect(b1.count).toBe(1);
    expect(a2.count).toBe(2);
  });
});