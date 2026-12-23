# Approved Screen Parts Library — Ledger Desk (Generative UI)

*The model chooses only the **layout** (approved part names + data query enum). The server fetches every value as the signed-in user, escapes all customer text, and enforces the 16 KB payload budget.*

| Approved Part | Purpose | Fixed Data Query Enum | Links To |
| :--- | :--- | :--- | :--- |
| `status_board` | Shows close status per period/job | `close_status_overview` | Step 23 `get_job_status` |
| `comparison` | Compares two periods side by side | `spend_comparison` | — |
| `trend` | Shows monthly spend/profit direction | `monthly_trend` | — |
| `action_list` | Open items needing owner/reviewer action | `open_questions_list` | Step 22 `review_open_questions` |
| `single_figure` | One exact decimal total with citation | `period_total` | — |

## Accessibility & Safety
- Every part uses semantic ARIA labels, keyboard-reachable focus states, and phone-width responsive stacking.
- Customer strings are HTML-escaped as text (never executed as page code).
- Complete plain-text answer is returned behind every generated screen.