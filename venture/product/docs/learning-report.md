# Learning Report — Ledger Desk (Releases & Typed Tools)

> **Honesty note:** Numbers below reflect our synthetic baseline & deterministic test runs; live pilot learning spend and verified autonomy deltas will be updated after live cohorts complete.

| Measure | Before Typed Tool | After Typed Tool (`parseStatementLine`) |
| :--- | :---: | :---: |
| Model calls per structured bank line | `1` call | **`0` calls** |
| Arithmetic determinism | Probabilistic | **Exact integer cents** |
| Learning budget stop rules | None | Monthly cap + 3 consecutive failed dreams |

## Canary & Rollback Policy
- **Canary share:** `1 in 10` (`10%`) assignments per company (`assignmentIndex % 10 === 0`).
- **Auto-rollback:** Triggers automatically when canary verified autonomy rate drops below the active release.
- **Manual rollback:** One call to `ReleaseManager.rollback(companyId)` restores the previous immutable release.