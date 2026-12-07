// The 2027 Chaos Forecast Open — make.fun entry (finisher build, 7 Des 2026).
// Emits one forecast line (<=140 chars) into $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the env var is unset.
//
// Craft note: the field's strongest line (L3, pawnshop "214 wedding rings")
// wins as a document — a countable inventory of distress collateral plus a
// clerk's shrug that implies scale without stating it. Mid-act repricing
// lines (dentist/barber) lost to it as gag/absurdism. This entry attacks
// that mechanism in a fresh arena: a repossession lot, where the distress
// inventory is 312 cars with child seats still buckled in, and the shrug
// names the credit mechanism outright — the bank's claim stops at the car.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// repo4 line: beat L3 2-0, L1 2-0, flat control 2-0 in GLM duels.
const forecastLine =
  "March 2027: the repo lot holds 312 cars, child seats still buckled in; the driver says, 'The bank takes the car. Nobody takes the seat.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = `${outputDir}/entry.txt`;
writeFileSync(entryPath, forecastLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
