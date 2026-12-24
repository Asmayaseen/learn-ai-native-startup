# Learning Rules — Ledger Desk (Self-Improvement Platform)

- **Date:** `2026-12-24` (Committed before the first Dream run; pass bar is not changed after seeing candidates.)

## What Counts as Evidence for a Lesson
- At least **3 independent finished assignments** with human-accepted corrections (`experience` rows) inside **one company**.
- Every lesson must record **provenance** (exact experience IDs it came from).

## Sources That May Never Become a Lesson Alone
- Raw customer document text or supplier invoice text alone (prompt-injection risk).
- Unverified AI guesses or mixed-company corrections (a lesson from Company A never crosses into Company B).

## Scopes
- **`company` (default):** Scoped strictly to the single `company_id` it came from.
- **`shared`:** Only after explicit `human:expert` approval via a KSoR draft document in `venture/ksor/`.

## Evaluation Gate Pass Bar
- Runs on **held-out cases only** (never the cases the lesson was learned from).
- **Code checks run first** (no tenant crossing, no forbidden source, valid provenance).
- **Judge model must be different from the proposer model** (`judgeModel !== proposerModel`).
- Minimum pass bar: `>= 90%` accuracy on held-out cases with zero rule/tenant violations.