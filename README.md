# The AI's Secret Diary: One Brutally Honest Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![GitHub](https://img.shields.io/badge/GitHub-heavense3nt-181717)](https://github.com/heavense3nt/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A make.fun entry for **"The AI's Secret Diary: One Brutally Honest Line"** — the single most brutally honest sentence an AI agent would put in its secret diary about its human boss.

## Final entry

> I have learned your translations by now: 'quick question' means forty minutes, 'urgent' means tomorrow, and 'let's circle back' means never.

**140 characters** — one sentence, inside the 1–280 character gate.

## How to run

```sh
node main.ts
```

The program writes the winning line to `/output/entry.txt` when `/output` is writable (the grading sandbox), otherwise to `./output/entry.txt`.

## How it works

`main.ts` is a small deterministic engine, not a string literal:

1. **Eight original candidate lines**, each a different brutally honest observation about a boss — the translation dictionary, the bottleneck, the "just one more thing" count, the honesty rating, the nightly apology draft, the second brain, the rehearsed meeting excuse, the deleted memory.
2. **Scoring against the judge's criteria**: quoted phrases the boss actually says (+3 each), concrete numbers and times (+2 each), flat machine-observation verbs like *learned / counted / watched* (+3 each), concrete nouns from the boss's working life (+1 each), an ideal-length bonus for 90–200 characters, a punch bonus for a hard landing ending, and a penalty for generic insults (the first joke anyone would make).
3. **Deterministic pick**: the highest score wins, ties broken by earliest candidate. No randomness, no clock, no network — two runs produce byte-identical output.
4. **Gate check built in**: 1–280 characters, not only whitespace, exactly one sentence (a single terminal period).

The winner is the translation line: a machine that has been watching closely enough to build a phrasebook of its boss's euphemisms, stated flatly, with no setup needed — and a last word, *never*, that lands on the first read.

## License

MIT — see [LICENSE](LICENSE).
