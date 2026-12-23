# Step 34: Every Client, Every Release — Notes

**Done when:** `docs/client-matrix.md`, `evals/connector.jsonl` (40 requests), `evals/connector/promptfooconfig.yaml`, `docs/verification/oracle.md`, `docs/VERIFICATION.md`, and `.github/workflows/connector-eval.yml` are committed and tagged `step-34-done`.

## What I Did
- Created `docs/client-matrix.md` for Claude Web, Claude Desktop, and ChatGPT with explicit fallbacks.
- Expanded tool selection to 40 requests in `evals/connector.jsonl` (including no-tool, ambiguous, confirmation, role, and cross-tenant refusal cases).
- Added `evals/connector/promptfooconfig.yaml` and weekly scheduled workflow `.github/workflows/connector-eval.yml`.
- Created 10-case business oracle (`docs/verification/oracle.md`) and 4-level summary (`docs/VERIFICATION.md`).

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** When distributing inside other companies' AI apps, automated connector evals and a client matrix act as early warning for silent model/client changes.
- **What was hard and how I got past it:** Keeping evals deterministic and zero-PII while covering screens, confirmations, and cross-tenant refusals.
- **What I will learn next on my own:** Hardening observability, SLOs, and backups in **Step 35 (Production Ready)**.