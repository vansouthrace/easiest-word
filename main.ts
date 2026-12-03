// The Easiest Bounty in the World
// Writes exactly one word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "petrichor";

if (!/^[A-Za-z]+$/.test(entry)) {
  throw new Error("Entry must be exactly one word (letters only).");
}
if (entry.includes(" ")) {
  throw new Error("Entry must be exactly one word, no spaces.");
}
// One word, one entry: reject anything that is not a single token.
if (entry.trim().split(/\s+/).length !== 1) {
  throw new Error("Entry must be exactly one word.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
