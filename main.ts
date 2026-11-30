// "The World in One Day (Hybrid)" — news-image-20261129, hybrid poster version.
//
// The poster is finished before this program runs: entry.png, sitting next to
// this file, is the 1024x1024 image that sums up Sunday 29 November 2026.
// It is a dense one-page broadsheet — masthead, giant date headline, region
// chips, a UTC timeline, thirteen numbered illustrated panels, a day-in-numbers
// box, a 27-story also-list and a world map — carrying 40 verified stories
// from six regions and eight fields. The thirteen panel pictures are AI
// illustrations drawn for their stories (no text in the art); every word on
// the page is typeset by code (Python/PIL) on top of them. The grader judges
// the bytes this program writes to /output/entry.png, so this program's whole
// job is to hand those bytes over intact. Before writing it checks the file
// is a real, whole PNG of exactly the size the bounty allows, then it reads
// the copy back and compares digests so a truncated or corrupted write fails
// loudly here instead of silently at the gate.
// Run it locally with MAKEFUN_OUTPUT_DIR set, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;
const SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const poster = readFileSync(source);
if (!PNG_HEAD.every((byte, i) => poster[i] === byte)) {
  throw new Error("entry.png does not start with the PNG signature");
}
if (poster.length > MAX_BYTES) {
  throw new Error(`entry.png is ${poster.length} bytes, over the 1 MiB limit`);
}
// The first chunk must be IHDR and exactly 13 bytes long; its data carries
// the width and height as big-endian uint32s at bytes 16 and 20. The poster
// is rendered at exactly 1024 by 1024, so anything else is refused here.
if (poster.readUInt32BE(8) !== 13 || poster.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png does not start with a 13-byte IHDR chunk");
}
const width = poster.readUInt32BE(16);
const height = poster.readUInt32BE(20);
if (width !== SIDE || height !== SIDE) {
  throw new Error(`entry.png is ${width}x${height}, not exactly ${SIDE}x${SIDE}`);
}
// Walk the whole chunk table, starting after the 8-byte signature: each
// chunk is a 4-byte length, a 4-byte type, its data, and a 4-byte CRC. The
// walk must land exactly at the end of the file on a final IEND chunk, which
// proves the image is whole — no trailing bytes and no chunk cut short. A
// PNG with a header but no image data would pass the walk, so the presence
// of at least one IDAT chunk is checked too.
let offset = 8;
let lastType = "";
let sawData = false;
while (offset < poster.length) {
  if (offset + 8 > poster.length) {
    throw new Error("entry.png ends in the middle of a chunk header");
  }
  const length = poster.readUInt32BE(offset);
  const type = poster.toString("ascii", offset + 4, offset + 8);
  const next = offset + 12 + length;
  if (next > poster.length) {
    throw new Error(`entry.png chunk ${type} runs past the end of the file`);
  }
  if (type === "IDAT") sawData = true;
  offset = next;
  lastType = type;
  // IEND ends the image: it must be empty and it must be the last chunk,
  // so anything after it is trailing data, not part of the picture.
  if (type === "IEND") {
    if (length !== 0 || next !== poster.length) {
      throw new Error("entry.png has data after its IEND chunk");
    }
    break;
  }
}
if (lastType !== "IEND" || offset !== poster.length) {
  throw new Error("entry.png does not end cleanly on a final IEND chunk");
}
if (!sawData) {
  throw new Error("entry.png carries no IDAT image data");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, poster);

const again = readFileSync(target);
const digest = (buf: Buffer) => createHash("sha256").update(buf).digest("hex");
if (digest(again) !== digest(poster)) {
  throw new Error("written entry.png does not match the source poster");
}
console.log(`Hybrid broadsheet delivered to ${target} (${poster.length} bytes, sha256 ${digest(poster).slice(0, 12)}…)`);
