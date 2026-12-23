# Step 23: Long Work in the Chat: Tasks, Events and Confirmations — Notes

**Done when:** `venture/product/docs/long-work.md`, `src/mcp/long-work.ts`, and passing `test/long-work/long-work.test.ts` (tasks, tenant-scoped events, HMAC-sealed confirmations, replay/expiry checks, mid-run demotion) are committed and tagged `step-23-done`.

## What I Did
- Documented long work (`start_close`), record-free events (`close.waiting_for_you`, `close.ready_to_approve`), irreversible actions (`approve_close`), and extension fallbacks in `docs/long-work.md`.
- Implemented `LongWorkManager` in `src/mcp/long-work.ts` reusing Step 19's stable Workflow ID (`company:<companyId>:close:<yyyy-mm>`), HMAC-SHA256 sealed `requestState` bound to company/user/tool/args/expiry, and live role re-check before locking a month.
- Verified cross-tenant isolation, event scoping, replay/expiry rejection, and mid-run demotion in `test/long-work/long-work.test.ts`.

## Live Client Screenshots (Pending Staging Deploy)
- `claude.png` and `chatgpt.png` to be added after staging deploy with extension/fallback notes.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Long work in chat stays stateless when the Workflow run ID is the task handle, events carry zero record contents, and confirmations are HMAC-bound to the exact caller and arguments.
- **What was hard and how I got past it:** Handling mid-run role changes cleanly, solved by re-checking live membership right before locking the period.
- **What I will learn next on my own:** Running a full security review before any real user touches the product in **Step 24**.