import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Error 409 Conflict: your calendar says 'gym,' your couch says 'absolutely not,' and the couch has admin privileges.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
