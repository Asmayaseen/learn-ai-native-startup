# Step 13: Price It Before You Build — Notes

**Done when:** `venture/toolkit/cost-model/` has `SPEC.md`, `model.ts`, and passing `model.test.ts`; `venture/docs/first-price.md` documents Contribution I, sensitivity, and the most important cost line with honest labels; and tag `step-13-done` is pushed.

## What I Did
- Wrote `SPEC.md` defining the parts of one monthly close job and 3 required tests.
- Implemented `model.ts` with dated model prices (`2026-12-23`) and `measured` / `quoted` / `guessed` labels.
- Wrote `model.test.ts` verifying sum-of-parts, negative contribution below cost, and single-assumption isolation.
- Created `venture/docs/first-price.md` showing `~$50` price, `~$13.22` direct cost, `~$36.78` Contribution I, and sensitivity table.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Human review minutes—not model tokens—typically dominate the cost of an AI-native services job.
- **What was hard and how I got past it:** Keeping assumptions honest instead of guessing optimistically, solved by labeling every input `measured`, `quoted`, or `guessed`.
- **What I will learn next on my own:** Building a clickable prototype prop to test the customer flow in Step 14.