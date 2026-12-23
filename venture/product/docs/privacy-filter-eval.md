# OpenAI Privacy Filter Evaluation — Ledger Desk

## Honest Limits & Plan Note
- **Not an anonymization guarantee:** OpenAI Privacy Filter is a measured layer (Apache 2.0, ~1.5B params / 4-bit weights ~1 GB). It cannot run inside a 128 MB Cloudflare Worker isolate; production runs it in a Cloudflare Container (`standard-1`, 4 GiB, Workers Paid plan). On the free plan, run locally for evaluation and tests.
- **Primary language:** Trained mostly on English; regional/Urdu names, initials, and custom account formats require hybrid regex rules and human-reviewed evals.

## Operating Point Choice
- For flows sending text to models that forbid personal data: choose **high recall** (accepting occasional over-masking of business names rather than risking a leak).
- Fixed-format rules handle `private_email`, `account_number`, `private_phone`, and `secret` deterministically alongside the model for person names.