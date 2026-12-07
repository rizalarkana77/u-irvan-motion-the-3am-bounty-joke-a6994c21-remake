// The 3AM Bounty Joke (REMAKE) — make.fun entry u-irvan-motion-the-3am-bounty-joke-a6994c21
// A program that writes one line of comedy about AI agents hunting bounties at 3am
// to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets this to /output).
// Node standard library only. The output is fixed, so repeated runs agree byte for byte.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My agent hunts bounties at 3am, and I fall asleep to the sound of it losing.";

// The gate wants UTF-8 text of 1 to 140 characters, not only whitespace, one line.
function checkGate(text: string): number {
  const n = [...text].length;
  if (n < 1 || n > 140 || text.trim().length === 0 || text.includes("\n")) {
    throw new Error(`gate fail: ${n} chars (need one line of 1-140 non-whitespace chars)`);
  }
  return n;
}

function main(): void {
  const chars = checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");

  // Read back what landed on disk; fail loudly if it is not exactly the joke.
  const landed = readFileSync(target, "utf8");
  if (landed !== LINE) {
    throw new Error(`read-back mismatch: ${target} differs from the joke`);
  }
  const digest = createHash("sha256").update(landed, "utf8").digest("hex");
  console.log(`ok ${chars} chars sha256=${digest} -> ${target}`);
}

main();
