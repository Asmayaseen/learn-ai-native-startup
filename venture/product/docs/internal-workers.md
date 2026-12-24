# Internal Workers Role Contracts (`internal:ledger-desk`)

| Worker ID | Job | Allowed Alone | Must Escalate | Escalates To (Role) | SLA |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **`support-triage-worker`** | Answer setup/FAQ questions from approved docs & KSoR | `search_help_docs`, `classify_ticket` | Bug reports (`SEV-0`/`SEV-1`), cross-tenant reports, refunds | `backup_ops` / `security_owner` | `< 15 min` (`SEV-0`), `< 4h` (`SEV-1`) |
| **`renewal-tracking-worker`** | Track pilots nearing end of Month 1/2 & draft reminders | `check_renewal_status`, `draft_reminder` | Sending final order forms, price discounts, disputes | `owner` | `< 24h` |

## Isolation Rule
Both workers run under the **internal tenant (`internal:ledger-desk`)**. They may never read customer ledger entries or receipts directly.