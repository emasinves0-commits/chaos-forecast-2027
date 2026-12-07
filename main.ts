// The 2027 Chaos Forecast Open — make.fun entry (rescue-2 build).
// Emits one forecast line (<=140 chars) into $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the env var is unset.
//
// Craft note: the field's winning mechanism is a price that moves DURING
// the act (eggs +9% since you walked in; bus fare 41->58 mid-ride). This
// entry keeps that mechanism but moves it into a fresh arena the flooded
// grocery queue never touches — a dentist's chair, where the filling is
// repriced between sitting down and rinsing, and the shrug ("Open wider —
// the rate moved") names the crisis in five words.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// dentist6 line: mid-drill jump + mouth-full helplessness (beat dentist3 2-0).
const forecastLine =
  "In 2027 my filling jumps $40 to $115 mid-drill; mouth full, I can't protest, and the dentist shrugs: 'Open wider — the rate moved.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = `${outputDir}/entry.txt`;
writeFileSync(entryPath, forecastLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
