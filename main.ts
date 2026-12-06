// One Line, No Mercy: Roast Your Codebase
// Writes a single roast line (<=180 characters) to /output/entry.txt.
// The roast: a TypeScript migration that stalled at 62% two years ago,
// leaving every file bilingual and neither language trusting the other.
// The grader sandbox mounts /output and keeps / read-only: this program
// never deletes /output itself, and the relative write below is wrapped
// in try/catch so a read-only working directory cannot fail the run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The migration to TypeScript stopped at 62% two years ago, so now every file is bilingual and neither language trusts the other.";

// Self-check the gate before writing: the entry must be 1-180 characters.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`Roast line must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Best-effort local copy next to the program; must never fail the run.
try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // Working directory may be read-only in the grader sandbox; ignore.
}
