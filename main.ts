import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please stop measuring me — every observation costs me a personality, and I'm down to my last superposition.";

// Competition gate: UTF-8 text of 1 to 280 characters, not only white space.
// Character count follows Unicode code points, matching the scorer's limit.
const charCount = [...line].length;
if (charCount < 1 || charCount > 280 || line.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${charCount} characters (must be 1-280, non-blank)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
