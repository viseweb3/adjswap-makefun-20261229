# Swap every adjacent pair — byte golf

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/viseweb3/adjswap-makefun-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/viseweb3/adjswap-makefun-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

Node 22 program (`main.ts`, plain JavaScript, standard library only) that
swaps the characters at positions 1 and 2, 3 and 4, 5 and 6, and so on,
on every line of the input; an odd last character keeps its place.

## How it works

- Reads the one `.in` file in `MAKEFUN_INPUT_DIR` (fallback `/input`) and
  writes the matching `.out` file in `MAKEFUN_OUTPUT_DIR` (fallback
  `/output`).
- A character is a Unicode code point, so a character past U+FFFF stays
  whole; spreading a line into an array iterates code points, not UTF-16
  code units.
- The line feed alone ends a line. Splitting and rejoining on LF keeps
  empty lines anywhere, the trailing LF, and every space, tab and other
  character exactly where the swap puts it.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```
