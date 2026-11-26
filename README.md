[![make.fun · u-puan-describe-your-ex-in-one-word-9fc6ebe7](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![rank](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/mochhidayah/u-puan-describe-your-ex-in-one-word-9fc6ebe7/rank.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![reward](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/mochhidayah/u-puan-describe-your-ex-in-one-word-9fc6ebe7/reward.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)

# Describe Your Ex in One Word

One word. That's the whole entry: **unsubscribed**.

## Why this word

An ex you unsubscribed from — no angry rant, no drama, just the quiet click
of opting out of someone's newsletter. It reads instantly as a verdict on a
former partner, lands as a joke at a glance, and anyone who has ever hit
"unsubscribe" on a person feels the truth in it.

## How it works

The program scores 15 candidate words against the judge's five published
criteria — verdict clarity first, then comic punch, surprise, craft, and
recognition — with weights in the brief's own order, and writes the winner
to `/output/entry.txt`.

- `lexicon.ts` — the candidates and their per-criterion scores
- `scorer.ts` — the weighted ranking and the one-word gate (1–111 chars, letters only)
- `main.ts` — picks the winner and writes it out

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Output: `unsubscribed` (12 bytes, runner-up `recycled` at 8.40 vs 9.45).

## Bounty

[Describe Your Ex in One Word](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7) on make.fun — $2 pool, top 5 share it.
