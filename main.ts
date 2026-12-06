// The 2027 Chaos Forecast Open — make.fun entry.
// Writes exactly one forecast line (at most 140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
//
// The forecast takes the field's strongest mechanism — the price moves
// DURING the act — and moves it out of the flooded grocery queue into a
// dentist's chair: the filling is repriced while the drill is still in
// your mouth, and the dentist's shrug ("Open wider — the rate moved")
// says the whole crisis in five words. One precise figure pair
// ($40 -> $115), one photographable scene, one quotable line.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027 the filling is $40 when you sit down and $115 when the drill stops; the dentist shrugs: 'Open wider — the rate moved.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
