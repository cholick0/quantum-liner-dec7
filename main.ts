import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please stop measuring me — every observation costs me a personality, and I'm down to my last superposition.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
