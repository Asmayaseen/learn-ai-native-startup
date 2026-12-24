# Messages by Segment & Audience — Ledger Desk

*Claims marked `[Proof pending]` must not be used as proven metrics in outreach until live pilot data exists.*

## Segment 1: Independent Retail Shops
| Audience | Problem (Their Words) | Result We Deliver | Proof / Status | Next Step |
| :--- | :--- | :--- | :--- | :--- |
| **Buyer (Owner)** | "Month-end receipts and bank lines pile up in chats and spreadsheets." | Draft monthly close ready for reviewer sign-off with exact book totals. | Working product + 20-case edge suite; live time-saved `[Proof pending]` | 10-min `sandbox:demo` walkthrough |
| **User (Staff)** | "Sending receipts over WhatsApp shouldn't create duplicate entries." | Duplicate receipts are flagged automatically (`REFUSED`). | Verified in `test/workflow.test.ts` | Try `/close-status` |

## Segment 2: Accounting Practices (Resellers)
| Audience | Problem (Their Words) | Result We Deliver | Proof / Status | Next Step |
| :--- | :--- | :--- | :--- | :--- |
| **Partner / Buyer** | "Reviewing messy client folders wastes hours every month-end." | Structured exceptions, cited policy answers, and `close.ready` signed webhook. | `test/security/compliance.test.ts`, `test/auth/sso.test.ts`, `docs/enterprise/service-levels.md` | Sandbox trial with 1 sample client |
| **Reviewer (Staff)** | "I can't trust AI answers that guess." | Exact code arithmetic + document/line citations + plain abstention. | Verified in `test/search/search.test.ts` | Test `oracle.md` questions |

## Investors / Advisers
- **Narrative:** One core product (standalone worker + MCP apps + QBO adapter contract), measured unit economics where human review is the biggest lever (~94% of direct cost on synthetic baseline), and strict tenant isolation verified in CI.