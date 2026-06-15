#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, readModules } from './module-lib.mjs';

function parseArgs(argv) {
  const args = { scenario: null, list: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--scenario') args.scenario = argv[++i];
    else if (argv[i] === '--list') args.list = true;
    else if (!args.scenario) args.scenario = argv[i];
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const modules = await readModules();
const moduleById = new Map(modules.map((module) => [module.data.id, module]));

if (args.list) {
  for (const module of modules) console.log(`${module.data.id}: ${module.data.title}`);
  process.exit(0);
}

if (!args.scenario) {
  console.error('Usage: node scripts/compose.mjs --scenario <scenario-name>');
  process.exit(1);
}

const scenarioPath = join(ROOT, 'examples', 'scenarios', `${args.scenario}.json`);
const scenario = JSON.parse(await readFile(scenarioPath, 'utf8'));
const rootSkill = await readFile(join(ROOT, 'skills', 'secure-code', 'SKILL.md'), 'utf8');

const selected = [];
for (const id of scenario.expected_modules) {
  const module = moduleById.get(id);
  if (!module) throw new Error(`${args.scenario}: unknown module ${id}`);
  selected.push(module);
}

const output = [
  `# Composed secure-code Skill: ${scenario.name}`,
  '',
  `Task: ${scenario.task}`,
  '',
  '## Root Skill',
  rootSkill.trim(),
  '',
  '## Loaded Modules',
  ...selected.flatMap((module) => [
    '',
    `### ${module.data.title}`,
    '',
    module.body.trim()
  ])
].join('\n');

console.log(output);
