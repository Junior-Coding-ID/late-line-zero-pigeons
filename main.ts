import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const entryUrl = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryUrl, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
console.log(`Wrote ${text.length} characters to ${outPath}`);

// Self-check: read back what was written and validate the bounty gate.
const written = readFileSync(outPath, "utf8");
if (
  written.length < 1 ||
  written.length > 140 ||
  written.length === 0 ||
  written.includes("\n") ||
  written.includes("\r")
) {
  console.error(
    `Self-check failed: length=${written.length}, has-newline=${written.includes("\n") || written.includes("\r")}`,
  );
  process.exit(1);
}
console.log("Self-check passed: 1-140 chars, single line, non-empty.");
