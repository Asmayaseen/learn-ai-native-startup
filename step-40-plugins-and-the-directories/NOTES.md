# Step 40: Plugins and the Directories — Notes

**Done when:** `venture/plugin/` (`plugin.json`, `CHANGELOG.md`, 2 commands, shared skill), `venture/docs/distribution.md`, `venture/docs/listing/{claude,chatgpt}/listing.md`, `venture/docs/customer-setup.md`, and passing `test/plugin/plugin-paid-gate.test.ts` are committed and tagged `step-40-done`.

## What I Did
- Packaged version `1.0.0` of the free-door plugin in `venture/plugin/` with `/close-status`, `/open-questions`, shared skill, and remote `/mcp` URL.
- Separated all four distribution deliverables in `venture/docs/distribution.md`.
- Prepared dated listing packages for Claude Connector Directory and ChatGPT Apps Directory in `venture/docs/listing/` using synthetic test accounts only.
- Verified server-side paid gate for plugin calls in `test/plugin/plugin-paid-gate.test.ts`.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A plugin is a free door, not the product—keeping paid checks and rules on the server protects both revenue and tenant isolation across every directory.
- **What was hard and how I got past it:** Keeping the four distribution deliverables distinct instead of assuming one bundle serves every AI app host.
- **What I will learn next on my own:** Building a repeatable acquisition channel in **Step 41 (A Repeatable Channel)**.