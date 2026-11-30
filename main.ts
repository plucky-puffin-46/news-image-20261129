// "The World in One Day (Hybrid)" — news-image-20261129, hybrid poster edition.
//
// entry.png, next to this file, is the finished poster for Sunday 29
// November 2026: a dense one-page broadsheet with 40 verified stories from
// six regions and eight fields. The thirteen panel pictures are AI
// illustrations drawn for their stories (no text in the art); every word on
// the page is typeset by code (Python/PIL) on top of them. The judge grades
// the bytes this program puts in /output/entry.png, so all this program does
// is carry those bytes over whole: it refuses to write a file that is not a
// real, complete PNG of exactly the allowed size, and after writing it reads
// the copy back and compares fingerprints, so a cut-short write fails here,
// loudly, instead of at the gate.
// Run it locally with MAKEFUN_OUTPUT_DIR set, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath as pathFromUrl } from "node:url";

const MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const CEILING = 1048576;
const EDGE = 1024;

const ROOT = path.dirname(pathFromUrl(import.meta.url));
const SOURCE = path.join(ROOT, "entry.png");
const DEST_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DEST = path.join(DEST_DIR, "entry.png");

function die(why: string): never {
  throw new Error(why);
}

function u32(view: Buffer, at: number): number {
  return view.readUInt32BE(at);
}

function textAt(view: Buffer, from: number, to: number): string {
  return view.toString("ascii", from, to);
}

function fingerprint(view: Buffer): string {
  return crypto.createHash("sha256").update(view).digest("hex");
}

const bytes = fs.readFileSync(SOURCE);
if (bytes.length < MAGIC.length || !MAGIC.every((b, i) => bytes[i] === b)) {
  die("entry.png is missing the PNG magic bytes");
}
if (bytes.length > CEILING) {
  die(`entry.png is ${bytes.length} bytes, past the 1 MiB ceiling`);
}
// The first chunk has to be IHDR, exactly 13 bytes; its payload holds the
// width and height as big-endian uint32s at offsets 16 and 20. The poster is
// rendered at exactly 1024 by 1024, so any other size is refused here.
if (u32(bytes, 8) !== 13 || textAt(bytes, 12, 16) !== "IHDR") {
  die("entry.png does not open with a 13-byte IHDR chunk");
}
const wide = u32(bytes, 16);
const tall = u32(bytes, 20);
if (wide !== EDGE || tall !== EDGE) {
  die(`entry.png measures ${wide} by ${tall}, expected ${EDGE} by ${EDGE}`);
}
// Step through the chunk table from just past the 8-byte signature. A chunk
// is a 4-byte length, a 4-byte kind, its payload and a 4-byte CRC; the walk
// has to arrive exactly at the end of the file on the final IEND chunk. A
// file with a header but no picture data would pass the walk, so the presence
// of at least one IDAT chunk is checked on its own as well.
let cursor = 8;
let finalKind = "";
let hasImageData = false;
for (;;) {
  if (cursor + 8 > bytes.length) {
    die("entry.png stops halfway through a chunk header");
  }
  const size = u32(bytes, cursor);
  const kind = textAt(bytes, cursor + 4, cursor + 8);
  const after = cursor + 12 + size;
  if (after > bytes.length) {
    die(`entry.png chunk ${kind} overruns the file`);
  }
  if (kind === "IDAT") {
    hasImageData = true;
  }
  cursor = after;
  finalKind = kind;
  // IEND closes the image: it must be empty and the last chunk, so anything
  // after it is stray data, not part of the picture.
  if (kind === "IEND") {
    if (size !== 0 || after !== bytes.length) {
      die("entry.png carries bytes after its IEND chunk");
    }
    break;
  }
}
if (finalKind !== "IEND" || cursor !== bytes.length) {
  die("entry.png does not close cleanly on IEND");
}
if (!hasImageData) {
  die("entry.png holds no IDAT image data");
}

fs.mkdirSync(DEST_DIR, { recursive: true });
fs.writeFileSync(DEST, bytes);

const written = fs.readFileSync(DEST);
if (fingerprint(written) !== fingerprint(bytes)) {
  die("the copy written out differs from the poster");
}
console.log(`Hybrid broadsheet out: ${DEST} — ${bytes.length} bytes, sha256 ${fingerprint(bytes).slice(0, 12)}`);
