// Late Again: Funniest One-Line Excuse (make.fun): one line, the
// funniest excuse for being late to work, at most 159 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My train was held up by a goose with seniority: it stood on the platform edge like it owned the timetable, and frankly, after that stare, it did.";

// Write the line verbatim so every run is byte-identical; the goose
// has since been promoted and now delays two lines.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
