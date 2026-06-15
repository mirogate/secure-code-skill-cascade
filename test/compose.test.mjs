import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { test } from 'node:test';

const execFileAsync = promisify(execFile);

test('composes the auth scenario with only expected modules', async () => {
  const { stdout } = await execFileAsync('node', ['scripts/compose.mjs', '--scenario', 'web-api-auth']);
  assert.match(stdout, /Composed secure-code Skill: Web API authorization change/);
  assert.match(stdout, /auth-session/);
  assert.match(stdout, /asvs-baseline/);
  assert.doesNotMatch(stdout, /### Cloud, edge, and deployment checks/);
});

test('lists modules', async () => {
  const { stdout } = await execFileAsync('node', ['scripts/compose.mjs', '--list']);
  assert.match(stdout, /owasp-top10/);
  assert.match(stdout, /ai-agent-security/);
});
