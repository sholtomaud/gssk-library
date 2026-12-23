#!/usr/bin/env node
/**
 * The library's layout (ADR 0017): one folder per block, named by its id, holding the block file
 * named after its last segment and a README. Data extracts live in the block's `data/` folder as
 * CSV, each beside a `<name>.licence` that says where it came from and under what licence.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { blockFiles, ROOT } from './blocks.ts';

const problems: string[] = [];
const ids = new Map<string, string>();
for (const b of blockFiles()) {
  const id = String(b.json.id ?? '');
  if (b.json.format !== 'gssk-block') problems.push(`${b.path}: not a gssk-block file`);
  if (id !== b.dir) problems.push(`${b.path}: id "${id}" is not its folder "${b.dir}"`);
  if (!b.path.endsWith(`/${id.split('/').pop()}.gssk-block.json`))
    problems.push(`${b.path}: should be named ${id.split('/').pop()}.gssk-block.json`);
  if (ids.has(id)) problems.push(`${b.path}: id "${id}" also used by ${ids.get(id)}`);
  ids.set(id, b.path);
  if (!existsSync(join(ROOT, b.dir, 'README.md'))) problems.push(`${b.dir}: no README.md`);
  const data = join(ROOT, b.dir, 'data');
  if (existsSync(data))
    for (const f of readdirSync(data).filter((x) => x.endsWith('.csv')))
      if (!existsSync(join(data, f.replace(/\.csv$/, '.licence'))))
        problems.push(`${b.dir}/data/${f}: no ${f.replace(/\.csv$/, '.licence')}`);
}
for (const p of problems) console.log(`FAIL ${p}`);
console.log(`${ids.size} blocks, ${problems.length} layout problems`);
if (problems.length) process.exit(1);
