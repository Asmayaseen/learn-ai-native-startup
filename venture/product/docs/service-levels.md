# Service Levels & Symptom Alerts — Ledger Desk

## Customer-Facing Service Levels (SLOs)
| Job | Service Level Target | Measured From |
| :--- | :--- | :--- |
| **Monthly Close Completion** | `99%` of initiated closes ready for reviewer sign-off by the 5th working day | `MonthlyClose` Workflow timestamps |
| **Approval Link Response** | `99.5%` of valid signed approval clicks processed in `< 3s` | Worker OTEL trace + `correlationId` |
| **Cost Per Close Job** | Model + runtime cost stays `< $1.00` per monthly close | `UsageTracker` weekly report |

## Symptom Alerts (Alert on What Customers Feel, Not Every Internal Error)
1. **Closes running late:** Alert if any `MonthlyClose` remains stuck in `RUNNING` longer than 2 hours.
2. **Approval failures:** Alert if valid reviewer approval attempts fail `> 1%` in a 15-minute window.
3. **Cost spike:** Alert if average model+runtime cost per job jumps `> 50%` over the 7-day rolling baseline.

## Tracing Standard
- One `correlationId` follows every job across the Worker, Durable Objects, Workflows, MCP server, and AI Gateway in OpenTelemetry-compatible fields (`correlationId`, `companyId`, `tool`, `status` — **zero customer content in log lines**).