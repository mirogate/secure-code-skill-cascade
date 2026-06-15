---
id: data-secrets
title: Data protection, secrets, and privacy checks
load_when:
  - changing environment variables, tokens, credentials, logs, analytics, PII, exports, backups, encryption, or tenant data access
  - reviewing code that handles secrets or sensitive records
risk_domains:
  - secrets
  - pii
  - logging
  - tenancy
references:
  - https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html
checks:
  - Check secrets are not committed, logged, exposed to clients, or included in generated artifacts.
  - Check sensitive data has purpose, retention, tenant isolation, and access boundaries.
  - Check logs are useful for incident review without leaking credentials, tokens, or PII.
expected_output:
  - Sensitive fields and storage or log paths reviewed.
  - Redaction, isolation, or retention fixes applied.
---

# data-secrets

Use this module when code handles sensitive data or operational secrets.

## Checks

- Search for hardcoded API keys, private keys, credentials, tokens, connection strings, and secret-like values.
- Ensure secrets stay server side and are read from approved runtime configuration.
- Redact secrets and PII in logs, errors, analytics, traces, test snapshots, screenshots, and support exports.
- Verify tenant isolation in queries, caches, object storage keys, queues, and background jobs.
- Verify encryption expectations for sensitive storage and transport.
- Ensure exports, backups, and admin downloads enforce authorization and retention expectations.
- Minimize data collection and keep privacy-sensitive fields purposeful.

## Output

Return the sensitive data classes reviewed, redaction or storage changes made, tests run, and residual privacy or retention risks.
