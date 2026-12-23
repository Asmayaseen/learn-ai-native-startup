# Step 04: Agent Skills — Notes

**Done when:** `venture/skills/` contains both a founder skill (`interview-debrief`) and an expert skill (`business-or-personal`) with `SKILL.md` and `TESTS.md`, copied into `.claude/skills/` and `.agents/skills/`, tested on 3 positive inputs and 1 negative look-alike input each, and pushed with tag `step-04-done`.

## What I Did
- Created founder skill `interview-debrief` with strict PII redaction and structured Confirmed / Challenged / Surprised / Ask Next Time output.
- Created expert skill `business-or-personal` with 4 clear rules, 5 worked examples, and `AI expert, verified against [source]` status notes pending qualified accountant sign-off.
- Added `TESTS.md` for both skills (3 positive anonymized inputs + 1 look-alike negative input).
- Copied both skills into `.claude/skills/` (Claude Code) and `.agents/skills/` (Codex).

## Description Improvement
- Tightened `interview-debrief`'s description from a vague summary to an explicit "Use ONLY when..." and "Do NOT use for..." boundary so it does not trigger on scheduling or thank-you emails.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A skill's one-line description controls whether the agent loads it, so clear "use when / do not use for" boundaries matter more than long instructions.
- **What was hard and how I got past it:** Keeping the expert skill grounded without inventing accounting rules, solved by marking each rule for qualified accountant verification.
- **What I will learn next on my own:** Deploying a Cloudflare Worker and Neon Postgres table in Step 5.