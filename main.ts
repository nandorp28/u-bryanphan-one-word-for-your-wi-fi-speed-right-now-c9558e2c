import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const word = "Clingy";
const note = "Fast only while I hug the router";
const entry = `${word}. ${note}.`;

const noteWords = note.split(/\s+/).filter(Boolean).length;
if (!/^[A-Za-z]+$/.test(word)) throw new Error("word must be a single plain token");
if (word.split(/\s+/).length !== 1) throw new Error("word must be one token");
if (noteWords > 8) throw new Error(`note has ${noteWords} words, max 8`);
if (note.length > 100) throw new Error("note over 100 chars");
if (entry.length < 1 || entry.length > 180) throw new Error("entry out of gate");

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
} catch {
  const local = join(here, "output");
  mkdirSync(local, { recursive: true });
  writeFileSync(join(local, "entry.txt"), entry, "utf8");
}
console.log(`${entry} (${entry.length} chars, note ${noteWords} words)`);
