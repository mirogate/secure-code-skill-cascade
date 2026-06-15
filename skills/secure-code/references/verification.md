---
id: verification
title: Security verification and residual-risk reporting
load_when:
  - finishing a security-sensitive code change or review
  - deciding what tests, commands, and final risk language should accompany a patch
risk_domains:
  - testing
  - acceptance criteria
  - residual risk
references:
  - https://owasp.org/www-project-application-security-verification-standard/
  - https://cheatsheetseries.owasp.org/
checks:
  - Add a negative test for the exploit path when feasible.
  - Run relevant unit, integration, build, lint, or security checks.
  - Report residual risks and avoid broad secure or compliant claims.
expected_output:
  - Tests run and exact result.
  - Residual risk statement.
---

# verification

Use this module before completing a security-relevant task.

## Checks

- Add a regression test that fails before the patch and passes after it where feasible.
- Include negative tests for unauthorized, malformed, cross-tenant, replayed, injected, or untrusted-content cases.
- Run the narrowest reliable test first, then broader build/test checks if the blast radius justifies it.
- Verify docs, examples, and comments do not instruct insecure patterns.
- Confirm the final answer states what was checked and what remains out of scope.
- Do not claim the system is secure, certified, compliant, or production-ready unless external evidence supports that claim.

## Output

Return commands run, test results, coverage gaps, residual risks, and exact references used.
