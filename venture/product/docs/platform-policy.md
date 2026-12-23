# Platform Policy — Ledger Desk

## Data Classes
- `public`: General retail categories, non-identifying sample text.
- `customer-financial`: Bank lines, ledger totals, supplier amounts (zero-training API terms required).
- `personal`: Member emails, linked phone numbers, owner identifiers (strictest providers only).

## Workers (Versioned Definitions)
| Worker ID | Version | Allowed Tools | Allowed Data Classes | Notes |
| :--- | :---: | :--- | :--- | :--- |
| `categorize-worker` | `v1` | `list_transactions`, `suggest_category` | `public`, `customer-financial` | Read/suggest only; never posts entries. |
| `close-worker` | `v1` | `list_transactions`, `post_entries`, `request_approval` | `customer-financial` | Only worker allowed to post via DSoR door. |
| `owner-qa-worker` | `v1` | `list_transactions`, `ask_owner`, `record_expense` | `customer-financial`, `personal` | Handles owner messages & receipts. |

## Model Policy & Fallbacks (All Calls via Cloudflare AI Gateway)
| Model | Data Classes Allowed | Routine Activity? | Fallback Allowed For |
| :--- | :--- | :---: | :--- |
| `frontier-claude` | `public`, `customer-financial`, `personal` | Yes | All classes |
| `open-weight-workers-ai` | `public`, `customer-financial` | Yes (routine categorization trial) | `public`, `customer-financial` only (never `personal`) |
| `economy-public-only` | `public` | Yes | `public` only (never `customer-financial` or `personal`) |

## Public API Scopes & Events
- `viewer` key scope: `read_books`
- `reviewer` key scope: `read_books`, `approve_close`
- `owner` key scope: `read_books`, `record_expense`, `approve_close`
- Webhook events: `close.ready` (signed with HMAC-SHA256, never carries raw transaction records).