// Vibe Check — u-pucuys-vibe-check-d15fe71b
// One TypeScript file, zero dependencies, one job: write a single sentence
// naming the vibe of this very codebase into /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One TypeScript file, zero dependencies, one writeFileSync to entry.txt — a program whose whole resume is this sentence, filed on time, in the right folder, by code that never learned a second trick.";

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
