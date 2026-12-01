// Release Notes From Real Life — make.fun u-mgwals-release-notes-from-real-life-d5b2f040
// Writes exactly one changelog line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, no dependencies, no network, deterministic.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v5.0.0 — Diet deferred to Monday for the 312th consecutive week; Monday has filed for a restraining order (BUG-231).";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read-back self-check: the file must hold exactly the line, nothing else.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the expected line");
}
if ([...written].length > 160 || [...written].length < 1) {
  throw new Error("entry.txt is outside the 1-160 character gate");
}
if (written.endsWith("\n") || written.trim() !== written) {
  throw new Error("entry.txt must have no trailing newline and no surrounding whitespace");
}
const byteLen = Buffer.byteLength(written, "utf8");
if (byteLen !== 118) {
  throw new Error(`entry.txt must be 118 bytes, got ${byteLen}`);
}
