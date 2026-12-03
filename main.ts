// The Funniest Late Excuse: One Sentence, Judged — make.fun entry
//
// One line, one excuse: a swan proposes to the train's engine and the
// meeting has to wait, because nobody with a heart breaks up a happy couple.
// This program's only job is to write that excuse to entry.txt exactly as
// written, with nothing added and nothing cut. Output is byte-identical on
// every run: the same constant, no clock, no random input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const EXCUSE =
  "My train was delayed because a swan proposed to the engine, and I refused to be the one who broke up a happy couple.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(EXCUSE, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();
