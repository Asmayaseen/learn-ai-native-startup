# Typed Tool Spec: `parseStatementLine`

- **Repeated activity replaced:** Parsing structured bank statement lines (`YYYY-MM-DD|DESCRIPTION|AMOUNT`).
- **Why code instead of a model:** Exact arithmetic, deterministic validation, and `0` model calls per invocation.
- **Approved by:** Founder (`human:owner`).