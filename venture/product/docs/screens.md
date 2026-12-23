# MCP App Screens — Ledger Desk

## Screen: `review_open_questions` (`ui://ledger-desk/review-open-questions`)
- **When a screen beats text:** Reviewing multiple unclear transactions side by side takes a glance and a click in Claude/ChatGPT, instead of long back-and-forth text replies.
- **What the user sees:** Open transactions for the month with the worker's suggested category, short reason, and **Accept** / **Correct** controls.
- **Approve button:** Shown only to `reviewer` and `owner` roles—**and enforced on the server** regardless of what the UI shows.
- **Draft persistence:** Half-finished answers are saved per `org:<orgId>:user:<userId>` Durable Object so the user can resume across Claude and ChatGPT.
- **Text answer fallback:** Always returns a complete plain-text summary of every open item and suggestion for clients that do not render MCP App screens.
- **Safety & budget:** Customer strings are escaped as plain text (never injected as raw HTML/script), theme follows host variables, and payload is capped at **16 KB** (`16384` bytes).

## Actions & Tool Calls
| UI Action | Server Tool Called | Hidden from Model? | Role Required |
| :--- | :--- | :---: | :--- |
| Save draft accept/correct | `save_review_draft` | Yes (screen-only) | `owner` / `reviewer` |
| Approve monthly close | `approve_close` | No (shared tool) | `reviewer` / `owner` |