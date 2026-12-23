# Founder Time Audit — Ledger Desk

| Task | Bucket | How It Runs Without the Founder |
| :--- | :---: | :--- |
| Running Monday metrics brief | **Automate** | `reports/weekly-brief.ts` triggered by Cloudflare Cron (`0 3 * * 1`) |
| Routine setup & CSV import questions | **Automate** | Onboarding docs + KSoR hybrid search (`search_documents`) |
| Bug sorting & severity assignment | **Automate / Rule** | `bug-triage.md` decision tree |
| Validating code changes & cross-tenant walls | **Automate** | `.github/workflows/ci.yml` + weekly connector eval |
| Approving monthly close entries | **Delegate** | Qualified reviewer (`reviewer` role) via signed link / review screen |
| Pricing & plan changes | **Founder-only** | Strategic decision logged in `decision-log.md` |
| Signing pilot contracts & partner agreements | **Founder-only** | Requires founder authority & legal review |
| Major scope / pivot verdicts | **Founder-only** | Evidence-based gate reviews (Steps 27, 42, 47) |