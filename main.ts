// Indonesia in One Line — entry point
//
// The whole submission is a single sentence. This module holds that
// sentence as a constant, sanity-checks it against the bounty rules
// (non-empty, at most 280 characters, no line breaks), and then
// persists it to the expected output location while echoing it to
// stdout for the runner logs.

import { mkdirSync, writeFileSync } from "node:fs";

// The judged line. Kept on one physical line so it can never
// accidentally gain a newline when the file is edited.
export const LINE: string = "Indonesia is 17,000 islands arguing over the best satay, united only by sambal, Bromo sunrises, and the referee's whistle at a village football final.";

// Limits taken straight from the competition brief.
const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

// Count Unicode code points rather than UTF-16 code units, so an
// astral character would still count as a single character.
function measure(text: string): number {
  return [...text].length;
}

// Returns a human readable problem, or null when the line is valid.
function findProblem(text: string): string | null {
  const size = measure(text);
  if (size < MIN_CHARS) {
    return "entry is empty; at least one character is required";
  }
  if (size > MAX_CHARS) {
    return `entry is ${size} characters; the limit is ${MAX_CHARS}`;
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must stay on a single line; newline found";
  }
  return null;
}

// Validate first — a bad line should fail loudly instead of being
// written to the output file where a judge might still pick it up.
const problem = findProblem(LINE);
if (problem !== null) {
  console.error(`Invalid entry: ${problem}`);
  process.exit(1);
}

// Make sure the destination folder exists, then store the line
// exactly as defined above, with no trailing decoration added.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Echo the same text so the run log shows what was submitted.
console.log(LINE);
