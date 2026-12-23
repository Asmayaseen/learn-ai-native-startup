# Incident Drill Record — Ledger Desk

- **Scenario:** Simulated 2 a.m. runaway cost spike / provider outage during month-end close.
- **Steps Practised:**
  1. Locate affected jobs using `correlationId` (zero PII in logs).
  2. Trigger Coordinator stop switch (`setStopSwitch(true)`) to halt new Workflow starts while letting active steps finish safely.
  3. Post plain update on `venture/docs/status-page.md`.
- **Follow-up Action:** Run live tabletop drill with a partner/mentor using only `runbook.md` and record timing gaps here.