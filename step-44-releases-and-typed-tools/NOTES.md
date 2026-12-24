# Step 44: Releases and Typed Tools — Notes

**Done when:** `src/learning/releases.ts`, `src/tools/parse-statement-line.ts`, `docs/typed-tools/parse-statement-line.md`, `docs/learning-report.md`, and passing `test/learning/releases.test.ts` are committed and tagged `step-44-done`.

## What I Did
- Built `ReleaseManager` (`src/learning/releases.ts`) with `Object.freeze` immutable manifests, per-company `1 in 10` canary routing, auto/manual rollback, Step 31 privacy-canary gate, and learning budget stop rules.
- Built zero-model typed tool `parseStatementLine` (`src/tools/parse-statement-line.ts`) with spec (`docs/typed-tools/parse-statement-line.md`).
- Documented `docs/learning-report.md` and verified everything in `test/learning/releases.test.ts`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Immutable releases with a 10% canary make learning safe, while turning repeated reasoning into typed tools eliminates recurring model costs.
- **What was hard and how I got past it:** Designing rollback and budget stop rules so no single bad lesson or runaway dream loop can hurt a customer's books or margin.
- **What I will learn next on my own:** Protecting long-term defensibility in **Step 45 (Your Moat)**.