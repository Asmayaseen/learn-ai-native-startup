# Bug-Triage Decision Tree — Ledger Desk

1. **Does it expose one company's data to another (cross-tenant leak)?**
   - **YES -> `SEV-0` (Immediate)** | Owner: Founder + Developer | Response: `< 15 min` (flip Coordinator stop switch, disable route, run `test/cross-tenant/`).
2. **Does it block monthly close completion or charge a rejected result?**
   - **YES -> `SEV-1` (Urgent)** | Owner: Developer | Response: `< 4 hours`.
3. **Is a single UI screen degraded while text fallback still works?**
   - **YES -> `SEV-2` (Normal)** | Owner: Next sprint | Response: `< 2 business days`.
4. **Cosmetic copy or minor enhancement request?**
   - **YES -> `SEV-3` (Backlog)** | Owner: Logged in intake | Response: Reviewed Friday.