import * as fs from "node:fs";
import * as path from "node:path";

// Fortune in One Breath — one fortune sentence, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
const FORTUNE =
  "Fortune favors the one who logs off long enough to hear their own thoughts.";

// Validation guard: the rules demand exactly one fortune sentence,
// 1-80 characters, not whitespace-only, with no trailing newline.
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${FORTUNE.length}`);
}
if (!/^[\x20-\x7E]+$/.test(FORTUNE)) {
  throw new Error("fortune must be pure printable ASCII (bytes == chars)");
}
if (FORTUNE.trim().length === 0) {
  throw new Error("fortune must not be whitespace-only");
}
const sentenceEnds = (FORTUNE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !/[.!?]$/.test(FORTUNE)) {
  throw new Error("fortune must be exactly one sentence ending in . ! or ?");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORTUNE, "utf8");
