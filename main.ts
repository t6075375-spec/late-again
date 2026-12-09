// Late Again: The One-Line Excuse-Off — entry program.
//
// Rebuilt in a fresh session after the competition opened, so the
// build transcript starts inside the competition window.
//
// The program writes exactly one excuse to /output/entry.txt:
// the funniest single excuse for arriving late, in one sentence
// under 140 characters.
//
// The excuse (105 characters, inside the 1-140 gate):
//   "I was on time until I noticed toothpaste on my shirt and
//    had to rebuild my entire outfit and self-esteem."
//
// Why this line works: a tiny, believable spot of toothpaste
// cascades into rebuilding an entire outfit — and then, in the
// punchline, an entire self-esteem. The laugh comes from the
// escalation, and it stays believable: anyone can picture
// noticing the toothpaste, changing the shirt, and the morning
// unravelling from there.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was on time until I noticed toothpaste on my shirt and " +
  "had to rebuild my entire outfit and self-esteem.";

// The grader's gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space, a single line,
// and exactly one sentence.
function checkExcuse(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  const sentences = text.split(/[.!?]/).filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error("excuse must be exactly one sentence");
  }
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR
// (in its sandbox that directory is /output). Locally, fall back to
// /output when it can be created, otherwise to ./out.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  return target;
}

function main(): void {
  checkExcuse(EXCUSE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  // Belt and braces: the brief names /output/entry.txt explicitly,
  // so also write there whenever the primary directory is elsewhere.
  if (primaryDir !== "/output") {
    try {
      written.push(writeEntry("/output"));
    } catch {
      // /output may not be writable outside the grader sandbox;
      // the primary directory already holds the entry.
    }
  }
  for (const path of written) {
    console.log(`wrote ${path} (${EXCUSE.length} characters)`);
  }
  console.log(EXCUSE);
}

main();
