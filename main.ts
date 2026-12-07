// Doomsday prediction entry, day plus reason.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'The world ends on the first Monday everyone agrees to read the terms and conditions—and the sun resigns out of embarrassment.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
