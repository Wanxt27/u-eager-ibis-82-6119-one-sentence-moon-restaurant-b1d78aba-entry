import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence Moon restaurant review: a critic's verdict on dining on the
// Moon, written as if the writer just ate there. 230 characters.
const SENTENCE =
  "The Moon has no atmosphere, the tasting menu is fourteen courses of gray dust, and the bill charges for the air you breathed \u2014 but the Earthrise from the window table is worth every penny, so book the window seat and skip dessert.";

const ENTRY = SENTENCE + "\n";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const TARGET = join(OUTPUT_DIR, "entry.txt");

// Create the output directory if needed, but never delete it: only the
// known output file is removed before writing.
mkdirSync(OUTPUT_DIR, { recursive: true });
rmSync(TARGET, { force: true });
writeFileSync(TARGET, ENTRY, "utf8");

// Verify the written bytes by reading them back.
const written = readFileSync(TARGET, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the review");
}
if (written.length < 1 || written.length > 240) {
  throw new Error(
    `entry length ${written.length} is outside the 1-240 character gate`,
  );
}
if (written.trim().length === 0) {
  throw new Error("entry is only whitespace and would fail the gate");
}
if (written !== written.trimEnd() + "\n") {
  throw new Error("entry must end with exactly one trailing newline");
}
if (!/^[^.!?]*\.$/.test(SENTENCE)) {
  throw new Error("entry must be exactly one sentence");
}

console.log(`wrote ${TARGET} (${written.length} characters)`);
