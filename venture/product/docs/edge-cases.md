# Edge-Case Suite Process — Ledger Desk

## How Each New Case Is Added
1. Whenever a reviewer corrects a worker draft on a real close, record the anonymized pattern (synthetic names/amounts only).
2. Add a failing test in `venture/product/test/edge-cases/edge-cases.test.ts` with one line explaining why a generic competitor would likely get it wrong.
3. Add or update the corresponding KSoR rule (`venture/ksor/`) with expert approval, and bump the rule version referenced by skills.
4. Run the full suite in CI on every push and against a second qualified model before releases.