---
id: auth-session
title: Authentication, authorization, and session checks
load_when:
  - changing login, logout, session, JWT, cookie, password reset, role, permission, tenant, or admin behavior
  - reviewing APIs that accept user, organization, tenant, or object identifiers
risk_domains:
  - authentication
  - authorization
  - session management
references:
  - https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
checks:
  - Check authorization at the server-side object and tenant boundary.
  - Check session cookies, JWT claims, expiry, rotation, revocation, and reset-token handling.
  - Check login and recovery flows for enumeration, replay, brute force, and unsafe redirects.
expected_output:
  - Auth/session findings with affected trust boundaries.
  - Patch and negative tests for bypass or replay cases.
---

# auth-session

Use this module for identity and access-control work. UI-only checks do not count as authorization.

## Checks

- Server-side access control verifies the authenticated principal can access the specific object, tenant, action, and role.
- JWT or session claims are validated for issuer, audience, expiry, signature, rotation, and revocation expectations.
- Cookies use appropriate `HttpOnly`, `Secure`, `SameSite`, path, and domain scope.
- Password reset, email verification, invite, and magic-link tokens are single-use, scoped, expiring, and not logged.
- Account lookup, login, reset, and MFA flows avoid user enumeration where practical.
- Admin and support workflows have separate authorization checks and audit events.
- Open redirects are not introduced in login, logout, invitation, or callback flows.

## Output

Return the boundary checked, bypass attempts considered, patch applied, and tests for unauthorized, cross-tenant, expired, replayed, or role-mismatched requests.
