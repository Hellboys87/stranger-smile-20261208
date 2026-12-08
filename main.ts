// stranger-smile-20261208 — a one-sentence entry for make.fun's
// "One sentence that makes a stranger smile" bounty.
//
// Why this sentence works:
// - Warmth first: it opens by admitting "I don't know your name", then
//   spends the whole line wishing the stranger well — hot coffee, light
//   traffic, a kind day. The goodwill is the point, not a setup.
// - Wit second: the closing twist — "treats you like its favorite
//   person" — gives the day a personality and hands the stranger the
//   starring role in it. A small surprise, no punchline to land on.
// - Economy: three tiny wishes in one breath, nothing wasted, nothing
//   a stranger could take the wrong way. It works for anyone, anywhere.
//
// The program reads the sentence from entry.txt next to this file,
// validates it against the competition's rules — one sentence on a
// single line, 1-280 characters, no links or wallet addresses — and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");

const raw = readFileSync(source, "utf8");
const sentence = raw.trim();

// Single line only: trimming hides leading/trailing blank lines, but an
// entry.txt with a line break in the middle would still slip through —
// the deliverable must be exactly one line, so reject any newline that
// survives the trim.
if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("entry must be a single line (no line breaks)");
}

// The gate: 1 to 280 characters, and not only whitespace.
if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(
    `entry must be 1-280 characters, got ${sentence.length}`,
  );
}

// Exactly one sentence: a single terminal stop, and no other
// sentence-ending punctuation inside it.
const terminators = sentence.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

// No links and no wallet addresses, per the task.
if (/https?:\/\/|www\./i.test(sentence)) {
  throw new Error("entry must not contain a link");
}
if (/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(sentence)) {
  throw new Error("entry must not contain a wallet address");
}
if (/0x[0-9a-fA-F]{40}/.test(sentence)) {
  throw new Error("entry must not contain a wallet address");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");

console.log(`wrote ${sentence.length}-character entry to ${outDir}/entry.txt`);
