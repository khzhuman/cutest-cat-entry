// Cutest Cat Picture Showdown — make.fun entry.
// Copies the bundled entry.png to the make.fun output directory.
// Deterministic: repeated runs produce byte-identical output.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// Fail loudly (instead of copying nothing) if the bundled image is missing.
if (!existsSync(source)) {
  throw new Error(`bundled entry image not found: ${source}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
console.log(`wrote ${dest} (${statSync(dest).size} bytes)`);
