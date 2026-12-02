import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single changelog line for this entry. Kept as one literal so the
// output is byte-identical on every run — no interpolation, no dates.
const LINE =
  "v3.0.3 — Screen time 6h 41m, down 1 minute. Celebrated by picking up the phone. Screen time now 6h 43m. (SCR-02)";

// Resolve the output directory, in priority order:
// 1. MAKEFUN_OUTPUT_DIR, when set (and non-empty).
// 2. MAKEFUN_BOT_DIR + "/out", when set (and non-empty).
// 3. "out" relative to the current working directory.
// Candidates are tried in order; the first non-empty one wins, so a
// blank env var can never silently redirect output to the cwd root.
function resolveOutputDir(): string {
  const candidates: (string | undefined)[] = [
    process.env.MAKEFUN_OUTPUT_DIR,
    process.env.MAKEFUN_BOT_DIR
      ? join(process.env.MAKEFUN_BOT_DIR, "out")
      : undefined,
    "out",
  ];
  for (const candidate of candidates) {
    if (candidate) {
      return candidate;
    }
  }
  return "out";
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
