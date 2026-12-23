#!/usr/bin/env node
/**
 * Writes each block's README.md from its block file, so the two never disagree:
 * node tools/readme.ts (or --check, as CI does, to fail when one is out of date).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { blockFiles, ROOT } from './blocks.ts';

const check = process.argv.includes('--check');
let stale = 0;

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join('\n');

for (const b of blockFiles()) {
  const j = b.json;
  const file = b.path.split('/').pop();
  const codes = Object.entries(j.codes ?? {}).map(
    ([k, v]) => `${k.toUpperCase()} ${Array.isArray(v) ? v.join(', ') : v}`
  );
  const sources = Object.values(j.provenance ?? {}) as { by: string }[];
  const count = (by: (s: string) => boolean) => sources.filter((s) => by(s.by)).length;
  const text = `<!-- Written by tools/readme.ts from ${file}: edit the block, then run it. -->

# ${j.name}

\`${j.id}\` · version ${j.version} · ${j.review ? 'reviewed' : (j.checked?.trust ?? 'not yet checked')}

${j.description ?? ''}

## Who its sources studied

${j.population ?? 'Not stated.'}

## References

${list(j.references ?? ['None given.'])}
${codes.length ? `\n## Classification\n\n${list(codes)}\n` : ''}
## Ports

| Symbol | Direction | Carrier |
| --- | --- | --- |
${(j.ports ?? []).map((p: any) => `| ${p.label ?? p.node} | ${p.direction} | ${p.carrier ?? '—'} |`).join('\n')}

## Measures that can calibrate it

| Column | Observes or drives | Unit |
| --- | --- | --- |
${(j.measures ?? []).map((m: any) => `| \`${m.column}\` | ${m.label ?? m.target} | ${m.unit ?? '—'} |`).join('\n')}

## Parameters

${sources.length} inputs with a source: ${count((s) => s === 'data')} cited, ${count((s) => s === 'calibration')} calibrated, ${count((s) => s !== 'data' && s !== 'calibration')} assumed. Each assumption says why in the block file.

## Tests

${list((j.tests ?? []).map((t: any) => `**${t.id}**: ${t.label ?? ''}. ${t.source ?? ''} Passes at ${t.fitness.stat} ${t.fitness.max !== undefined ? `≤ ${t.fitness.max}` : `≥ ${t.fitness.min}`}.`))}
`;
  const path = join(ROOT, b.dir, 'README.md');
  const now = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (now === text) continue;
  stale++;
  if (check) console.log(`FAIL ${b.dir}/README.md is out of date: run node tools/readme.ts`);
  else writeFileSync(path, text);
}
if (check && stale) process.exit(1);
if (!check) console.log(`wrote ${stale} README${stale === 1 ? '' : 's'}`);
