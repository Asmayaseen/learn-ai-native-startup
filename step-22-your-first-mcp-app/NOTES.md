# Step 22: Your First MCP App: Approve in the Chat — Notes

**Done when:** `venture/product/docs/screens.md`, `src/screens/review-app.ts`, and passing `test/screens/review-app.test.ts` (text fallback, hidden-tool role check, XSS escaping, per-user draft isolation, 16 KB payload budget) are committed and tagged `step-22-done`.

## What I Did
- Designed the `review_open_questions` screen (`ui://ledger-desk/review-open-questions`) in `venture/product/docs/screens.md`.
- Implemented `ReviewAppService` in `src/screens/review-app.ts` with complete plain-text fallback, HTML escaping for untrusted customer data, `org:<orgId>:user:<userId>` draft isolation, and a strict 16 KB payload budget.
- Verified hidden screen-only tool enforcement (`saveReviewDraft` refuses `viewer`), XSS safety, draft persistence, and budget enforcement in `test/screens/review-app.test.ts`.

## Live Client Screenshots (Pending Staging Deploy)
- `claude.png`, `chatgpt.png`, and `text.png` to be added once bundled with React/`@modelcontextprotocol/ext-apps` and deployed to staging.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Hiding a screen-only tool from the model does not protect it—every click still needs server-side role and tenant checks, plus a complete text fallback for text-only clients.
- **What was hard and how I got past it:** Keeping the review payload compact while safely rendering untrusted transaction descriptions as plain text.
- **What I will learn next on my own:** Handling long-running work, events, and explicit confirmations inside the chat in **Step 23**.