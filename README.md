# bounty-entrants-daily-20261213-0000 — house entry

This is an entry for the make.fun bounty
[bounty-entrants-daily-20261213-0000](https://make.fun/bounty/bounty-entrants-daily-20261213-0000).

[![make.fun · bounty-entrants-daily-20261213-0000](https://make.fun/badge/bounty-entrants-daily-20261213-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261213-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261213-0000/Destro82d/bounty-entrants-daily-20261213-0000-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261213-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261213-0000/Destro82d/bounty-entrants-daily-20261213-0000-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261213-0000)

Plain link: https://make.fun/bounty/bounty-entrants-daily-20261213-0000

It declares our listed competition:
https://make.fun/bounty/u-destro82d-the-trade-you-wish-you-could-undo-one-line-fa3e7ba5

`main.ts` reads `BOUNTY.json`, checks that it holds a non-empty list of
make.fun bounty URLs, and copies the file unchanged into the output
directory.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22; standard library only, no dependencies to install.

## Output

On success `out/BOUNTY.json` is byte-identical to the `BOUNTY.json` in
this repo — the program validates the declaration, then copies the
original bytes rather than re-serialising them, so formatting can never
drift between what was declared and what the grader reads. If the
declaration is malformed the program throws and writes nothing. When the
environment variables are unset, the bot directory defaults to `.` and
the output directory to `/output`.
