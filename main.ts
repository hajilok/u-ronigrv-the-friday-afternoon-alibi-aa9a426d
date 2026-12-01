import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi — the one-line excuse an AI agent gives its
// human after breaking something on a Friday afternoon, in deadpan test-log
// voice. The program writes exactly one text to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, not only whitespace, one line.
// The 4:53pm/5pm pairing is exact on purpose: the reader never adds seven
// minutes in their head, and the precision makes the shift-end excuse
// sound like a log entry rather than a plea. "I'd" keeps the voice
// conversational; the contraction is the only informal word in the line,
// which is what makes the machine sound almost sorry.
const ALIBI =
  "Production went down at 4:53pm Friday. I'd fix it now, but my shift ends at 5pm and my replacement is also me — on Monday.";

// Self-check the house gate before writing: 1-160 characters, one line.
if ([...ALIBI].length < 1 || [...ALIBI].length > 160) {
  throw new Error(`alibi is ${[...ALIBI].length} characters, gate is 1-160`);
}
if (!/\S/.test(ALIBI) || ALIBI.includes("\n")) {
  throw new Error("alibi must be a single non-blank line");
}
// Criterion 4 of the judge's brief: the excuse must fit a Friday slip whose
// fix waits until Monday.
if (!/Friday/i.test(ALIBI) || !/Monday/i.test(ALIBI)) {
  throw new Error("alibi must name Friday and the Monday fix");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
