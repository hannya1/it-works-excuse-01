# It works on my machine

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hannya1/it-works-excuse-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hannya1/it-works-excuse-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

> my hosts file still points prod at 127.0.0.1, so my laptop thought it WAS production, and it broke at 9:04 a.m. while the client watched.

## Why it should win

The hosts-file twist makes the laptop itself the production server. The exact hour (9:04 a.m.) and exact witness (the client) make the failure specific, funny in one read, and relatable to anyone who has given a live demo.

## How it works

Run `node main.ts` with Node 22.18+ (or `node --experimental-strip-types main.ts` with earlier Node 22). No dependencies or network access are needed.

The runner creates `$MAKEFUN_OUTPUT_DIR` recursively (default `/output`) and writes UTF-8 `entry.txt` with no trailing newline. For a local run:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Validation requires non-whitespace content, no leading or trailing whitespace, no newlines or control characters (U+0000–U+001F, U+007F–U+009F, U+2028, or U+2029), and at most 200 characters counted as Unicode code points. The runner logs the count and the exact line.
