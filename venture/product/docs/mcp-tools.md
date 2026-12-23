# MCP Connector Tools — Ledger Desk (`/mcp`)

*All tools take **no `company_id` or `user_id` input**. Tenant and role always come from the verified OAuth/Better Auth token via `TenantResolver`.*

| Tool Name | When to Use (Model Description) | Read-Only | Destructive | Required Role |
| :--- | :--- | :---: | :---: | :--- |
| `get_close_status` | Check whether a specific month (`YYYY-MM`) is open, waiting for review, or closed. | Yes | No | `viewer` |
| `list_open_questions` | List unclear transactions waiting for the owner's answer for a period. | Yes | No | `viewer` |
| `answer_question` | Record the owner's classification answer for one open question. | No | No | `owner` |
| `list_exceptions` | List missing receipts, duplicates, or ambiguous bank lines for a period. | Yes | No | `viewer` |
| `ask_books` | Answer typed financial questions (`spend_by_category`, `cash_position`, `period_profit`) using exact code arithmetic. Viewers cannot view payroll lines. | Yes | No | `viewer` (owner for payroll) |
| `record_expense` | Extract/stage an expense through the DSoR governed door; returns upload link if no receipt is attached. | No | No | `owner` |
| `approve_close` | Sign off and finalize a month-end close against the review contract. | No | **Yes** | `reviewer` / `owner` |

## Resources
- `ledger://chart-of-accounts` — Company-scoped chart of accounts.
- `ledger://reports/{period}` — Company-scoped monthly close summary.

## Prompt
- `prepare-monthly-close` — Menu prompt that guides the model to check status, open questions, and exceptions using the tools above.