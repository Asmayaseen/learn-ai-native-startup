# Demo Walkthrough — Sandbox Tenant (`sandbox:demo`)

1. **Zero real data:** `sandbox:demo` holds synthetic retail-shop entries only and resets nightly.
2. **Step 1 — Check Status:** Ask *"What's open for 2026-12?"* → shows status and open exception count.
3. **Step 2 — Review Screen:** Run `/open-questions` → inspect interactive review screen (or text fallback).
4. **Step 3 — Policy Citation & Abstention:** Ask *"Can I claim van fuel?"* (cites policy line) and *"What is the corporate tax rate in Japan?"* (abstains plainly).
5. **Step 4 — Approval Gate:** Attempt `approve_close` without confirmation → confirm two-step verification gate blocks silent approval.