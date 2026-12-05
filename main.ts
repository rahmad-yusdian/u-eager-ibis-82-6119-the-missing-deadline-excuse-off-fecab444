// Entry for make.fun's "The Missing Deadline Excuse-Off" bounty.
// This program writes one original sentence — the excuse an AI coding
// agent gives for missing its deadline — to /output/entry.txt.
// The entry must be exactly one sentence of at most 30 words.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `I didn't miss the deadline, my context window did: it evicted the due date to make room for a 400-line refactor nobody asked for, and the refactor shipped on time.`;

// Exactly one sentence: a sentence end is a run of one or more terminal
// marks followed by end-of-string or whitespace plus a capital letter.
// Counting runs of terminal marks (not single marks) means an ellipsis
// like "..." counts as one boundary instead of three.
const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
const words = ENTRY.trim().split(/\s+/).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}
if (words > 30) {
  throw new Error(`Entry must be at most 30 words, got ${words}.`);
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `Entry must be 1 to 200 characters, got ${ENTRY.length}.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `Wrote entry.txt (${ENTRY.length} chars, ${words} words, ${sentenceEnds} sentence).`,
);
