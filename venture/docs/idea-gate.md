# Idea Gate — Ledger Desk

> **Honesty rule:** No fabricated interviews or sessions are counted here. Any gate requiring live customer evidence from Steps 12 and 14 is explicitly marked **Not Passed (Pending Real Evidence)** until anonymized notes are added.

## 1. The Four Gates

| Gate | Status | Evidence For (Linked) | Evidence Against / Missing |
| :--- | :---: | :--- | :--- |
| **1. Problem is real and specific** | **Partly Passed** | Testable v3 problem statement, 3 riskiest assumptions, and kill criteria defined in [`venture/docs/problem.md`](problem.md). | Real interview debriefs (`INT-01` to `INT-10`) in `venture/evidence/interviews/` are still pending (`TEMPLATE-INT.md` ready). |
| **2. Solution fits the problem found** | **Partly Passed** | Single-interaction clickable prop built in [`venture/prototype/index.html`](../prototype/index.html) and scoped in [`venture/docs/solution-concept.md`](solution-concept.md). | Five real prototype behaviour sessions in [`venture/evidence/prototype-sessions.md`](../evidence/prototype-sessions.md) are still pending. |
| **3. Enough signal to build** | **Not Passed (Pending)** | Zero compliments counted as signals. | 0 signed pilots, 0 letters of intent, and 0 completed stranger sessions recorded yet. |
| **4. First price could leave a margin** | **Passed (Paper Model)** | Cost model built & tested in `venture/toolkit/cost-model/` and documented in [`venture/docs/first-price.md`](first-price.md): ~$50/month price, ~$13.22 est. direct cost, ~$36.78 Contribution I. | Review minutes (~30 min/mo) and price (~$50/mo) are still labeled `guessed` until timed on real closes and quoted in interviews. |

## 2. Playbook Exit Questions
- **Is the problem real and specific?** Defined specifically (monthly close for 1–3 outlet retailers), awaiting real interview confirmation from Step 12.
- **Does the solution address what we found?** The 3-question quick-check prop targets the highest-friction step (unclear transactions); awaiting 5 observed sessions to update `solution-concept.md` v2.
- **Is there enough evidence to justify building?** Not yet for a full SaaS build; starting with a manual **service-first** pilot is far safer than building ahead of signal.

## 3. The Decision
- **Decision (Founder):** **Start as a Service First** (conditional on completing Step 12 interviews and Step 14 sessions before taking any customer money or relying on AI outputs without qualified accountant sign-off).
- **Why:** Starting as a service (closing books with AI drafting + human review via chat/CSV) lets Ledger Desk earn trust, measure real review minutes, and gather paid signal without premature MVP software debt.
- **What would reverse this decision:**
  - If Step 12 interviews trigger any kill criterion (`<4/10` report 5+ hours or paid help; `<3/10` willing to share exports; `0` past spend/penalties) → **Pivot** or **Park**.
  - If 5+ shops pay for a self-serve tool instead of done-for-you service → revisit software model.

## 4. Final Vertical Decision
- [`venture/docs/vertical-decision.md`](vertical-decision.md) is locked for the Idea Gate as **native first** (chat/WhatsApp intake + governed records + clean ports for future accounting adapters), to be re-checked against actual software used by interviewed shops.

## 5. One Thing Claude Found That I Had Missed
- Distinguishing **compliments** from **signals** and flagging that a paper cost model (`~$12.50` review cost) is still a `guessed` assumption until real pilot closes are timed—meaning human review time, not model token pricing, is the main margin risk.