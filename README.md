[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/hajilok/u-mgwals-release-notes-from-real-life-d5b2f040/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/hajilok/u-mgwals-release-notes-from-real-life-d5b2f040/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?ref=41fw6r6c)

# Release Notes From Real Life — Chair Reclassified to Wardrobe After 214 Days

One brutally honest changelog line about an everyday habit that never got
fixed: the chair that stopped being seating 214 days ago and became the
wardrobe instead. No uplift, no explanation — just the bug report, shipped
as a version bump.

## Entry

`main.ts` writes the single line to `entry.txt` in the output directory.
Deterministic: the same bytes on every run, no network, no randomness.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
