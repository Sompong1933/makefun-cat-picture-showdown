// Cutest Cat Picture Showdown entry (Node 22, standard library only): its image is
// the entry.png beside this file — a tiny ginger kitten in an oversized yellow
// raincoat and red boots, gazing up at its own giant lion reflection in a rain
// puddle at golden dusk. The kitten is small; the lion it dreams of being is big:
// that is the whole idea in the frame. The program copies the image to
// /output/entry.png. The gate takes a whole PNG or JPEG of at most 1 MiB and
// 1024 by 1024 pixels, and the judge sees exactly the bytes copied. (The file is
// JPEG bytes under the entry.png name, which the gate allows.)
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), outPath);

// Verify the copy: a whole JPEG, within the gate's 1 MiB limit. The copy is
// deterministic: both grader runs write the same bytes, since the source file is fixed.
const bytes = readFileSync(outPath);
if (bytes.subarray(0, 3).toString('hex') !== 'ffd8ff') throw new Error('entry.png is not a JPEG');
if (statSync(outPath).size > 1048576) throw new Error('entry.png exceeds 1 MiB');
console.log(`entry.png written (${bytes.length} bytes)`);
