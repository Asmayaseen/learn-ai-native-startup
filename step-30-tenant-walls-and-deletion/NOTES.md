# Step 30: Tenant Walls and Deletion — Notes

**Done when:** `docs/stores.md`, `docs/deletion.md`, `src/platform/connectors.ts`, `scripts/delete-conversation.ts`, `scripts/delete-company.ts`, and passing `test/cross-tenant/cross-tenant.test.ts` are committed and tagged `step-30-done`.

## What I Did
- Mapped every data store, its tenant key, and deletion method in `venture/product/docs/stores.md`.
- Documented honest deletion scope and limits (WhatsApp platform copies, provider retention, legal audit metadata) in `venture/product/docs/deletion.md`.
- Implemented per-company connector isolation in `src/platform/connectors.ts` and deletion scripts with lineage + erasure records (`scripts/delete-conversation.ts`, `scripts/delete-company.ts`).
- Added and passed `test/cross-tenant/cross-tenant.test.ts` covering the Chapter 35 injected-invoice attack, connector isolation, DSoR isolation, and deletion lineage.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Row-level security protects one database, not the whole product—every store (DOs, Workflows, R2, caches, logs, connectors) needs a tenant key and cross-tenant tests.
- **What was hard and how I got past it:** Balancing customer deletion with append-only SSoR/DSoR history, solved by erasing personal content and appending an erasure record with honest limits.
- **What I will learn next on my own:** Keeping personal data strictly in its place in **Step 31**.