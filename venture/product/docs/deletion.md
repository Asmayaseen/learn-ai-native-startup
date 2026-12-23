# Data Deletion & Retention — Ledger Desk

## How a Customer Requests Deletion
A verified company `owner` submits a written deletion request through the signed-in workspace or support contact.

## What Deletion Covers
1. **R2 receipt files:** All objects under `org:<companyId>/`.
2. **Durable Objects:** Conversation histories and draft review objects for the company/conversation.
3. **WhatsApp links:** Phone numbers unlinked immediately so future messages are treated as unlinked.
4. **Postgres mutable tables:** Usage, working drafts, and active connector credentials deleted.
5. **Append-only SSoR & DSoR records:** Never rewritten in place. Personal content is erased and an **erasure record** is appended showing what was removed, when, and by whom; decision IDs and matter shape stay for audit integrity.

## Where the Guarantee Stops (Honest Limits)
- **Messaging platform copies:** Messages already delivered on WhatsApp stay on Meta/WhatsApp servers under their own terms and cannot be deleted by Ledger Desk.
- **Model providers:** Transient processing logs follow each provider's API retention terms (zero-training terms required for `customer-financial` and `personal` data classes).
- **Legally required records:** Certain billing, tax, and audit evidence rows are retained only where required by law or signed contract.