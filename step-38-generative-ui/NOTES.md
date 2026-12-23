# Step 38: Generative UI: The Screen Your Customer Asks For — Notes

**Done when:** `docs/parts.md`, `src/screens/dashboard.ts`, `evals/intents.jsonl` (20 intents), and passing `test/dashboard/dashboard.test.ts` are committed and tagged `step-38-done`.

## What I Did
- Defined 5 approved screen parts (`status_board`, `comparison`, `trend`, `action_list`, `single_figure`) and fixed data query enums in `docs/parts.md`.
- Implemented `GenerativeDashboardService` in `src/screens/dashboard.ts` enforcing approved-part/query allowlists, server-side tenant data fetching, HTML escaping, ARIA labels, links to Step 22/23, 16 KB payload budget, and complete text fallback.
- Created `evals/intents.jsonl` with 20 intents (including 3 no-screen requests) and verified safety/isolation in `test/dashboard/dashboard.test.ts`.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** The model should choose only the layout from approved parts and fixed query enums—never raw data, SQL, or HTML code.
- **What was hard and how I got past it:** Linking generated dashboards cleanly back to existing checked paths (Step 22 review screen and Step 23 task status) without duplicating logic.
- **What I will learn next on my own:** Packaging repeatable workflows as **Skills over MCP** in **Step 39**.