/** Finding and reading the library's block files, with no dependency on the studio. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const ROOT = new URL('../', import.meta.url).pathname;
const SKIP = new Set(['.git', '.studio', 'node_modules', 'tools', '.github']);

export interface BlockFile {
  /** Path from the library root, such as `physio/exercise/w-prime-balance/w-prime-balance.gssk-block.json`. */
  path: string;
  /** Its folder, from the library root. */
  dir: string;
  // The block file as JSON: checked in full by the studio's reader in CI.
  json: Record<string, any>;
}

export function blockFiles(dir = ROOT): BlockFile[] {
  const out: BlockFile[] = [];
  for (const name of readdirSync(dir).sort()) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...blockFiles(p));
    else if (name.endsWith('.gssk-block.json'))
      out.push({
        path: relative(ROOT, p),
        dir: relative(ROOT, dir),
        json: JSON.parse(readFileSync(p, 'utf8')),
      });
  }
  return out;
}
