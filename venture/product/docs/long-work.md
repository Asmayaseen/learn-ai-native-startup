# Long Work, Events & Confirmations — Ledger Desk (`/mcp`)

## Long Work (Tasks)
| Tool | Backed By | Handle | Fallback (Apps Without Tasks) |
| :--- | :--- | :--- | :--- |
| `start_close` | Step 19 `MonthlyClose` Workflow | `company:<companyId>:close:<yyyy-mm>` | `get_job_status` polling tool |

## Events (Published via Queue, Zero Customer Record Contents)
| Event Name | When Fired | Payload Allowed | Fallback |
| :--- | :--- | :--- | :--- |
| `close.waiting_for_you` | Unclear transactions need owner answers | `companyId`, `taskId`, `openCount`, `summary` | Status on Step 22 review screen |
| `close.ready_to_approve` | All exceptions cleared, ready for sign-off | `companyId`, `taskId`, `period`, `summary` | Status on Step 22 review screen |

## Irreversible Actions (Require Confirmation)
| Tool | Question Asked to Person | Security Control | Fallback (No Elicitation) |
| :--- | :--- | :--- | :--- |
| `approve_close` | "Approve {period} for {companyId}? This locks the month." | HMAC-sealed `requestState` bound to `companyId`, `userId`, `tool`, `args`, `expiresAtMs` + runtime role re-check | Two-call confirmation code fallback |