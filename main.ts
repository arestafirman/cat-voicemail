// Funniest Cat Voicemail Greeting — entry program.
//
// Writes Chairman Meow's voicemail greeting to /output/entry.txt.
// Deterministic: no network, no dependencies, no randomness, no input.
//
// The greeting, exactly 120 characters (the competition cap):
//   Hi, you've reached Chairman Meow. Your sock is safe. Leave 3 salmon
//   treats by the door by 6 p.m. No cops. No dogs. Meow.
//
// Chairman Meow is holding the caller's sock hostage. The ransom is
// three salmon treats, left by the door, by six p.m. No cops. No dogs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREETING =
  "Hi, you've reached Chairman Meow. Your sock is safe. Leave 3 salmon treats by the door by 6 p.m. No cops. No dogs. Meow.";

// The gate counts every character and the cap is 120, so the length
// check runs before anything is written — and the file gets NO trailing
// newline, because 120 + 1 would fail the gate.
if (GREETING.length !== 120) {
  throw new Error(`greeting must be exactly 120 characters, got ${GREETING.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), GREETING, "utf8");
