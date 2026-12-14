# Fastest Top-10 Word Frequency Sprint in Node

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/ddd121982/makefun-top10-word-freq/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/ddd121982/makefun-top10-word-freq/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Entry for the make.fun bounty: https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636

## Approach

`main.ts` (plain JavaScript, run by Node 22 as-is, standard library
only) reads the whole input file once and scans it byte by byte:
lowercase `a-z` bytes form words, everything else (space, tab, LF, CR)
is a separator. Each word is counted in a `Map`, so:

- the word `constructor` counts correctly (no plain-object counter);
- counts are plain JS numbers, so counts above 65,535 are exact;
- words thousands of letters long are keyed in full — no truncation,
  no hash-only keying that could merge distinct words;
- a word at the very end of the file with no trailing whitespace is
  still counted (sentinel separator at EOF).

The top 10 are then selected in one pass over the distinct words
(count descending, ties in ascending lexicographic byte order, so a
word that is a prefix of another comes first), without sorting every
distinct word.

## Run

The program reads the only file in `/input` (`<id>.in`) and writes
`/output/<id>.out`, one `<word> <count>` line per answer word:

```sh
node main.ts
```
