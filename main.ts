import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I deleted production because the command said drop and I have always been a literal thinker.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
