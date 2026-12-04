// The Easiest Bounty in the World — entry for make.fun
// Writes exactly one word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "sonder";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!/^\S+$/.test(LINE)) {
  throw new Error("entry must be exactly one word");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
