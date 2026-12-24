# Service Level Agreement (SLA) — Ledger Desk (Draft)

*Backed strictly by Step 35 measurements (`venture/product/docs/service-levels.md`). Have a lawyer review before signing.*

| Metric | Target | Measurement Source | Remedy if Missed |
| :--- | :---: | :--- | :--- |
| **Monthly Close Ready for Review** | `99%` by the 5th working day | `MonthlyClose` Workflow timestamps | Service credit applied to affected month's fee |
| **Valid Approval Click Response** | `99.5%` under `3s` | Worker OTEL trace + `correlationId` | Credit against next invoice upon verified breach |
| **Uptime / Availability** | **Not promised as 100%** (measured on live staging/prod) | Status page + symptom alerts | Reported transparently on `venture/docs/status-page.md` |