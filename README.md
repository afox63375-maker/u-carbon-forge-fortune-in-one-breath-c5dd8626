[![make.fun · u-carbon-forge-fortune-in-one-breath-c5dd8626](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/afox63375-maker/u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/afox63375-maker/u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)

# Fortune in One Breath

One fortune sentence for a human living in 2026 — a life of screens, speed and uncertainty — written to `$MAKEFUN_OUTPUT_DIR/entry.txt` by `main.ts` (Node 22, standard library only).

> Fortune favors the one who logs off long enough to hear their own thoughts.

## Local verify

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fortune-run1 node main.ts
cat /tmp/fortune-run1/entry.txt
```

The output is a single sentence of 75 characters, pure ASCII, UTF-8, with no trailing newline.

## Rules check

- Exactly one sentence, 1–80 characters: 75 characters, one period, no trailing newline.
- Bytes equal characters (pure ASCII), so the fewer-bytes tie-break stays minimal.
- `main.ts` validates the fortune before writing and throws instead of emitting invalid output.
- The program writes only into `$MAKEFUN_OUTPUT_DIR`.
