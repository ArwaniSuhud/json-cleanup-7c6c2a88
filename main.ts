import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const entry = `// Keep the first record for each id, then sort by numeric id.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids directly: subtraction can lose precision at safe limits.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);
process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
