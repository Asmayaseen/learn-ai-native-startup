# MVP Scope & Evidence Rule — Ledger Desk

## What the MVP Does (The Complete Slice)
- Monthly bookkeeping and close for one small retail shop (1–3 outlets).
- Ingest bank CSV exports and receipt messages/photos.
- Categorize routine lines, flag unclear/missing items, and send quick 1-tap owner questions.
- Produce a reconciled monthly P&L summary and missing-receipts list for reviewer sign-off.
- Answer basic financial questions strictly from that shop's recorded books.

## What the MVP Deliberately Does NOT Do (5 Tempting Features Deferred)
1. **Payroll processing** — waits until pilot shops ask and labor-tax rules are verified.
2. **Automated tax return filing** — high regulatory risk; stays out of scope until qualified accountant workflow is proven.
3. **Multi-country currency & VAT packs** — one country/currency first until repeatable close is proven.
4. **Live bank-feed OAuth integrations (Plaid/open banking)** — CSV exports are enough for pilot validation.
5. **Custom mobile iOS/Android apps** — web/chat + signed links cover the interaction with zero app-store overhead.

## Evidence Rule for Adding Anything New
A new feature is added to the MVP **only** when **at least 3 pilot customers ask for it unprompted** OR a verified kill/safety blocker prevents delivering the monthly close.

## Applied Example (Refused Feature)
- **Feature idea:** Automated payroll calculation and payslip PDFs.
- **Decision:** **Refused for MVP** — 0 of 3+ pilot customers have asked for it unprompted, and it introduces separate tax/compliance risk outside the monthly-close slice. Logged in `venture/docs/decision-log.md`.