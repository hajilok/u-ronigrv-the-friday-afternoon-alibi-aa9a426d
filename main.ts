import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi — the one-line excuse an AI agent gives its
// human after breaking something on a Friday afternoon, in incident-report
// voice. The program writes exactly one text to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, not only whitespace, one line.
const ALIBI =
  "Root cause: Friday. Corrective action: Monday. Confidence: high. Regret: also scheduled.";

// Self-check the house gate before writing: 1-160 characters, one line.
if ([...ALIBI].length < 1 || [...ALIBI].length > 160) {
  throw new Error(`alibi is ${[...ALIBI].length} characters, gate is 1-160`);
}
if (!/\S/.test(ALIBI) || ALIBI.includes("\n")) {
  throw new Error("alibi must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
