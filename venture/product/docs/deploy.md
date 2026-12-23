# Deploy Checklist — Ledger Desk

## Environments
- **Staging:** `ledger-desk-staging` Worker connected to Neon `dev` branch. Every change deploys here first.
- **Production:** `ledger-desk-prod` Worker connected to Neon `production` branch.

## Pre-Deploy Gate (Run Before Every Deploy)
1. `npm test` — all unit, contract, MCP, screen, long-work, security, and cross-tenant tests pass.
2. `npm run build` — TypeScript strict check passes with zero errors.
3. `npm audit` — no unaccepted high or critical vulnerabilities.
4. Confirm zero secrets, `.dev.vars`, or customer data in `git diff`.

## Setting Secrets (Run Manually — Never Commit)
- `cf workers secrets update` for HMAC confirmation secret, WhatsApp webhook verify token, Better Auth secret, and AI provider keys on both `ledger-desk-staging` and `ledger-desk-prod`.

## Post-Deploy Verification
- Run the cross-tenant smoke suite against production using two dedicated test accounts (never reading real pilot customer data).
- Verify health check and `correlationId` logging.
## Compliance Check (Before Each Release)
- Verify whether this release changes enture/docs/security/security-page.md, subprocessors.md, or questionnaire.md, and update them in the same PR.
