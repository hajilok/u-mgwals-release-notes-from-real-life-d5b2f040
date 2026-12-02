// Release Notes From Real Life — defense round 3 entry.
// The whole submission is one changelog line about the alarm habit:
// four alarms are configured every night, and only the last one works.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 160;

// Version 6.0 is the first alarm; the joke lands on the final word.
const entryLine =
  "v6.0 — Alarms: 6:00, 6:05, 6:10, 6:15. First three are decorative.";

function checkLine(line: string): void {
  const characters = [...line].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(
      `entry must be 1-${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function publish(line: string): number {
  checkLine(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  return [...line].length;
}

const written = publish(entryLine);
console.log(`wrote ${written} characters to ${OUTPUT_PATH}`);
