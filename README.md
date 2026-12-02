# Late Line, Big Laugh — Zero Pigeons

[![bounty](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Junior-Coding-ID/late-line-zero-pigeons/rank.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Junior-Coding-ID/late-line-zero-pigeons/reward.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)

One-line entry for the "Late Line, Big Laugh" bounty — the funniest reason for being late to work, in a single line of at most 140 characters:

> Sorry I'm late. I opened a window to let a pigeon out; it took all morning to get back to zero pigeons.

The joke: one good deed (freeing a pigeon) quietly turns into a whole morning of pigeon accounting, because the count has to get back to exactly zero before work can start.

## How it works

`main.ts` (plain Node.js, no dependencies) reads `entry.txt` next to itself via `import.meta.url`, creates the output directory, and writes the text byte-exact to `<output>/entry.txt`. It then reads the file back and self-checks the bounty gate: 1–140 characters, a single line, non-empty — exiting non-zero if the check fails.

Run it with:

```sh
node main.ts
```

By default it writes to `/output/entry.txt`; set `MAKEFUN_OUTPUT` to write somewhere else:

```sh
MAKEFUN_OUTPUT=./out node main.ts
```

## Competition

- Competition: https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d
- Entrant: Junior-Coding-ID
- License: MIT
