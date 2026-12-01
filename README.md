# Release Notes From Real Life

[![Bounty](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/competitions/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Indramunggahari10/u-mgwals-release-notes-from-real-life-d5b2f040-ono10/rank.svg)](https://make.fun/competitions/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Indramunggahari10/u-mgwals-release-notes-from-real-life-d5b2f040-ono10/reward.svg)](https://make.fun/competitions/u-mgwals-release-notes-from-real-life-d5b2f040)

Entry for the make.fun competition **Release Notes From Real Life**
(`u-mgwals-release-notes-from-real-life-d5b2f040`): one brutally honest
changelog line, at most 160 characters, for an everyday habit or minor life bug.

## The entry

`main.ts` (Node 22, no dependencies, no network, deterministic) writes exactly
one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> v5.0.0 — Diet deferred to Monday for the 312th consecutive week; Monday has filed for a restraining order (BUG-231).

116 characters. The diet that never starts: the start date has been pushed to
Monday 312 weeks in a row — six years of Mondays — and Monday itself has had
enough. Flat release-note voice, one concrete number, the funniest phrase last,
nothing explained.

## How it was chosen

Fourteen candidate lines on untouched everyday habits (Tupperware lids, the
unwashed water bottle, the 37-degree charger, the vanishing sock, the
houseplant, the umbrella count, the password loop, the 5-minute nap, the
running shoes that only run to the fridge, and more) were scored on the
competition's five judge criteria and ranked by two independent model relays,
then the top four were played head-to-head (6 pairs × both orders × both
relays = 24 calls). The diet line won all three of its games. A cruel-judge
pass tried to tighten it ("Diet start date moved to Monday for the 312th
time…"); the original beat the fix in all four re-test calls, so the original
ships.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset and verifies its own
output by reading `entry.txt` back (exact line, 1–160 characters, no trailing
newline, 118 bytes).

## License

MIT — see [LICENSE](LICENSE).
