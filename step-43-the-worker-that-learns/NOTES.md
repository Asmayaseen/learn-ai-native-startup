# Step 43: The Worker That Learns — Notes

**Done when:** `docs/learning-rules.md`, `src/learning/self-improvement.ts`, and passing `test/learning/learning.test.ts` are committed and tagged `step-43-done`.

## What I Did
- Wrote `venture/product/docs/learning-rules.md` before the first Dream run (minimum 3 independent assignments, no document-only lessons, `>= 90%` held-out pass bar, independent judge).
- Implemented `SelfImprovementEngine` (`src/learning/self-improvement.ts`) keeping `experience` and `memory` strictly tenant-scoped, making `runDream` write only to `candidates`, and enforcing code checks + held-out cases + `judgeModel !== proposerModel` in `evaluateCandidate`.
- Passed all tests in `test/learning/learning.test.ts`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A worker should never write directly to trusted memory—dreaming only proposes candidates that must pass an independent held-out gate inside one company.
- **What was hard and how I got past it:** Designing the gate so self-grading and cross-tenant lessons are blocked in code before any judge model even runs.
- **What I will learn next on my own:** Safe versioned releases and typed tools in **Step 44 (Releases and Typed Tools)**.