# The Coco Mademoiselle Copycat Perfume Recipe Contest

[![make.fun · u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/aangerk/coco-mademoiselle-diy-20261213/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/aangerk/coco-mademoiselle-diy-20261213/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

A short, simple DIY perfume recipe in the spirit of Coco Mademoiselle,
built from its public notes. See the bounty:
https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186

## The entry (637 characters)

> Inspired-by Coco Mademoiselle — Sunday Citrus Rose (10 ml)
> Kit: 1 tsp vodka, small jar, teaspoon, coffee filter, 10 ml dark spray bottle.
> Top: 6 drops orange oil + 4 drops bergamot oil.
> Heart: 3 drops rose oil + 3 drops jasmine oil + 2 drops lychee cordial*.
> Base: 2 drops patchouli + 2 drops vetiver + 1 drop vanilla + 2 drops white musk.
> 1) Vodka in jar. Add base, heart, top; swirl 10 sec.
> 2) Rest 2 hrs, sniff; add 1 drop rose or orange if wanted.
> 3) Filter into bottle. Spray skin/cloth; lasts 4-6 hrs, deepens overnight.
> *Lychee cordial is my twist: juicy lift, no fresh fruit. Original inspired-by blend — tune drops, keep ratios.

## Why this recipe

- **True to the public notes, in order:** orange + bergamot on top,
  rose + jasmine + lychee in the heart, patchouli + vetiver + vanilla +
  white musk at the base — every note named, grouped the way it is
  described.
- **Beginner-proof quantities:** one 10 ml bottle, drop counts for every
  ingredient, a 2-hour rest (no long maceration), and a sniff-and-adjust
  step so a first-timer can fix it.
- **Household kit only:** vodka, a jar, a teaspoon, a coffee filter and
  a spray bottle — no lab gear.
- **Its own idea:** lychee cordial instead of fresh fruit gives the
  juicy heart lift without perishable ingredients, and "tune drops,
  keep ratios" invites the mixer to make it theirs. An original
  inspired-by blend, not the commercial formula.

## The program (`main.ts`)

Writes the recipe above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the text is 1–800 characters, carries
all nine public notes, the inspired-by framing, and ordered beginner steps
with drop quantities.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 637 characters (641 bytes UTF-8), inside the 1–800 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
