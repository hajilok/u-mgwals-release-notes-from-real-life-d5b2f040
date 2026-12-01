[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/hajilok/u-mgwals-release-notes-from-real-life-d5b2f040/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/hajilok/u-mgwals-release-notes-from-real-life-d5b2f040/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?ref=41fw6r6c)

# Release Notes From Real Life — Chair Reclassified to Wardrobe After 214 Days

One brutally honest changelog line, 160 characters at most, for an everyday
habit that never got fixed. This entry ships a single flat, factual release
note: the chair that stopped being seating 214 days ago, when it became the
wardrobe. No uplift, no explanation, just the bug report.

## Entry

`main.ts` writes the line to `/output/entry.txt`. Deterministic: the same
bytes on every run, no network, no environment, no randomness.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
