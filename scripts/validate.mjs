#!/usr/bin/env node
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, readModules, moduleIdFromFile } from './module-lib.mjs';

const REQUIRED_KEYS = ['id', 'title', 'load_when', 'risk_domains', 'references', 'checks', 'expected_output'];
const REQUIRED_SCENARIOS = [
  'web-api-auth',
  'form-input-handling',
  'dependency-update',
  'cloudflare-worker-deploy',
  'ai-agent-tooling'
];
const REQUIRED_DEMOS = [
  'auth-bypass',
  'xss',
  'sql-injection',
  'secret-logging',
  'dependency-risk',
  'prompt-injection'
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function requireArray(module, key, min = 1) {
  const value = module.data[key];
  if (!Array.isArray(value) || value.length < min) {
    fail(`${module.file}: ${key} must contain at least ${min} item(s)`);
  }
}

const modules = await readModules();
const ids = new Set();

for (const module of modules) {
  for (const key of REQUIRED_KEYS) {
    if (!(key in module.data)) fail(`${module.file}: missing ${key}`);
  }

  if (module.data.id !== moduleIdFromFile(module.file)) {
    fail(`${module.file}: id must match filename`);
  }

  if (ids.has(module.data.id)) {
    fail(`${module.file}: duplicate module id ${module.data.id}`);
  }
  ids.add(module.data.id);

  requireArray(module, 'load_when');
  requireArray(module, 'risk_domains');
  requireArray(module, 'references');
  requireArray(module, 'checks', 3);
  requireArray(module, 'expected_output', 2);

  if (!module.body.includes('## Checks')) fail(`${module.file}: missing ## Checks section`);
  if (!module.body.includes('## Output')) fail(`${module.file}: missing ## Output section`);
}

for (const scenario of REQUIRED_SCENARIOS) {
  const file = join(ROOT, 'examples', 'scenarios', `${scenario}.json`);
  try {
    const parsed = JSON.parse(await readFile(file, 'utf8'));
    for (const id of parsed.expected_modules || []) {
      if (!ids.has(id)) fail(`${scenario}.json: unknown module ${id}`);
    }
  } catch (error) {
    fail(`${scenario}.json: ${error.message}`);
  }
}

for (const demo of REQUIRED_DEMOS) {
  const dir = join(ROOT, 'examples', 'vulnerable-patches', demo);
  try {
    const files = await readdir(dir);
    if (!files.some((file) => file.startsWith('before.'))) fail(`${demo}: missing before file`);
    if (!files.some((file) => file.startsWith('after.'))) fail(`${demo}: missing after file`);
    if (!files.includes('README.md')) fail(`${demo}: missing README.md`);
  } catch (error) {
    fail(`${demo}: ${error.message}`);
  }
}

const localLinks = [
  'README.md',
  'SECURITY.md',
  'CONTRIBUTING.md',
  'CHANGELOG.md',
  'module.schema.json',
  'skills/secure-code/SKILL.md',
  'portable/secure-code-cascade.md'
];

for (const link of localLinks) {
  try {
    await access(join(ROOT, link));
  } catch {
    fail(`missing required file ${link}`);
  }
}

const portable = await readFile(join(ROOT, 'portable', 'secure-code-cascade.md'), 'utf8');
for (const id of ids) {
  if (!portable.includes(id)) fail(`portable/secure-code-cascade.md does not mention ${id}`);
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}

console.log(`Validated ${modules.length} security modules, ${REQUIRED_SCENARIOS.length} scenarios, and ${REQUIRED_DEMOS.length} vulnerable patch demos.`);
