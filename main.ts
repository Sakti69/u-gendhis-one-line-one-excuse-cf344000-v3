// One Line, One Excuse — entry program (Node 22, stdlib only).
// Writes the single one-sentence delay excuse to /output/entry.txt
// exactly, with no trailing newline (gate: UTF-8, 1-200 characters).
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output.
// Revised after re-reading: excuse is 104 characters, one sentence,
// escalation read -> patched himself -> admin access lands at the end.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  "We're delaying again: the final boss read our patch notes, patched himself, and now he has admin access.";

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), EXCUSE);
