# Personal Data Flows — Ledger Desk

| Flow | Destination | Personal Data Carried | Does Destination Need It? | Action | Reason |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Categorize bank line** (`categorize-worker`) | Economy / open-weight model | Payee names, account numbers, phones | No | **`mask`** | Needs category context only, not personal identifiers. |
| **Post monthly close entry** (`close-worker`) | DSoR door / Neon DB | Real payee name, exact amount | Yes (in code/DB only) | **`mask_and_restore`** | Model sees placeholders; code restores real payee from tenant-scoped DB mapping. |
| **Owner Q&A** (`owner-qa-worker`) | Frontier model (zero-training) | Staff names, receipt details | Partly | **`route`** | Sends only to `personal`-allowed model class through AI Gateway. |
| **Application logs & traces** | Cloudflare logs / OTEL | Message/document snippets | No | **`mask`** | Logs keep `correlationId`, `companyId`, and `tool` only. |
| **AI Gateway logs** | Cloudflare AI Gateway | Prompt/response metadata | No | **`mask`** | Store masked text / metadata only. |
| **WhatsApp webhook** | `/channels/whatsapp` | Linked phone number, raw text | Phone for auth only | **`mask_and_restore`** | Links member once in auth layer; masks raw text before downstream model calls. |
| **Eval sets / Git repo** | `evals/` | Should contain zero real PII | No | **`refuse`** | Synthetic data only; blocked by `venture/toolkit/privacy-check.mjs`. |
| **Search index (KSoR)** | `venture/ksor/` | Approved domain rules only | No | **`refuse`** | Never indexes customer records or personal names. |

## Placeholder Mapping Retention
- Stored in Neon Postgres under forced RLS with `company_id` as the tenant key.
- Retained for **30 days** (or until monthly close is signed + deletion request), then deleted automatically by a scheduled job.
- Included in `docs/stores.md`, `scripts/delete-conversation.ts`, `scripts/delete-company.ts`, and the cross-tenant suite.