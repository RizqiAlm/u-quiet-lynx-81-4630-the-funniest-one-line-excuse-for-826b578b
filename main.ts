// Wrong Mammal — a one-line birthday excuse for make.fun.
//
// The bounty asks for the funniest one-line excuse for forgetting a
// birthday: exactly one line, at most 200 characters, written to
// /output/entry.txt. The sealed gate checks the character count and
// that the text is a single line of UTF-8.
//
// Most entries will plead busyness or claim the date "snuck up".
// This one confesses something worse and more specific: the speaker
// is not bad at birthdays at all. They remembered the dog's birthday
// in March, saved it in the calendar, decorated it with a paw emoji.
// The machinery of remembering worked perfectly — it was simply
// pointed at the wrong member of the household. That is the twist
// the last three words deliver: the love was real, the address was
// wrong, and no amount of "in my defense" can rescue it.
//
// Run with `node main.ts`. Output goes to /output, or to
// $MAKEFUN_OUTPUT_DIR when that variable is set for local checks.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TITLE = 'Wrong Mammal';
const SLUG = 'u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b';
const LIMIT = 200;

const LINE =
  "In my defense, I remembered your dog's birthday in March — it's in " +
  'my calendar with a paw emoji — so I did celebrate a birthday this ' +
  'year, just for the wrong mammal.';

type Check = { ok: boolean; complaint: string };

function checksFor(line: string): Check[] {
  const length = [...line].length;
  const stops = [...line].filter((ch) => ch === '.').length;
  return [
    {
      ok: length >= 1 && length <= LIMIT,
      complaint: `line is ${length} characters, gate allows 1 to ${LIMIT}`,
    },
    {
      ok: !line.includes('\n') && !line.includes('\r'),
      complaint: 'line must stay on one line',
    },
    {
      ok: line.trim().length > 0,
      complaint: 'line is only white space',
    },
    {
      // One sentence, one full stop, saved for the very end so the
      // punchline lands without an earlier sentence stealing breath.
      ok: stops === 1 && line.endsWith('.'),
      complaint: 'line must be exactly one sentence',
    },
    {
      ok: line === line.trim(),
      complaint: 'line has leading or trailing white space',
    },
    {
      // A doubled space would waste two of the 200 characters on
      // nothing and make the line look typed in a panic. It was
      // typed in a panic, but the gate does not need to know that.
      ok: !line.includes('  '),
      complaint: 'line contains a double space',
    },
  ];
}

function main(): void {
  for (const check of checksFor(LINE)) {
    if (!check.ok) {
      throw new Error(`${TITLE} (${SLUG}): ${check.complaint}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
