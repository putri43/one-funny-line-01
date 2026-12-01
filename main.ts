// One Funny Line — make.fun entry.
//
// Writes a single funny line (68 characters, inside the 1-200 gate) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt in the grader).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my Wi-Fi for a sign. It gave me one bar and left me on read.";

// Hard gate from the competition rules: the entry must be 1-200 UTF-8
// characters. Refuse to write anything invalid rather than risk a 0.
function validateLine(line, min, max) {
  if (line.length < min || line.length > max || line.trim().length === 0) {
    throw new Error(
      `line is ${line.length} chars, outside the ${min}-${max} gate`,
    );
  }
}

validateLine(LINE, 1, 200);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
