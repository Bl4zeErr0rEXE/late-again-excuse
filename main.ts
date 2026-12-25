// Late Again: The One-Line Excuse Contest
// Writes the single entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late: my elevator stopped at every floor for a neighbor, a stroller, and a man carrying soup like it was his newborn.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 160) {
  throw new Error("entry outside the 1-160 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
