// Release Notes From Real Life — entrypoint.
// Writes the single changelog line to /output/entry.txt (1-160 chars, UTF-8).
// Deterministic: the same line on every run, no randomness, no network, no env.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "v3.0.0 \u2014 Chair reclassified from seating to wardrobe after 214 days holding laundry. Seating support ends immediately. (CHORE-14)";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.MAKEFUN_BOT_DIR ? join(process.env.MAKEFUN_BOT_DIR, "out") : "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
