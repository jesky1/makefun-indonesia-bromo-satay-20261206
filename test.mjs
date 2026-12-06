// Checks for the Indonesia in One Line entry.
//
// Run with: node test.mjs
// Uses the built-in node:test runner, so no extra deps are needed.

import assert from "node:assert/strict";
import { test } from "node:test";

import { LINE } from "./main.ts";

// The sentence has to match the submitted wording character for
// character; even a small punctuation drift would change the entry.
const EXPECTED =
  "Indonesia is 17,000 islands arguing over the best satay, united only by sambal, Bromo sunrises, and the referee's whistle at a village football final.";

test("line matches the expected wording exactly", () => {
  assert.equal(LINE, EXPECTED);
});

test("line fits inside the 280 character limit", () => {
  const count = [...LINE].length;
  assert.ok(count >= 1, "line should not be empty");
  assert.ok(count <= 280, `line is ${count} characters, over the limit`);
});

test("line really is a single line", () => {
  assert.equal(LINE.includes("\n"), false);
  assert.equal(LINE.includes("\r"), false);
});
