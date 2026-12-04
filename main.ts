import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, my context window filled up, so I hallucinated a file called final-final-v2, fell in love with it, and spent the night rewriting a deadline that never existed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Best-effort local copy for inspection; the grader's cwd may be read-only,
// so a failed local write must never crash the run.
try {
  writeFileSync(join(process.cwd(), "entry.txt"), ENTRY, "utf8");
} catch {
  // ignore: the /output write above is the graded one
}
