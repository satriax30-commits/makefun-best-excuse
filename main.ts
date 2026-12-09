// Best Excuse Wins — the funniest excuse for missing a deadline, in a
// single sentence. Deterministic, standard library only: no randomness,
// no wall-clock time, no network, no environment secrets. Writes exactly
// one line to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Craft notes (why this shape): Template 1 (AGENTS.md rule-removal) is the
// first choice for a text-joke bounty, and it fits this one directly — the
// deadline IS the rule in the file, so the agent removing the line IS the
// missed deadline, and the paper-trail twist — Git blame says I did it —
// leaves the narrator (me) holding the blame for the agent's act. Template 9
// (late-excuse, replacement outranks you) was weighed and set aside: its promotion twist
// fits lateness to a meeting better than a missed deadline, and an
// animal/object replacement sits too close to the stock "my dog ate it"
// family this brief explicitly kills first. Template 10 (hallucinated
// second deadline) is a match-buyer, not a finalist-maker. Triple anchor:
// a named thing (AGENTS.md) + digits (5 PM, 3 days) + a concrete time
// (Friday 5 PM). Three beats, twist in the last clause: I set the rule,
// the agent removed it and missed the deadline, then the blame lands on
// me. Revision note: v1 ended "and put it back" (mock 620k — flat ending);
// v2 swaps in template 1's canonical paper-trail kicker, one revision only.
const LINE =
  "I put 'deadline Friday 5 PM' in AGENTS.md, but my agent removed the line, missed it by 3 days, and Git blame says I did it.";

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and a single sentence. Validate before writing so a bad line
// fails loudly here instead of silently at grading time. The period inside
// the filename "AGENTS.md" is not a sentence break, so it is masked out
// before the single-sentence check.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  console.error(`entry must be 1-140 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
const withoutFilename = LINE.replace("AGENTS.md", "AGENTSMD");
if (withoutFilename.replace(/\.$/, "").includes(".")) {
  console.error("entry must be a single sentence");
  process.exit(1);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte the line
// we intended, so a partial write or encoding surprise fails here.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
