import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells ice to a penguin: a limited-edition iceberg,
// hand-chipped by a walrus with a chisel and a dream.
const line =
  "Sir, this isn\u2019t ice \u2014 it\u2019s a limited-edition iceberg, hand-chipped by a walrus with a chisel and a dream, and your neighbour\u2019s already melting with envy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check gate: the bounty requires /output/entry.txt to be UTF-8 text
// of 1-199 characters, not only whitespace, on a single line. Refuse to
// write anything that would fail the gate.
const chars = [...line];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`gate: line is ${chars.length} chars, must be 1-199`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate: line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("gate: line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote entry.txt: ${chars.length} chars, single line`);
