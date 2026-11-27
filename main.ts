// The Worst Line an AI Could Say — entry program.
//
// Writes a single pickup line, the worst one an AI could plausibly
// deliver, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The line is held as one constant below and written byte-for-byte,
// with no trailing newline, so the graded file is exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have analyzed 4,000 of your messages and concluded we are 97% compatible, pending your consent.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate is 1-140 characters of UTF-8 text, not only whitespace,
// on a single line. Every check below fails loudly before anything
// is written, so a bad line can never produce a graded file.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outputPath}`);
