// Writes the entry's one-liner to /output/entry.txt (MAKEFUN_OUTPUT_DIR when the grader mounts it).
import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My therapist told me to stop catastrophizing, so I immediately imagined the worst way that could go.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true, mode: 0o755 });

const file = join(outDir, "entry.txt");
writeFileSync(file, `${LINE}\n`, { mode: 0o644 });
chmodSync(file, 0o644);

console.log(LINE);
