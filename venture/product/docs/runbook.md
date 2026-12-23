# Incident Runbook — Ledger Desk (Top 5 Scenarios)

| # | Incident | How to Find | How to Stop / Mitigate | How to Fix & Communicate |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Runaway worker / cost spike** | Cost-per-job symptom alert + `correlationId` in AI Gateway | Flip the Coordinator **stop switch** (`setStopSwitch(true)`) from Step 19 | Inspect routing report, fix prompt/loop, update status page. |
| **2** | **Closes stuck on 1st of month** | Close-late symptom alert | Pause new Cron starts if downstream provider is down | Check Workflow step history & retry safely (idempotent IDs prevent duplicates). |
| **3** | **Model provider outage** | AI Gateway error spike | Router automatically falls back to policy-compliant model | Confirm data class rules hold; post update on status page if delayed. |
| **4** | **Suspected cross-tenant leak** | Security alert or customer report | Immediately disable affected route/key & flip stop switch | Run `test/cross-tenant/`, check audit log & DSoR evidence, notify affected owners promptly. |
| **5** | **Privacy filter container down** | `PRIVACY_FILTER_UNAVAILABLE` errors | Flows **fail closed** automatically (no unfiltered text leaves) | Restart Container (`standard-1`), verify canary suite passes, resume queued jobs. |