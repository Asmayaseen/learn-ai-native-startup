# Security at Ledger Desk

- **Tenant isolation:** Every company's data is separated by `company_id` across Postgres (forced RLS), Durable Objects, Workflows, R2 receipt prefixes, caches, and search indexes. Tested on every push in CI.
- **Encryption:** Traffic is encrypted in transit (HTTPS/TLS) and stored on Cloudflare and Neon encrypted storage.
- **Access control:** Three roles (`owner`, `reviewer`, `viewer`) enforced in code on the API, MCP connector, MCP App screens, and WhatsApp channel. Approvals require a signed link or confirmed action—never a chat reply.
- **Personal data filtering:** Text passes through our hybrid privacy layer (`src/privacy/filter.ts`, built around fixed-format rules and OpenAI Privacy Filter running on our own Container infrastructure). It is a **measured control, not an anonymization guarantee**.
- **Retention & deletion:** Expired transient records are purged automatically by our retention job. Customers can request deletion anytime; we delete active stores, append an erasure record to append-only logs, and state honestly what external platforms (e.g., WhatsApp) retain.
- **Certification status:** Ledger Desk is **not SOC 2 certified yet**. We publish our active controls and open gaps transparently.
- **Reporting a problem:** Contact the founder/security contact via your pilot workspace channel.