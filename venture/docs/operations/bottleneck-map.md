# Bottleneck Map — Ledger Desk

| Workflow / Decision | Frequency | Stalls If Founder Is Away 1 Week? | Hand Off To |
| :--- | :--- | :--- | :--- |
| Routine setup & CSV support questions | Daily | Yes — pilots wait for answers | **`support-triage-worker`** (internal tenant) |
| Pilot renewal reminders & contract-of-success checks | Weekly | Yes — renewals slip | **`renewal-tracking-worker`** (internal tenant) |
| Refunds / credits above `$49` | Rare | Yes — customer waits | Escalate to backup `reviewer` / `owner` within 24h |
| Cross-tenant security incident (`SEV-0`) | Rare | Critical | Runbook + Coordinator stop switch + backup contact |
| Pricing / pivot / legal contract signing | Monthly/Quarterly | No (can wait 1 week) | **Founder-only** |