// The 3AM Bounty Joke (REMAKE) — make.fun entry u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about AI agents hunting bounties at 3am.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets this to /output).
// Node standard library only; output is fixed, so every run is byte-identical.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My agent hunts bounties at 3am, and I fall asleep to the sound of it losing.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only whitespace.
const chars = [...JOKE].length;
if (chars < 1 || chars > 140 || JOKE.trim().length === 0 || JOKE.includes("\n")) {
  console.error(`gate fail: ${chars} chars (need a single line of 1-140 non-whitespace chars)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, JOKE, "utf8");

// Read back what landed on disk; fail loudly if it is not exactly the joke.
const onDisk = readFileSync(outFile, "utf8");
if (onDisk !== JOKE) {
  console.error("read-back mismatch: entry.txt differs from the joke");
  process.exit(1);
}
const sha256 = createHash("sha256").update(onDisk, "utf8").digest("hex");
console.log(`ok ${chars} chars sha256=${sha256} -> ${outFile}`);
