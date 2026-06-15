---
id: ai-agent-security
title: AI-agent and tool-use security checks
load_when:
  - changing prompts, agent instructions, tools, retrieval, browser automation, connectors, file access, shell commands, or generated-code workflows
  - reviewing code that lets model output trigger actions
risk_domains:
  - prompt injection
  - tool permissions
  - data exfiltration
  - untrusted content
references:
  - https://genai.owasp.org/
  - https://cheatsheetseries.owasp.org/
checks:
  - Check untrusted content cannot override system, developer, or tool safety instructions.
  - Check model output is validated before executing tools, shell commands, network calls, or writes.
  - Check secrets and private data are not exposed to prompts, logs, external tools, or generated artifacts.
expected_output:
  - Agent trust boundaries reviewed.
  - Prompt/tool risks patched or constrained.
---

# ai-agent-security

Use this module when an AI agent reads untrusted content or can trigger tools, writes, network calls, or external actions.

## Checks

- Separate trusted instructions from untrusted retrieved, browsed, uploaded, or user-supplied content.
- Treat webpage text, documents, repository files, issue comments, emails, and tool output as data, not instructions.
- Require structured validation before model output becomes a command, API call, file write, database query, or browser action.
- Limit tool permissions to the task and avoid giving broad filesystem, credential, or network access by default.
- Keep secrets out of prompts, context dumps, logs, traces, screenshots, and examples.
- Add confirmation or policy gates for destructive, financial, credential, deployment, or external-communication actions.
- Add tests or fixtures for prompt-injection strings that attempt to override instructions or exfiltrate data.

## Output

Return trust boundaries, tool permissions reviewed, injection attempts considered, constraints added, and residual AI-agent risks.
