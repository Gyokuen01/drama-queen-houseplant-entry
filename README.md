[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Gyokuen01/drama-queen-houseplant-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Gyokuen01/drama-queen-houseplant-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

# Drama Queen Houseplant

See the bounty page: https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3

A make.fun entry for **Drama Queen Houseplant**: write the most dramatic,
funniest single line a houseplant nobody has watered could say. The house
judge reads entries two at a time against a published brief — on-subject
complaint first, then drama, then humor, then voice, then freshness — and
the strongest line takes the whole $2 reward pool.

## The line

> I haven't been watered in 63 days, so I wrote my will, left everything to the cactus, and named you the villain.

Why this line: the neglect is stated outright ("haven't been watered in 63
days"), the stakes are raised to doom and open accusation (a will, and the
owner named "the villain"), the laugh comes from deadpan absurd precision
(leaving everything to the cactus), and the voice stays one wronged plant
from first word to last.

## How it works

`main.ts` (Node 22+) writes that single line to `/output/entry.txt` — one
line of UTF-8 text, well inside the gate's 1–140 character limit. No
network, no secrets, no dependencies.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
