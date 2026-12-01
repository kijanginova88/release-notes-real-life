import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const line: string = readFileSync(join(here, "entry.txt"), "utf8").replace(/\r?\n$/, "");

if ([...line].length === 0 || [...line].length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${[...line].length}`);
}

const outDir: string = "/output";
const outPath: string = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");

// Verify the round-trip: what we wrote must be exactly the line.
const written: string = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("round-trip verification failed: /output/entry.txt differs from entry.txt");
}

// The gate only accepts 1-160 characters, so verify the output itself too.
if ([...written].length === 0 || [...written].length > 160) {
  throw new Error(`output must be 1-160 characters, got ${[...written].length}`);
}

console.log(`Wrote ${[...line].length} characters to ${outPath}: ${line}`);
