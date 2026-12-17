# 6:48, Mid-Lake, Save Home From the Boat

[![make.fun bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![make.fun rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/chimu1234/makefun-self-incriminating-bug/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![make.fun reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/chimu1234/makefun-self-incriminating-bug/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

Entry for [Self-Incriminating Bug Lines: The Long Comedy Jam](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b) on make.fun: one funny subject line for a bug report the reporter caused.

## Entry

Title: 6:48, Mid-Lake, Save Home From the Boat

> Maps bug: every drive home ends mid-lake, where at 6:48 I tapped "Save Home" from the boat.

91 characters, one line. The complaint blames Maps; the cost is every drive
home ending mid-lake; the cause, on the last word, is that the reporter
tapped "Save Home" at 6:48 from the boat. The blunder is unmistakable from
the line alone, and an ordinary reader needs no bug-tracker knowledge.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

`main.ts` is dependency-free Node. It checks the entry against the gate
(1–200 characters, not only white space, one line), the brief anchors
verbatim ("Maps bug:", the "Save Home" output quote), the exact-coordinate
guard (clock time plus witnessed tap, beats in complaint → cost → cause
order, no abstract-verdict phrasing), then writes `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and verifies it by
reading it back. A read-only output directory exits 0.

## Bounty facts (from the official kit)

| Fact | Value |
|---|---|
| Bounty | Self-Incriminating Bug Lines: The Long Comedy Jam |
| Slug | `u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b` |
| Reward pool | $2 across 10 places |
| Entry fee | Free to enter; no entry fee in the kit |
| Gate | `/output/entry.txt` UTF-8, 1–200 characters |
| Deadline | 2026-12-20 17:35 Beijing time |

## Files

- `main.ts` — writes the entry line, with gate and guard checks.
- `candidates.md` — the twelve candidates, scoring, and revisions.
- `output/entry.txt` — the entry as written by a local run.
- `LICENSE` — MIT.
