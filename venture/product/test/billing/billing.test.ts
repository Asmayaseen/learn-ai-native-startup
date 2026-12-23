import { describe, it, expect } from "vitest";
import { BillingService } from "../../src/billing/billing.js";

describe("Step 37 — Metered Billing, Paid Check, Disputes & Isolation", () => {
  it("BILL-01: rejected results are never charged", () => {
    const billing = new BillingService();
    const res = billing.recordAcceptedResult({
      companyId: "shop-a",
      jobId: "close-2026-12",
      idempotencyKey: "m-rej-1",
      accepted: false,
      amountCents: 5000
    });
    expect(res.charged).toBe(false);
    expect(billing.getNetInvoiceCents("shop-a")).toBe(0);
  });

  it("BILL-02: repeated usage report with same idempotency key charges only once", () => {
    const billing = new BillingService();
    const ev = {
      companyId: "shop-a",
      jobId: "close-2026-12",
      idempotencyKey: "m-ok-1",
      accepted: true,
      amountCents: 5000
    };
    expect(billing.recordAcceptedResult(ev).charged).toBe(true);
    expect(billing.recordAcceptedResult(ev).charged).toBe(false);
    expect(billing.getNetInvoiceCents("shop-a")).toBe(5000);
  });

  it("BILL-03: unpaid company cannot start new work and receives external payment URL", () => {
    const billing = new BillingService();
    expect(() => billing.assertCanStartWork("shop-unpaid")).toThrow("PAYMENT_REQUIRED");
    expect(() => billing.assertCanStartWork("shop-unpaid")).toThrow("https://billing.ledgerdesk.example/pay");

    billing.setSubscription({ companyId: "shop-paid", plan: "starter", active: true, monthlyIncludedCloses: 1 });
    expect(() => billing.assertCanStartWork("shop-paid")).not.toThrow();
  });

  it("BILL-04: isolates Shop A usage from Shop B invoice and credits upheld disputes", () => {
    const billing = new BillingService();
    billing.recordAcceptedResult({ companyId: "shop-a", jobId: "j-a", idempotencyKey: "k-a", accepted: true, amountCents: 5000 });
    billing.recordAcceptedResult({ companyId: "shop-b", jobId: "j-b", idempotencyKey: "k-b", accepted: true, amountCents: 7500 });

    expect(billing.getNetInvoiceCents("shop-a")).toBe(5000);
    expect(billing.getNetInvoiceCents("shop-b")).toBe(7500);

    const credit = billing.upholdDispute("shop-a", "k-a");
    expect(credit.creditedCents).toBe(5000);
    expect(billing.getNetInvoiceCents("shop-a")).toBe(0);
    expect(billing.getNetInvoiceCents("shop-b")).toBe(7500);
  });
});