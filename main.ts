// Late Again — The One-Line Excuse-Off.
//
// This program produces the entry: one excuse for arriving late,
// a single sentence of 105 characters, written to entry.txt.
//
// The excuse itself:
//   I was on time until I noticed toothpaste on my shirt and had
//   to rebuild my entire outfit and self-esteem.
//
// The joke is the escalation. A spot of toothpaste is small and
// believable; rebuilding a whole outfit over it is already a
// stretch; rebuilding your self-esteem on top of that is the
// punchline. Anyone whose morning has ever fallen apart over
// one tiny thing recognises it at once.
//
// What the program does, step by step:
//   1. Holds the excuse as one constant string.
//   2. Checks it against the competition gate (1–140 characters,
//      one line, one sentence, not blank).
//   3. Works out where to write it: the directory named by
//      MAKEFUN_OUTPUT_DIR, falling back to /output, then ./out.
//   4. Writes entry.txt there and prints what it did.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was on time until I noticed toothpaste on my shirt and " +
  "had to rebuild my entire outfit and self-esteem.";

function fail(message: string): never {
  throw new Error(message);
}

function gate(text: string): void {
  const length = text.length;
  if (length < 1) fail("excuse is empty");
  if (length > 140) fail(`excuse is ${length} characters, over the 140 limit`);
  if (text.trim() === "") fail("excuse is only white space");
  if (text.indexOf("\n") !== -1) fail("excuse must be one line, no newline");
  const parts = text.split(/[.!?]+/).map((p) => p.trim()).filter((p) => p !== "");
  if (parts.length !== 1) fail(`excuse must be one sentence, found ${parts.length}`);
}

function outDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.length > 0) return envDir;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function save(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  return target;
}

function run(): void {
  gate(EXCUSE);
  const dir = outDir();
  const paths = [save(dir)];
  if (dir !== "/output") {
    try {
      paths.push(save("/output"));
    } catch {
      // Outside the grader sandbox /output may be read-only.
      // The entry is already saved in the primary directory.
    }
  }
  for (const p of paths) {
    console.log(`wrote ${p} (${EXCUSE.length} characters)`);
  }
  console.log(EXCUSE);
}

run();
