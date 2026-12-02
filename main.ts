// Entry: "The Pale Verdict"
// Writes the entry text (exactly, no trailing newline) to the resolved
// output path. Output resolution order: MAKEFUN_OUTPUT_DIR -> OUTPUT_PATH
// -> argv[2] (directory -> entry.txt, file -> used directly) -> /output/entry.txt.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "The Pale Verdict";
const OUTPUT_FILENAME = "entry.txt";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return join(outputDir, OUTPUT_FILENAME);
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return outputPath;
  }

  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, OUTPUT_FILENAME);
    }
    return arg;
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
