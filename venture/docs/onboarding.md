# Onboarding Guide — New Pilot Company

1. **Invitation & Better Auth Sign-In:** Owner creates the company workspace and invites the reviewer (`reviewer`) and any staff (`viewer`).
2. **Data Permission:** Owner confirms written permission (`venture/docs/data-permission.md`) before uploading any exports.
3. **Import Existing Records (Native-First via Governed Door):**
   - Upload exported bank statement CSV and chart of accounts through `src/import/csv-importer.ts` (validated and written through the DSoR governed door—never hand-edited in SQL).
   - Malformed rows (missing date, non-numeric amount, missing currency) are refused with clear error messages.
4. **Optional WhatsApp Link:** Owner links their phone number using a one-time verification code inside the signed-in app.
5. **Optional MCP Connector:** Owner or reviewer connects `/mcp` in Claude or ChatGPT via OAuth.
6. **First Job & Close:** Run the first monthly close, resolve unclear items via the review screen, and collect reviewer sign-off.