import { describe, it, expect } from "vitest";

interface EdgeCase {
  id: string;
  scenario: string;
  expectedRule: string;
  whyGenericFails: string;
}

const EDGE_CASES: EdgeCase[] = [
  { id: "EC-01", scenario: "Supplier credit note reversing last month's invoice", expectedRule: "contra_expense_prior_ref", whyGenericFails: "Generic bots often book credit notes as positive sales revenue." },
  { id: "EC-02", scenario: "Bank feed duplicates refund with inverted sign", expectedRule: "dedupe_refund_pair", whyGenericFails: "Simple hash checks miss sign-inverted duplicate refunds." },
  { id: "EC-03", scenario: "Single supplier invoice split across two deliveries", expectedRule: "link_split_invoice", whyGenericFails: "Generic categorization flags the second payment as a duplicate." },
  { id: "EC-04", scenario: "Owner van fuel mixed with personal trip", expectedRule: "ask_owner_split", whyGenericFails: "Auto-categorizing 100% as business expense misstates profit." },
  { id: "EC-05", scenario: "Cash-basis shop paid on 2nd for prior month utilities", expectedRule: "cash_date_period", whyGenericFails: "Confuses accrual invoice date with cash payment date." },
  { id: "EC-06", scenario: "Cash takings deposited net of card-terminal fee", expectedRule: "gross_sales_plus_fee", whyGenericFails: "Understates gross revenue and hides processing fees." },
  { id: "EC-07", scenario: "Owner cash withdrawal from register for supplier", expectedRule: "petty_cash_reconcile", whyGenericFails: "Marks withdrawal as owner draw instead of COGS." },
  { id: "EC-08", scenario: "Missing receipt above shop's approval threshold", expectedRule: "escalate_reviewer", whyGenericFails: "Posts entry silently without required documentation." },
  { id: "EC-09", scenario: "Zero-amount test charge from new payment processor", expectedRule: "ignore_zero_auth", whyGenericFails: "Creates noise in exception queues." },
  { id: "EC-10", scenario: "Supplier billed in USD, paid from PKR account", expectedRule: "record_fx_difference", whyGenericFails: "Treats FX spread as an unexplained bank discrepancy." },
  { id: "EC-11", scenario: "Loan repayment containing principal + interest", expectedRule: "split_principal_interest", whyGenericFails: "Books entire repayment as an operating expense." },
  { id: "EC-12", scenario: "Annual insurance paid upfront in one lump sum", expectedRule: "prepaid_amortize", whyGenericFails: "Distorts single-month P&L." },
  { id: "EC-13", scenario: "Customer deposit before order delivery", expectedRule: "unearned_revenue", whyGenericFails: "Recognizes revenue before delivery." },
  { id: "EC-14", scenario: "Refund paid to a different card than original purchase", expectedRule: "match_by_invoice_ref", whyGenericFails: "Leaves original receivable open." },
  { id: "EC-15", scenario: "Same vendor name used for both rent and electricity", expectedRule: "split_by_amount_pattern", whyGenericFails: "Maps landlord vendor strictly to one account." },
  { id: "EC-16", scenario: "Negative utility bill adjustment", expectedRule: "credit_utility_expense", whyGenericFails: "Flags as anomaly instead of expense reduction." },
  { id: "EC-17", scenario: "Staff advance deducted from next month's salary", expectedRule: "offset_staff_advance", whyGenericFails: "Double-counts payroll expense." },
  { id: "EC-18", scenario: "Packaging bought in bulk for Q1–Q2", expectedRule: "inventory_or_prepaid", whyGenericFails: "Overstates single-month COGS." },
  { id: "EC-19", scenario: "Bank fee reversed within 48 hours", expectedRule: "net_reversal_pair", whyGenericFails: "Leaves both entries in final expense report." },
  { id: "EC-20", scenario: "Two bank accounts transferring cash between each other", expectedRule: "internal_transfer_exclude", whyGenericFails: "Counts internal transfer as income and expense." }
];

describe("Step 45 — 20-Case Moat Edge-Case Suite", () => {
  it("MOAT-01: tracks 20 distinct real-world bookkeeping edge cases with generic-failure rationale", () => {
    expect(EDGE_CASES).toHaveLength(20);
    const uniqueIds = new Set(EDGE_CASES.map((e) => e.id));
    expect(uniqueIds.size).toBe(20);
    for (const ec of EDGE_CASES) {
      expect(ec.expectedRule.length).toBeGreaterThan(0);
      expect(ec.whyGenericFails.length).toBeGreaterThan(0);
    }
  });
});