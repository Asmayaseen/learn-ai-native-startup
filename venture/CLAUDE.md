# Ledger Desk — Company Instructions (CLAUDE.md)

## Vertical & Beachhead
- **Vertical:** Monthly bookkeeping and close (by the 5th working day) for independent retailers and small shops (1–3 outlets).
- **Beachhead:** Independent retailers currently reconciling bank statements, notebooks, and WhatsApp receipt photos manually.
- **Business model:** Sell **finished work** (monthly fee per business for reconciled books and close), not software seats.
- **Entry route:** Native first (chat/WhatsApp intake + governed records), with clean ports for future accounting adapters.

## Standing Rules (Every Session)
- **Never commit or push:** I review every diff, commit, tag, and push myself.
- **No personal or client data in Git:** Never write real names, phone numbers, emails, or real financial data into committed files.
- **No secrets in Git:** API keys and connection strings stay in `.dev.vars` / `.env` only.
- **Ask before risky actions:** Ask before deleting files, installing packages, or deploying.
- **Never invent evidence:** Mark estimates and AI-expert drafts clearly until verified by primary sources or a qualified accountant.

## Where Things Live
- `venture/CLAUDE.md` — standing company instructions (this file)
- `venture/docs/decision-log.md` — dated log of every major decision
- `venture/docs/vertical-decision.md` — vertical screen, beachhead, model, and PPP route
- `venture/evidence/` — anonymized customer discovery evidence (from Step 11 on)
- `venture/skills/` — reusable founder and expert Agent Skills
- `venture/toolkit/` — toolkit prototypes (`tiny-worker`, `match-bank-line`, `cloud-afternoon`)