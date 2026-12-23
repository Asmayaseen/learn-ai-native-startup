# Step 32: Search by Meaning: Answers That Cite or Abstain — Notes

**Done when:** `src/search/hybrid-search.ts`, `evals/retrieval.jsonl` (20 questions), and passing `test/search/search.test.ts` (cross-tenant, citation, abstention, KSoR admitted-only, idempotent ingest) are committed and tagged `step-32-done`.

## What I Did
- Built `HybridSearchIndex` in `venture/product/src/search/hybrid-search.ts` combining meaning/synonym matching with exact code/word search, citing document/line/version, abstaining below threshold (`0.25`), and filtering out unadmitted KSoR drafts.
- Created `evals/retrieval.jsonl` with 20 questions (13 answerable, 5 abstain, 2 cross-tenant).
- Verified cross-tenant isolation, citations, abstention, draft exclusion, and idempotent re-ingest in `test/search/search.test.ts`.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Answers that cite exact documents/lines—and abstain plainly when silent—are far safer for professional customers than confident guesses.
- **What was hard and how I got past it:** Ensuring cross-tenant isolation even when another company's passage matches more closely, solved by filtering strictly by `orgId` and `admitted === true` before ranking.
- **What I will learn next on my own:** Hardening security and compliance as product work in **Step 33**.