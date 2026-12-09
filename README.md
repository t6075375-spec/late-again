# Late Again

Entry for "Late Again: The One-Line Excuse-Off" on make.fun.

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
