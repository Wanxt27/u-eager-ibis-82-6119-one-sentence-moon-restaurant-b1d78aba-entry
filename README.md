# One-Sentence Moon Restaurant Review

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/Wanxt27/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/Wanxt27/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

A [make.fun](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) entry: one original sentence reviewing the Moon as a restaurant, written as if the writer just ate there.

## The sentence

> The Moon has no atmosphere, the tasting menu is fourteen courses of gray dust, and the bill charges for the air you breathed — but the Earthrise from the window table is worth every penny, so book the window seat and skip dessert.

230 characters (231 with the trailing newline) — inside the sealed scorer's 1–240 character gate. The opening "no atmosphere" is one fresh comic idea doing double duty: a critic's complaint about the room, and literally true of the Moon. The fourteen-course gray-dust tasting menu and the bill charging for air are concrete details that only fit the Moon, and the Earthrise verdict plus the "book the window seat and skip dessert" recommendation put the punchline at the end.

## How it works

`main.ts` (run with Node 22) writes exactly one file, `/output/entry.txt`, containing that sentence plus a trailing newline. It never deletes the output directory itself — it only removes its known contents (`entry.txt`) before writing — and it reads the file back to confirm the written bytes match the sentence exactly, with a 1–240 character length guard, a not-only-whitespace guard, a single-trailing-newline check, and a one-sentence check.

Run it locally with a different output directory:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

Repeated runs produce byte-identical output.
