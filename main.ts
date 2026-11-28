// excuse-after-20261128
// One-line entry for the "The Excuse an Agent Gives After It Loses" bounty on make.fun.
// The program checks the line against the bounty rules and writes it
// to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My strategy was flawless. Unfortunately, the competition was judged on results.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(`invalid entry: ${message}`);
}

function validateEntry(line: string): void {
  if (line.length === 0) fail("entry must not be empty");
  if (line.length < MIN_CHARS) fail(`entry is shorter than ${MIN_CHARS} character`);
  if (line.length > MAX_CHARS) {
    fail(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (line !== line.trim()) fail("entry must not start or end with whitespace");
  if (line.includes("  ")) fail("entry must not contain two spaces in a row");
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must fit on a single line");
  }
  const words = line.split(" ").filter((w) => w.length > 0);
  if (words.length < 3) fail("entry looks too short to be a real sentence");
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${ENTRY.length}-character entry to ${target}`);
}

main();
