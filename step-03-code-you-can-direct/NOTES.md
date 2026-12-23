# Step 03: Code You Can Direct — Notes

**Done when:** `venture/toolkit/match-bank-line/` has `SPEC.md`, `match.test.ts` (tests written first), `match.ts` passing all tests without modifying tests, and `REVIEW.md` documenting a real gap/mistake caught during review.

## What I Did
- Wrote `SPEC.md` with 8 cases (including awkward cases: tie without reference, tie with reference, refund opposite sign, foreign currency, and split payment).
- Wrote `match.test.ts` with 8 tests covering the spec cases before writing `match.ts`.
- Implemented `match.ts` with strict TypeScript types and ran Vitest.
- Reviewed the implementation against `SPEC.md` in `REVIEW.md` and caught two real gaps: missing test for `alreadyMatched: true` and case-sensitive currency comparison.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own (e.g., `Practice: 10/10`).
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Writing the spec and tests first turns vague requirements into concrete rules that the AI must satisfy without changing the tests.
- **What was hard and how I got past it:** Thinking of awkward accounting cases (refunds, split payments, ties) upfront before seeing any code, solved by listing every rule in `SPEC.md` first.
- **What I will learn next on my own:** Writing reusable Agent Skills in Step 4 so Claude follows repeatable domain workflows consistently.