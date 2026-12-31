// Write the entry text to the output directory, enforcing the gate:
// UTF-8 text of 1 to 1000 characters, not only white space.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function writeEntry(outDir: string, text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000 || text.trim().length === 0) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, 'entry.txt');
  writeFileSync(path, text, 'utf8');
  return path;
}
