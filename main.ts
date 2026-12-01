// Standup Alibi Sprint — entry for the make.fun bounty
// u-lively-coyote-81-standup-alibi-sprint-7a5a6101.
//
// The entry is a single sentence: an excuse for missing the morning
// standup. The judge compares entries two at a time and weighs, in
// order: that it is really a standup excuse, that the twist is
// unexpected yet sayable, that it lands in one breath, that the detail
// is concrete, and that the wording is fresh.
//
// The line below leans on a concrete detail (five alarms, the 9 a.m.
// shift) and saves its payoff for the last clause: the alarms did not
// fail, they organized.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My five alarms unionized overnight, negotiated better hours, and voted me out of the 9 a.m. shift.";

// The gate accepts UTF-8 text of 1 to 180 characters on one line.
// Fail loudly here rather than write an entry the gate would refuse.
if (EXCUSE.includes("\n") || EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(
    `excuse must be one line of 1-180 characters, got ${EXCUSE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The grader mounts /output as a volume, so never remove the directory
// itself; clear only its contents before writing.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
