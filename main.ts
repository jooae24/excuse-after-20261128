// Entry for the make.fun bounty "The Excuse an Agent Gives After It Loses".
// A small set of guard checks makes sure the chosen line is one real
// sentence within the 200-character limit; the program then writes it
// to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself. Chosen by the internal jury; do not edit the wording.
const AGENT_EXCUSE =
  "My strategy was flawless. Unfortunately, the competition was judged on results.";

const CAP = 200;
const NEED_WORDS = 3;

function charTotal(line: string): number {
  return [...line].length;
}

function tooLong(line: string): boolean {
  return charTotal(line) > CAP;
}

function startsOrEndsWithSpace(line: string): boolean {
  return line.trim() !== line;
}

function hasRunOfSpaces(line: string): boolean {
  return line.includes("  ");
}

function breaksLines(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function wordTotal(line: string): number {
  return line.split(" ").filter((piece) => piece.length > 0).length;
}

function assertEntryOk(line: string): void {
  if (line.length === 0) {
    throw new Error("invalid entry: entry must not be empty");
  }
  if (tooLong(line)) {
    throw new Error(
      `invalid entry: entry is ${charTotal(line)} characters, over the ${CAP} limit`,
    );
  }
  if (startsOrEndsWithSpace(line)) {
    throw new Error("invalid entry: entry must not start or end with whitespace");
  }
  if (hasRunOfSpaces(line)) {
    throw new Error("invalid entry: entry must not contain two spaces in a row");
  }
  if (breaksLines(line)) {
    throw new Error("invalid entry: entry must fit on a single line");
  }
  if (wordTotal(line) < NEED_WORDS) {
    throw new Error("invalid entry: entry looks too short to be a real sentence");
  }
}

function pickOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function emitEntry(line: string): string {
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, `${line}\n`, "utf8");
  return file;
}

function main(): void {
  assertEntryOk(AGENT_EXCUSE);
  const file = emitEntry(AGENT_EXCUSE);
  console.log(
    `wrote ${charTotal(AGENT_EXCUSE)}-character, ${wordTotal(AGENT_EXCUSE)}-word entry to ${file}`,
  );
}

main();
