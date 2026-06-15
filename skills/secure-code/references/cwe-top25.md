---
id: cwe-top25
title: CWE Top 25 implementation weakness checks
load_when:
  - patching implementation code where common weakness patterns may appear
  - reviewing parsing, memory-adjacent, input, auth, path, serialization, or output behavior
risk_domains:
  - common weakness
  - implementation bug
  - secure coding
references:
  - https://cwe.mitre.org/top25/archive/2025/2025_cwe_top25.html
  - https://cwe.mitre.org/
checks:
  - Check for improper neutralization of input before SQL, command, HTML, path, URL, or template use.
  - Check for missing authorization, authentication bypass, path traversal, and insecure deserialization.
  - Check for out-of-bounds, unsafe resource handling, and unchecked error behavior where language-relevant.
expected_output:
  - Relevant CWE-style weakness names.
  - Patch and regression test for each practical weakness.
---

# cwe-top25

Use this module for implementation-level weakness review. It is useful after a broad OWASP pass finds a risky code path.

## Checks

- Injection: SQL, OS command, LDAP, template, HTML, and log injection paths use structured APIs and escaping at the correct sink.
- Access control: object identifiers, tenants, roles, and ownership cannot be changed by client input alone.
- Path handling: file paths are normalized, constrained to an allowlisted base, and not built from raw user input.
- Serialization: untrusted serialized data is not evaluated, hydrated into unsafe classes, or used without schema checks.
- Resource handling: loops, uploads, decompression, and parsing have size, time, and type limits.
- Error handling: failures do not silently allow access or leak sensitive implementation detail.

## Output

Return the CWE-style weakness, vulnerable sink or trust boundary, patch, and regression test. Avoid inventing CWE numbers unless the mapping is clear.
