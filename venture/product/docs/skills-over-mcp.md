# Skills over MCP — Ledger Desk

## Two Tiers of Skills
| Skill | Scope | Approved By | Cache-Control |
| :--- | :--- | :--- | :--- |
| `ledger-desk-monthly-close` | **Shared** (all customers) | `human:expert` | `public, max-age=300` |
| `company-rules-{orgId}` | **Per-company** (chart of accounts, approval limit, owner rules) | Company `owner` | **`private, no-store`** |

## Governance Rules
- Draft versions are **never** listed or served.
- Every skill approval is appended to the company's owner-only audit log (`ComplianceService`).
- Each company's `owner` configures which roles may connect the MCP connector; disallowed roles are refused at sign-in/listing.
- Where an AI app does not yet support Skills over MCP, the connector still works normally and the shared skill ships in the Step 40 plugin.