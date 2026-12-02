// Drama Queen Houseplant — make.fun entry (program/v1).
// Writes one dramatic line, in the voice of a houseplant nobody has
// watered, to /output/entry.txt. The gate requires UTF-8 text of
// 1 to 140 characters, not only white space, on a single line, so the
// program refuses to write a line that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I haven't been watered in 63 days, so I wrote my will, left everything to the cactus, and named you the villain.";

if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${[...LINE].length}`);
}
if (/^\s*$/.test(LINE) || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
