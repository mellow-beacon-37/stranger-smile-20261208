// One sentence that makes a stranger smile
// Competition: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// Deterministic: prints exactly one sentence to stdout and writes the same
// single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// No network, no randomness, no clock reads — output is byte-identical
// on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere, a stranger just smiled at you — well, not literally, but this sentence did, and for the half-second it took to read it, someone out there was quietly rooting for you.";

if (SENTENCE.includes("\n") || SENTENCE.trim() !== SENTENCE) {
  throw new Error("entry must be exactly one non-empty sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
process.stdout.write(SENTENCE + "\n");
