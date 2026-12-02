// Entry: "The Pale Verdict"
// Writes the entry text (exactly, no trailing newline) to the resolved
// output path. Output resolution order: MAKEFUN_OUTPUT_DIR -> OUTPUT_PATH
// -> argv[2] (directory -> entry.txt, file -> used directly) -> /output/entry.txt.

import { existsSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "The Pale Verdict";

// Script's own directory: the anchor for resolving any bundled asset.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return join(outputDir, "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return outputPath;
  }

  const arg = process.argv[2];
  if (arg) {
    try {
      if (existsSync(arg) && statSync(arg).isDirectory()) {
        return join(arg, "entry.txt");
      }
    } catch {
      // Fall through and treat the argument as a file path.
    }
    return arg;
  }

  return "/output/entry.txt";
}

writeFileSync(resolveOutputPath(), ENTRY, "utf8");
