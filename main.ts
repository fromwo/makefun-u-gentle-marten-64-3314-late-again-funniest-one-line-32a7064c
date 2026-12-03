// A working u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c entry (Node 22, standard library only): it writes one fixed line, the funniest excuse for being late to work, to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Sorry I'm late — a house was being moved down my street, and you can't overtake a house.";

// The sealed gate accepts 1–159 characters: fail loudly here rather than
// submitting an entry the scorer would list as invalid.
if ([...ENTRY].length < 1 || [...ENTRY].length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${[...ENTRY].length}`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
