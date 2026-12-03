// Late Line (Big Laugh) — make.fun entrypoint.
// Reads the locked one-line entry stored next to this file, checks it,
// then writes it to the grader output directory and re-reads the result
// to prove the bytes on disk match the source exactly.
//
// Plain JavaScript on purpose: no TypeScript-only syntax anywhere, so
// the file runs under a plain JavaScript parser too. Entry lookup uses
// the file folder, never the working folder, so a run from any folder
// still finds the entry next to this file.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const sourceUrl = new URL("./entry.txt", import.meta.url);
const raw = readFileSync(sourceUrl, "utf8");
const line = raw.trimEnd();

if (line.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}

if (line.includes("\r")) {
  throw new Error("Entry must not contain a carriage return.");
}

if (line.length !== 103) {
  throw new Error("Entry must be 103 characters, got " + line.length + ".");
}

if (raw.length !== line.length) {
  throw new Error("Entry file must end without a trailing newline.");
}

let pure = true;
let i = 0;
while (i !== line.length) {
  if (line.charCodeAt(i) > 127) {
    pure = false;
  }
  i = i + 1;
}
if (pure !== true) {
  throw new Error("Entry must be pure ASCII.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
// Fallback goes to ./output under the working folder when the variable is missing.
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, line, "utf8");
const back = readFileSync(outPath, "utf8");
if (back.length !== 103) {
  throw new Error("Written output must be 103 characters, got " + back.length + ".");
}
if (back !== line) {
  throw new Error("Written output does not match the source line.");
}
console.log("Wrote entry.txt (" + line.length + " characters) to " + outPath);
