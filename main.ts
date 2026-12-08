// Entry for the make.fun most-entrants bounty "Bring the most people to the
// bounties you make on make.fun" (Node 22, standard library only).
//
// The entry itself is the bounties: this program only hands BOUNTY.json over
// to the grader, byte for byte, so the house can read which bounties it
// should count. BOUNTY.json names every bounty of mine I want counted; the
// house looks each one up in make.fun's own database and counts its distinct
// entrants, each person once across all of them. Nothing this program writes
// about the bounties is scored.
//
// Right now BOUNTY.json still holds the placeholder address: the bounties it
// would name can only be launched once their prizes are funded in USDC, so
// there is nothing real to name yet. Replace the placeholder with the
// bounties' addresses once they are listed and public, then submit again.
//
// Run the way the grader does (outside its container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'BOUNTY.json');
const target = join(OUTPUT_DIR, 'BOUNTY.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

let bountyFile: Buffer;
try {
  bountyFile = readFileSync(source);
} catch (err) {
  console.error(`BOUNTY.json could not be read from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail loudly on a malformed list rather than handing the grader a broken
// file: the copy itself stays byte for byte, this only checks it parses.
try {
  JSON.parse(bountyFile.toString('utf8'));
} catch (err) {
  console.error(`BOUNTY.json in ${source} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

try {
  writeFileSync(target, bountyFile);
} catch (err) {
  console.error(`BOUNTY.json could not be written to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
