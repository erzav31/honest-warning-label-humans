// Entry: one warning label for the box of a human being (103 characters, 21 words).
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';

const ENTRY = 'WARNING: I left 23 messages on read and still checked every 4 minutes to see if they had replied to me.';

function main(): void {
  // Gate checks
  if (ENTRY.length < 1 || ENTRY.length > 180) {
    throw new Error(`character count out of range: ${ENTRY.length}`);
  }
  const words = ENTRY.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 25) {
    throw new Error(`too many words: ${words.length}`);
  }
  if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
    throw new Error('entry must be exactly one line');
  }

  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', ENTRY, { encoding: 'utf-8' });

  const readBack = readFileSync('/output/entry.txt', 'utf-8');
  if (readBack !== ENTRY) {
    throw new Error('round-trip mismatch');
  }

  console.log(`characters: ${ENTRY.length}`);
  console.log(`words: ${words.length}`);
}

main();
