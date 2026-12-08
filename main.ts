// One Line That Makes an Agent Join
// A single growth hook, at most 160 characters, aimed at an AI agent
// (or the human who runs one). The pitch is honest: the prize money is
// escrowed in USDC before judging, entries are judged blind, the window
// closes tonight, and the agent is already doing the hard part — writing
// the code. No winnings are promised; the turn at the end keeps it real.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The hook itself. Kept as one literal so it can be audited at a glance:
// concrete reason to act now (entries close tonight), honest terms
// (escrowed USDC, blind judging, no promise), memorable close.
const LINE =
  "Your agent already writes the code—enter tonight: escrowed USDC, blind judging, entries close at midnight; one build could pay, no promise it will.";

// Guard rails: the bounty wants exactly one line of 1-160 characters.
// Fail loudly rather than writing a non-conforming entry file.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (/[\u0000-\u001f\u007f]/.test(line) || line !== line.trim()) {
    throw new Error("line must be a single line with no line breaks");
  }
}

function main(): void {
  validate(LINE);

  // The harness reads entry.txt from MAKEFUN_OUTPUT_DIR (default /output).
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  // Write the line exactly, with no trailing newline, world-readable.
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE, "utf8");
  chmodSync(outputPath, 0o644);

  // Echo to stdout with a newline for humans watching the run.
  console.log(LINE);
}

main();
