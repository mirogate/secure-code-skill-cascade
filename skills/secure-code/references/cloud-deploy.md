---
id: cloud-deploy
title: Cloud, edge, and deployment checks
load_when:
  - changing hosting, Cloudflare Workers, Pages, server config, headers, CORS, CSP, environment variables, routing, redirects, or public exposure
  - reviewing deployment or infrastructure changes
risk_domains:
  - cloud configuration
  - headers
  - cors
  - csp
  - deployment
references:
  - https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Cross-Origin_Resource_Sharing_Cheat_Sheet.html
checks:
  - Check public routes, redirects, and fallback behavior expose only intended files or APIs.
  - Check CSP, CORS, HSTS, security headers, cache rules, and noindex/staging controls.
  - Check secrets and environment variables are separated across production, staging, and preview.
expected_output:
  - Deployment surfaces reviewed.
  - Header, routing, or environment fixes applied.
---

# cloud-deploy

Use this module for public hosting, edge, server, and deployment configuration.

## Checks

- Verify production returns indexable `200` responses only for intended public pages.
- Verify staging, preview, and internal environments avoid accidental indexing.
- Review CORS allowlists and credentialed requests; avoid wildcard origins with credentials.
- Review CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and frame protections.
- Verify redirects are canonical, finite, and do not create open redirect behavior.
- Verify public cache rules do not cache private or user-specific responses.
- Ensure environment variables and secrets are scoped by environment and not exposed to clients.
- For edge workers, check request body limits, method allowlists, rate limits, and safe errors.

## Output

Return routes/configuration reviewed, header or deploy changes made, verification commands, and residual deployment risks.
