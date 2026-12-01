// programmer-joke-r2 — make.fun one-liner entry.
// One programmer joke, at most 140 characters.
// Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "I told my code it had one job. It segfaulted out of spite and left a core dump as its resignation letter.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Never writes inside the repo: the scoring sandbox mounts /bot read-only.
