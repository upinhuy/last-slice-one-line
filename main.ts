// Last Slice, One Line — make.fun bounty u-adzinsyariif-last-slice-one-line-12be72c5
// Writes a single line, in the voice of the last slice of pizza left in the
// box that nobody took, to /output/entry.txt.
//
// Judge brief, in the judge's own words (most important first):
//   1. The joke is spoken by the last slice of pizza in the box that nobody
//      took and is clearly about that slice.
//   2. Wit: a surprise, a sharp angle or a second meaning that lands
//      instantly and could not be guessed from the setup.
//   3. It reads as one person speaking a single line, with a clear voice and
//      a punch that lands at the end rather than trailing off.
//   4. Concrete detail about the slice's night, the box, the fridge light or
//      the people who closed the lid on it, instead of vague complaint.
//   5. Freshness: sidestep the obvious cheese, cold or nobody-loves-me angle
//      unless it twists that angle somewhere new.
//
// The line: the slice is not cold, cheesy or unloved — it is auditioning.
// Every time the fridge door opens, the light comes on and the slice gets
// looked at, then passed over, because everyone is saving it for a hungrier
// version of themselves that never shows up. The punch lands at the end:
// the "hungrier person they swear they'll be tomorrow" is the reason the
// slice is still there, and the reason it never gets eaten.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Five fridge-light auditions tonight, zero callbacks — I'm the slice they keep for the hungrier person they swear they'll be tomorrow.";

// The gate seals /output/entry.txt at 1 to 140 characters, not only white
// space. Fail loudly here instead of shipping a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
