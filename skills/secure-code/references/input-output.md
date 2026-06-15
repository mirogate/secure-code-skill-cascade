---
id: input-output
title: Input, output, and parser boundary checks
load_when:
  - changing forms, API payloads, file uploads, URL fetches, templates, HTML, Markdown, SQL, shell commands, or serialization
  - reviewing user-controlled data before it reaches a sink
risk_domains:
  - injection
  - xss
  - csrf
  - ssrf
  - file upload
references:
  - https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
  - https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
checks:
  - Check untrusted input is schema-validated before use.
  - Check output encoding happens for the correct browser, SQL, shell, URL, path, or template context.
  - Check uploads, URL fetches, redirects, and parsers are constrained by allowlists and size limits.
expected_output:
  - Input sources, sinks, and encoders or validators used.
  - Patch and test for malicious input.
---

# input-output

Use this module when untrusted data crosses a parser or rendering boundary.

## Checks

- Identify the source, transformation, trust boundary, and sink.
- Prefer schema validation, typed parsing, and allowlists over broad regex filters.
- Use parameterized database APIs and avoid string-built queries.
- Encode at output for the exact context: HTML text, attribute, URL, JavaScript, CSS, Markdown, or template.
- For SSRF, allowlist destination schemes and hosts, block private ranges where applicable, and avoid following attacker-controlled redirects blindly.
- For uploads, verify content type, extension, size, storage path, scanning posture, and public access.
- For CSRF-sensitive browser flows, verify same-site cookies and CSRF token or origin checks.
- For path handling, normalize and constrain to an expected directory.

## Output

Return the untrusted source, sink, validator or encoder, blocked exploit case, and test coverage.
