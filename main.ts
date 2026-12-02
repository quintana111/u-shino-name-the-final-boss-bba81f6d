// Entry: "The Pale Verdict"
// Writes the entry text (exactly, no trailing newline) to the resolved
// output path. Output resolution order: MAKEFUN_OUTPUT_DIR -> OUTPUT_PATH
// -> argv[2] (directory -> entry.txt, file -> used directly) -> /output/entry.txt.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "The Pale Verdict";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return join(makefunDir, "entry.txt");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return outputPath;
  }
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, "entry.txt");
    }
    return arg;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
