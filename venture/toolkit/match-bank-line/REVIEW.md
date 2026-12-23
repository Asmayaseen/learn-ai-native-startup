# Code Review: matchBankLine

## Review Checklist
- **Does the code do only what the spec says?** Yes — checks currency, exact amount (signed), 3-day date window, `alreadyMatched`, and reference tie-breaker.
- **Did the AI change a test to make it pass?** No — `match.test.ts` remained untouched.
- **Is any case in the spec untested?** Yes — see gap caught below (`alreadyMatched: true`).
- **What happens with empty input?** Returns `no_match` safely without crashing.
- **Mistake / Gap caught during review:** `SPEC.md` rule #6 specifies skipping `alreadyMatched: true` transactions, and `match.ts` implements it, but there is no unit test yet specifically verifying that an already-matched transaction is ignored. Also, `currency` comparison is case-sensitive (`"pkr"` vs `"PKR"` would fail to match).