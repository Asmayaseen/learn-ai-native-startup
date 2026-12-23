# Subprocessors — Ledger Desk

*Our privacy filter runs on our own Cloudflare Container infrastructure (not a separate AI vendor subprocessor).*

| Subprocessor | Role | Data Processed | Official Trust / Docs |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | Workers, Durable Objects, Workflows, R2, AI Gateway, Containers | Request routing, receipt files, masked gateway logs, container compute | https://www.cloudflare.com/trust-hub/ |
| **Neon** | Serverless Postgres + pgvector | Company records, SSoR case files, DSoR evidence, embeddings, audit logs | https://neon.com/docs/security/security-overview |
| **Anthropic** | Frontier model provider (via AI Gateway) | Categorization/close reasoning under API terms (no training) | https://trust.anthropic.com/ |
| **OpenAI / Workers AI** | Optional open-weight / comparison models | Routine categorization where allowed by data class | https://trust.openai.com/ |