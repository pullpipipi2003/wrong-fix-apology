import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "I'm sorry I promised your bug was gone for good after marching into the wrong file, heroically fixing a bug you didn't have, and breaking login."
);
