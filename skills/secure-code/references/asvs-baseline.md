---
id: asvs-baseline
title: ASVS-inspired baseline verification
load_when:
  - validating web or API security behavior beyond a quick OWASP category check
  - adding acceptance criteria for auth, validation, session, API, storage, or configuration changes
risk_domains:
  - verification
  - web api
  - security requirements
references:
  - https://owasp.org/www-project-application-security-verification-standard/
  - https://github.com/OWASP/ASVS
checks:
  - Define the security invariant the code must preserve.
  - Add verification checks at the trust boundary, not only helper functions.
  - Include negative tests for unauthorized, malformed, replayed, or cross-tenant requests.
expected_output:
  - Baseline verification notes tied to the changed behavior.
  - Test cases or manual checks that prove the invariant.
---

# asvs-baseline

Use this module when a change needs verifiable security requirements. Treat ASVS as an inspiration source, not as a certification claim.

## Checks

- Identify the trust boundary: browser to server, service to service, admin to tenant, worker to origin, or agent to tool.
- State one or two invariants that must remain true after the change.
- Verify authn/authz, input validation, output encoding, error handling, session state, logging, and configuration at the boundary.
- Add negative tests for the most likely bypass, not only happy-path tests.
- Prefer integration tests for access control, API behavior, and tenant isolation.

## Output

Return the security invariants, test coverage added or missing, and any ASVS-inspired areas that remain out of scope.
