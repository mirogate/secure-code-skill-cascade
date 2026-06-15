---
id: owasp-top10
title: OWASP Top 10 risk review
load_when:
  - reviewing web application, API, frontend, backend, form, auth, session, or data-flow changes
  - deciding whether a change introduces a broad web security risk
risk_domains:
  - broken access control
  - cryptographic failures
  - injection
  - insecure design
  - security misconfiguration
references:
  - https://owasp.org/www-project-top-ten/
  - https://owasp.org/Top10/
checks:
  - Check server-side authorization before trusting client-visible state.
  - Check input reaches a parser, database, shell, browser, file path, URL fetcher, or template renderer safely.
  - Check sensitive data is protected in transit, at rest, in logs, and in error responses.
  - Check security defaults, headers, CORS, CSP, redirects, and exposed debug behavior.
expected_output:
  - OWASP risk categories considered.
  - Specific issue, patch, or residual risk for each relevant category.
---

# owasp-top10

Use this module as the broad web application risk pass. It is intentionally category-oriented; load narrower modules for patch details.

## Checks

- Access control: verify object, tenant, role, and ownership checks happen server side.
- Crypto and data: verify secrets, tokens, PII, and credentials are not exposed or weakly protected.
- Injection: verify structured APIs or parameterization are used for SQL, shell, HTML, URLs, templates, and parsers.
- Design: verify the workflow has a security invariant, not only scattered validation.
- Misconfiguration: verify security headers, CORS, debug flags, default credentials, and public exposure.
- Vulnerable components: inspect dependency and lockfile changes when libraries move.
- Authentication: verify account recovery, session handling, rate limits, and MFA-sensitive flows.
- Integrity: verify signed or trusted sources for packages, build artifacts, and critical client assets.
- Logging: verify failures are observable without leaking secrets or sensitive data.
- SSRF/deserialization: verify untrusted URLs, files, and serialized formats are constrained.

## Output

Return the relevant OWASP categories, concrete findings, fixes applied, and residual risks. Do not say the application is OWASP compliant.
