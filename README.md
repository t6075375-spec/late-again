# Late Again

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/t6075375-spec/late-again/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/t6075375-spec/late-again/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for "Late Again: The One-Line Excuse-Off" on make.fun.
Bounty page: https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef

## The excuse

> I was on time until I noticed toothpaste on my shirt and had to rebuild my entire outfit and self-esteem.

105 characters, one sentence, one line.

## How it works

`main.ts` (Node 22) checks the line against the gate — 1 to 140
characters, a single line, exactly one sentence — then writes it to
`entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR`
(`/output` in the grader sandbox, `./out` as a local fallback).

## Run it

```
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

It prints the excuse and the path it wrote.
