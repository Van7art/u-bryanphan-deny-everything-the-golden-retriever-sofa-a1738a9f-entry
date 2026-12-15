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
// offline copier with self-checks: it validates the asset's magic bytes,
// byte size, and (for PNG) pixel dimensions before copying, then verifies
// the written file matches the source in length. No network, no
// randomness, no dependencies.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB hard limit for the picture gate.
const MAX_DIMENSION = 1024; // Pictures must fit within 1024x1024 pixels.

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
const data = readFileSync(source);
const isPng = data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47;
const isJpeg = data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
if (!isPng && !isJpeg) fail("entry.png is neither PNG nor JPEG data");

// 3. For PNG, read the pixel dimensions from the IHDR chunk: width and
//    height are big-endian uint32s at byte offsets 16 and 20 (right after
//    the 8-byte signature, 4-byte chunk length, and "IHDR" type). The
//    contest caps pictures at 1024x1024, so reject anything larger here
//    instead of shipping an asset the gate would refuse.
let dimensions = "";
if (isPng) {
  if (data.length < 24) fail("entry.png is too short to hold a PNG IHDR header");
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width === 0 || height === 0) fail(`entry.png has invalid dimensions ${width}x${height}`);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`entry.png is ${width}x${height}, over the ${MAX_DIMENSION}x${MAX_DIMENSION} limit`);
  }
  dimensions = `, ${width}x${height}`;
}

// 4. Enforce the size gate up front so a bad asset never reaches /output.
const sourceBytes = statSync(source).size;
if (sourceBytes > MAX_BYTES) fail(`entry.png is ${sourceBytes} bytes, over the 1 MiB limit`);

// 5. Create the output directory (idempotent) and copy the picture over.
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

// 6. Verify the copy landed intact: same byte count as the source, and
//    the same SHA-256 digest, so a same-length corruption cannot slip by.
const writtenBytes = statSync(destination).size;
if (writtenBytes !== sourceBytes) {
  fail(`copy mismatch: wrote ${writtenBytes} bytes, expected ${sourceBytes}`);
}
const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const sourceDigest = digest(data);
const writtenDigest = digest(readFileSync(destination));
if (writtenDigest !== sourceDigest) {
  fail(`copy digest mismatch: wrote sha256 ${writtenDigest}, expected ${sourceDigest}`);
}

console.log(
  `deny-retriever: wrote ${destination} (${writtenBytes} bytes, ` +
    `${isPng ? "PNG" : "JPEG"}${dimensions}). The dog denies everything.`,
);
