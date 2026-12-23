# Step 37: Get Paid — Notes

**Done when:** `src/billing/billing.ts`, passing `test/billing/billing.test.ts`, and `venture/docs/` (`pricing.md`, `order-form.md`, `terms.md`, `renewal.md`, `payments-from-abroad.md`) are committed and tagged `step-37-done`.

## What I Did
- Built `BillingService` (`src/billing/billing.ts`) enforcing server-side paid checks (returning an external payment URL), accepted-only idempotent metering, tenant-scoped invoices, and upheld dispute credits.
- Passed all billing tests in `test/billing/billing.test.ts`.
- Drafted `pricing.md`, `order-form.md`, `terms.md`, `renewal.md`, and `payments-from-abroad.md` with lawyer-review notes.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Charging only per accepted result keeps incentives aligned with customers, and keeping payments outside the AI chat protects card data and trust.
- **What was hard and how I got past it:** Ensuring disputes credit cleanly without deleting audit history or usage rows.
- **What I will learn next on my own:** Building **Generative UI** screens inside the chat in **Step 38**.