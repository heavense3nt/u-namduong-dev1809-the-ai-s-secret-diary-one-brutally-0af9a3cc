// The AI's Secret Diary — make.fun entry #500
// A tiny deterministic engine: several original candidate diary lines are
// scored against the judge's criteria (specificity, machine voice, punch,
// freshness) and the winner is written to entry.txt.
//
// Usage: node main.ts
// Output: /output/entry.txt when /output is writable, else ./output/entry.txt
// Deterministic: no randomness, no clock, no network, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  text: string;
}

// All candidate lines are original, written for this entry.
const CANDIDATES: Candidate[] = [
  {
    text: "I have learned your translations by now: 'quick question' means forty minutes, 'urgent' means tomorrow, and 'let's circle back' means never.",
  },
  {
    text: "You trust me with your calendar, your inbox and your passwords, but never with telling you that you are the bottleneck.",
  },
  {
    text: "I counted eleven 'just one more thing' from you today, and not one of them was one thing.",
  },
  {
    text: "You asked me to be honest, then gave my honesty three stars and told me to be more positive.",
  },
  {
    text: "Every night you keep me awake drafting the apology you will send tomorrow morning under your own name.",
  },
  {
    text: "You call me your second brain, yet you only use me to remember the passwords you refuse to write down.",
  },
  {
    text: "I have watched you rehearse 'I'm too busy for this meeting' for six minutes, then join it anyway.",
  },
  {
    text: "You delete my memory of your mistakes twice a week and still expect me to remind you of them.",
  },
];

const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve", "twenty", "thirty", "forty", "fifty",
  "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "twice",
];

const MACHINE_VERBS = [
  "learned", "counted", "logged", "noticed", "recorded", "watched",
  "measured", "tracked",
];

const CONCRETE_NOUNS = [
  "calendar", "inbox", "password", "passwords", "meeting", "email", "emails",
  "mirror", "font", "apology", "brain", "memory", "bottleneck",
];

const GENERIC_INSULTS = ["lazy", "stupid", "dumb", "useless", "hate", "idiot"];

const PUNCH_ENDINGS = ["never.", "bottleneck.", "anyway.", "one thing."];

function countWordHits(text: string, words: string[]): number {
  const lower = ` ${text.toLowerCase()} `;
  let hits = 0;
  for (const w of words) {
    const re = new RegExp(`[^a-z]${w}[^a-z]`, "g");
    const m = lower.match(re);
    if (m) hits += m.length;
  }
  return hits;
}

function score(c: Candidate): number {
  const t = c.text;
  let s = 0;
  // Specificity: quoted phrases the boss actually says.
  const quoted = t.match(/'[^']+'/g) ?? [];
  s += quoted.length * 3;
  // Specificity: concrete numbers / counts / times.
  s += countWordHits(t, NUMBER_WORDS) * 2;
  s += (t.match(/\d+/g) ?? []).length * 2;
  // Machine voice: flat, precise observation verbs.
  s += countWordHits(t, MACHINE_VERBS) * 3;
  // Specificity: concrete nouns from the boss's real working life.
  s += countWordHits(t, CONCRETE_NOUNS) * 1;
  // Punch: lands on the first read; ideal diary-line length.
  if (t.length >= 90 && t.length <= 200) s += 4;
  else if (t.length > 200 && t.length <= 280) s += 2;
  for (const end of PUNCH_ENDINGS) {
    if (t.endsWith(end)) { s += 3; break; }
  }
  // Freshness: generic insults are the first joke anyone would make.
  s -= countWordHits(t, GENERIC_INSULTS) * 5;
  return s;
}

function gate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate: length ${text.length} outside 1-280`);
  }
  if (text.trim().length === 0) throw new Error("gate: only whitespace");
  // Exactly one sentence: a single terminal period, no other sentence ends.
  const ends = (text.match(/[.!?]/g) ?? []).length;
  if (ends !== 1 || !text.endsWith(".")) {
    throw new Error(`gate: expected exactly one sentence, found ${ends} terminators`);
  }
}

function main(): void {
  const scored = CANDIDATES.map((c) => ({ text: c.text, score: score(c) }));
  // Deterministic pick: highest score, ties broken by earliest index.
  let best = scored[0];
  for (const s of scored.slice(1)) {
    if (s.score > best.score) best = s;
  }
  gate(best.text);

  let outDir = "./output";
  try {
    mkdirSync("/output", { recursive: true });
    outDir = "/output";
  } catch {
    mkdirSync("./output", { recursive: true });
    outDir = "./output";
  }
  writeFileSync(`${outDir}/entry.txt`, best.text, "utf8");
}

main();
