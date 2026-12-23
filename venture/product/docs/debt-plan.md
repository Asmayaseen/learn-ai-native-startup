# Technical Debt Plan & Sprint Sequence — Ledger Desk

| # | Finding | Triage | Sprint | Reason / Revisit Date |
| :--- | :--- | :---: | :---: | :--- |
| **D2** | No blocking CI workflow | **Fix Now** | **Sprint 1** | Stops new debt immediately on every push and PR. |
| **D1** | Missing input bounds on `companyId` / `idempotencyKey` | **Fix Now** | **Sprint 1** | Guarded with regression tests in `test/debt/sprint1.test.ts`. |
| **D5** | Dev HMAC secret fallback | **Fix in Parallel** | **Sprint 2** | Wire Cloudflare Worker secrets during live staging/prod deploy. |
| **D4** | Expand-and-contract migration checklist | **Fix in Parallel** | **Sprint 2** | Add before first live Neon schema alteration on active pilot data. |
| **D3** | In-memory `FakeLedgerAdapter` arrays | **Acceptable Debt** | **Sprint 3** | Kept intentionally for fast contract tests; revisit **2027-03-31** when benchmarking Neon adapter at 50+ shops. |