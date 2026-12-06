import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('writes the exact one-line entry within the 280-character gate', () => {
  const dir = mkdtempSync(join(tmpdir(), 'entry-'));
  execFileSync('node', ['main.ts'], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
  const text = readFileSync(join(dir, 'entry.txt'), 'utf8');
  assert.equal(text, "Watch sunrise over Bromo's sea of sand, eat satay at midnight in Jakarta, hear gamelan in Yogyakarta — Indonesia feeds you before it asks your name.\n");
  assert.ok([...text.trim()].length <= 280);
  assert.equal(text.trim().includes('\n'), false);
});
