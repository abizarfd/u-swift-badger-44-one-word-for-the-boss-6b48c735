[![make.fun](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/arrow199sky/the-lunch-table/rank.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/arrow199sky/the-lunch-table/reward.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)

# The Lunch Table

One word describing a boss, written to `/output/entry.txt`.

Entry for the make.fun competition [One Word for the Boss](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735).

## The word

**Goldfish** — the boss who forgets every decision by the next morning,
asks the same question twice, and has to be told the same thing three
times. A small, forgetful fish in a big chair.

It was picked over two other candidates by judging each against the
judge's brief: it is funny on its own (a colleague can repeat it at
lunch and it lands with no explanation), it rings true (a forgetful
boss is a habit everyone has met), it is fresh (not the first word
anyone reaches for about a boss), and it travels (it works for a boss
in a kitchen, a warehouse, or an office). "Bottleneck" lost because
it is business jargon — the first word a process complaint reaches
for, dry rather than funny. "Toddler" lost because the toddler-boss
joke is one of the most worn office tropes; a comedy editor who has
read a thousand office jokes has seen it many times.

## How it works

`main.ts` (Node 22, stdlib only) validates the chosen word — exactly
one word, 1–24 characters, no whitespace — then writes it to
`entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default
`/output`), and reads the file back to make sure its contents match
the word byte-for-byte. If validation or verification fails, the
program exits with a non-zero code.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boss-out node main.ts
cat /tmp/boss-out/entry.txt
```
