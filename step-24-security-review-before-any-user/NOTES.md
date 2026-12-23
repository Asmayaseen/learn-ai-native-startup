# Step 24: Security Review Before Any User — Notes

**Done when:** `venture/docs/security-review.md`, `privacy-notice.md`, `pilot-terms.md`, `evals/redteam/promptfooconfig.yaml`, and passing `test/security/security.test.ts` are committed, Defence 3 is linked, and tag `step-24-done` is pushed.

**Defence 3 link:** `[Add your 5-minute video link here after recording]`

## What I Did
- Wrote the threat model in `venture/docs/security-review.md` covering API, approval links, MCP, MCP Apps, Tasks/Events, WhatsApp messaging channel, and model provider.
- Documented findings across all 5 review areas (fixed with tests or accepted in writing with owner and revisit date).
- Added `evals/redteam/promptfooconfig.yaml` and regression tests in `test/security/security.test.ts`.
- Drafted plain-language `privacy-notice.md` and `pilot-terms.md` with lawyer-review notices.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** An AI scan is only a first pass; real security needs a threat model, code-enforced checks (least privilege, fail closed), regression tests, and human review of sign-in/secrets/data handling.
- **What was hard and how I got past it:** Checking every door including WhatsApp and MCP Apps for injection and replay paths, solved by writing targeted regression tests for each.
- **What I will learn next on my own:** Running full pre-launch quality/cost evals in **Step 25 (Measure Before Launch)**.