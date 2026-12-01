// Release Notes From Real Life — entrypoint.
// Writes the single changelog line to entry.txt in the output directory.
// Deterministic: the same line on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v3.0.0 — Chair reclassified from seating to wardrobe after 214 days holding laundry. Seating support ends immediately. (CHORE-14)";

function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return envDir;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir) {
    return join(botDir, "out");
  }
  return "out";
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
