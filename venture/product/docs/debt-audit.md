# Technical Debt Audit — Ledger Desk (10× Load Review)

| # | Area | Finding & Evidence | Risk at 10× Customers |
| :--- | :--- | :--- | :--- |
| **D1** | Missing Limits | `MonthlyCloseEngine` & `governedPostEntry` accept empty/whitespace `companyId` or unbounded `idempotencyKey` strings (`src/dsor/port.ts`). | Malformed keys pollute indexes and degrade lookup speed. |
| **D2** | Thin Test Coverage | No dedicated CI check blocking merges to `main` when type-check or cross-tenant tests fail. | Agentic sessions can silently introduce drift or regressions. |
| **D3** | Expensive Shortcuts | `FakeLedgerAdapter` and `UsageTracker` keep arrays in memory (`src/dsor/port.ts`, `src/metrics/usage.ts`). | Acceptable for unit/contract tests; live production must use indexed Neon Postgres queries. |
| **D4** | Unsafe Migrations | Future schema changes on live `case_records` or `usage` tables need expand-and-contract migrations (lesson 19.6). | Downtime or locking during active monthly closes. |
| **D5** | Drift from `CLAUDE.md` | Hardcoded dev HMAC fallback secret still noted in `src/mcp/long-work.ts` (tracked in Step 24 finding `F4`). | Must be replaced by Worker secret binding before production users. |