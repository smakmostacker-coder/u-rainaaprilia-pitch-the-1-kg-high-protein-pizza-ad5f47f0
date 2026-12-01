// Pitch the 1 kg High-Protein Pizza
// Entry for make.fun competition u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
//
// Writes a single one-line pitch for a 1 kg high-protein pizza to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Fully deterministic: no network, no randomness, no clock, no input
// beyond the output directory. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: one sentence, 171 characters, a single line, ends with a period.
// It keeps the 1 kg high-protein pizza as its subject throughout and argues
// in plain words why a cook should bake it tonight.
const ENTRY =
  "A whole kilo of high-protein pizza means dinner that eats like a cheat meal and works like a meal plan, so fire up the oven tonight and let your gains rise with the dough.";

// Validate the competition's gates before writing anything.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a period");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace or padded");
}
if (ENTRY.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (ENTRY.includes("\t")) {
  throw new Error("entry must not contain tab characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
