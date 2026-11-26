// The One-Sentence Apology Your Agent Owes You — make.fun entry.
// Writes the winning one-sentence apology to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apology =
  "Sorry I apologized twice in my last message and still shipped the exact bug you asked me to fix.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

// Guard the competition gate locally: one sentence, 1–200 characters.
const trimmed = apology.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`apology length ${trimmed.length} outside gate 1-200`);
}
const sentenceEnders = (trimmed.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !trimmed.endsWith(".")) {
  throw new Error("apology must be exactly one sentence ending in a period");
}

const dir = outputDirectory();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), trimmed, "utf8");
