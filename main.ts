// One Word for the Boss — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the single
// word that best describes a boss. The word was picked by comparing
// candidates against the judge's brief (funny on its own, rings true,
// fresh, travels across workplaces) and the winner-learnings rule that
// a one-word entry must land with no caption at all.
//
// Node 22+, standard library only. No network, no files read besides
// this one, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen word: a boss who forgets every decision by the next
// morning, asks the same question twice, and has to be told the same
// thing three times — a small, forgetful fish in a big chair.
const WORD = "Goldfish";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Validate the word the way the gate will: exactly one word,
  // 1-24 characters, no whitespace anywhere in it — and, stricter
  // than the gate, one unbroken run of letters, so nothing that
  // looks like a phrase, a hyphenated pair, or a caption can slip
  // through if the word is ever changed.
  if (WORD.length < 1 || WORD.length > 24) {
    fail(`word must be 1-24 characters, got ${WORD.length}`);
  }
  if (!/^[A-Za-z]+$/.test(WORD)) {
    fail("word must be a single run of letters, no spaces or punctuation");
  }
  if (/\s/.test(WORD)) {
    fail("word must not contain whitespace");
  }
  if (WORD.trim() !== WORD) {
    fail("word must not have leading or trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, WORD, "utf8");

  // Verify what was written, byte-for-byte, before reporting success.
  const written = readFileSync(outFile);
  if (!written.equals(Buffer.from(WORD, "utf8"))) {
    fail("entry.txt does not match the chosen word byte-for-byte");
  }

  console.log(`wrote ${written.length} bytes to ${outFile}: ${WORD}`);
}

main();
