# Enterprise Support Playbook — Ledger Desk

## Channels & Hours
- **Standard:** Pilot workspace / support email (`Mon–Fri, 09:00–18:00 PKT`).
- **Critical (`SEV-0`):** Escalates immediately to `security_owner` using `venture/product/docs/runbook.md`.

## Severity Levels & Response Targets (from `bug-triage.md`)
| Severity | Definition | First Response | Resolution / Mitigation Target | Owner |
| :---: | :--- | :---: | :---: | :--- |
| **`SEV-0`** | Cross-tenant leak or security incident | `< 15 min` | Stop switch immediately; verify isolation | `security_owner` |
| **`SEV-1`** | Close blocked or rejected result charged | `< 4 hours` | Same business day | `backup_ops` / Dev |
| **`SEV-2`** | Single UI screen degraded (text fallback works) | `< 2 business days` | Next weekly sprint | Dev |
| **`SEV-3`** | Cosmetic copy or feature request | Friday triage | Backlog | Founder / PM |