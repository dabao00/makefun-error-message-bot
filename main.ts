import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Error 409 Conflict: your calendar says 'gym,' your couch says 'absolutely not,' and the couch has admin privileges.";

// Gate: a single sentence of at most 25 words, no stray whitespace.
const wordCount = line.split(/\s+/).filter(Boolean).length;
if (
  line.length === 0 ||
  wordCount > 25 ||
  line !== line.trim() ||
  /[\n\r\t]/.test(line)
) {
  console.error("entry failed the one-sentence gate");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
