// One Line: The Funniest Excuse for Being Late to Work (make.fun entry).
//
// The entry is a single line of at most 160 characters. It is written as a
// store-listing pitch for "Alibi", a late-excuse app, with the funniest
// excuse itself quoted inside it: the parrot that learned the doorbell.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Alibi turns 'my parrot learned the doorbell' into a funny, boss-ready " +
  "late excuse in one tap — pick a tone, copy, send, stroll in. " +
  "No sign-up: download free.";

// Guard the contest limits before writing: exactly one line, <= 160 chars.
if (entry.includes("\n") || entry.length === 0 || entry.length > 160) {
  throw new Error(`entry must be one line of 1-160 characters, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
