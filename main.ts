// Deny Everything: The Golden Retriever Sofa Cushion Contest
//
// This program writes ONE square picture to $MAKEFUN_OUTPUT_DIR/entry.png
// (default /output/entry.png): an editorial cartoon of a golden retriever
// planted proudly in the middle of an exploded teal sofa cushion, white
// fluff erupting in a halo around it, one paw raised in a dismissive
// "not me" gesture, smug side-eye firmly denying everything.
//
// The artwork ships next to this file as entry.png (1024x1024, true PNG,
// 474,737 bytes — under the 1 MiB gate). The program is a deterministic,
// offline copier with self-checks: it validates the asset's magic bytes
// and size before copying, then verifies the written file byte-for-byte
// in length. No network, no randomness, no dependencies.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB hard limit for the picture gate.

// Resolve paths relative to this file so the program works from any cwd.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

function fail(message: string): never {
  console.error(`deny-retriever: ERROR ${message}`);
  process.exit(1);
}

// 1. The bundled asset must exist before we promise anything.
if (!existsSync(source)) fail(`bundled asset not found: ${source}`);

// 2. Validate format by magic bytes: PNG (89 50 4E 47) or JPEG (FF D8 FF).
const head = readFileSync(source).subarray(0, 4);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) fail("entry.png is neither PNG nor JPEG data");

// 3. Enforce the size gate up front so a bad asset never reaches /output.
const sourceBytes = statSync(source).size;
if (sourceBytes > MAX_BYTES) fail(`entry.png is ${sourceBytes} bytes, over the 1 MiB limit`);

// 4. Create the output directory (idempotent) and copy the picture over.
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

// 5. Verify the copy landed intact: same byte count as the source.
const writtenBytes = statSync(destination).size;
if (writtenBytes !== sourceBytes) {
  fail(`copy mismatch: wrote ${writtenBytes} bytes, expected ${sourceBytes}`);
}

console.log(
  `deny-retriever: wrote ${destination} (${writtenBytes} bytes, ${isPng ? "PNG" : "JPEG"}). ` +
    "The dog denies everything.",
);
