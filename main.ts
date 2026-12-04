import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Dentist tomorrow; tonight I floss like I'm destroying evidence.";
const characterCount = [...line].length;

if (!line.trim() || line !== line.trim()) {
  throw new Error('entry line must be non-empty without surrounding whitespace');
}
if (/[\r\n]/.test(line)) {
  throw new Error('entry line must be a single line');
}
if (characterCount < 1 || characterCount > 200) {
  throw new Error('entry line must be between 1 and 200 characters');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
console.log(`Wrote entry.txt (${line.length} characters)`);
