import { readFile, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname;
export const REFERENCES_DIR = join(ROOT, 'skills', 'secure-code', 'references');

export async function readModules() {
  const files = (await readdir(REFERENCES_DIR))
    .filter((file) => file.endsWith('.md'))
    .sort();

  const modules = [];
  for (const file of files) {
    const path = join(REFERENCES_DIR, file);
    const text = await readFile(path, 'utf8');
    const { data, body } = parseFrontmatter(text, file);
    modules.push({ file, path, data, body });
  }
  return modules;
}

export function parseFrontmatter(text, file = 'unknown') {
  if (!text.startsWith('---\n')) {
    throw new Error(`${file}: missing YAML frontmatter`);
  }

  const end = text.indexOf('\n---\n', 4);
  if (end === -1) {
    throw new Error(`${file}: frontmatter is not closed`);
  }

  const yaml = text.slice(4, end);
  const body = text.slice(end + 5).trim();
  return { data: parseSimpleYaml(yaml, file), body };
}

export function parseSimpleYaml(yaml, file) {
  const data = {};
  let currentKey = null;

  for (const rawLine of yaml.split('\n')) {
    const line = rawLine.trimEnd();
    if (!line.trim()) continue;

    const keyMatch = /^([a-z_]+):(?:\s*(.*))?$/.exec(line);
    if (keyMatch) {
      const [, key, value] = keyMatch;
      currentKey = key;
      if (value) {
        data[key] = value.replace(/^["']|["']$/g, '');
      } else {
        data[key] = [];
      }
      continue;
    }

    const itemMatch = /^\s*-\s+(.+)$/.exec(line);
    if (itemMatch && currentKey) {
      if (!Array.isArray(data[currentKey])) {
        throw new Error(`${file}: ${currentKey} must be an array before list items`);
      }
      data[currentKey].push(itemMatch[1].replace(/^["']|["']$/g, ''));
      continue;
    }

    throw new Error(`${file}: unsupported frontmatter line: ${line}`);
  }

  return data;
}

export function moduleIdFromFile(file) {
  return basename(file, '.md');
}
