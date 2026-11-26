// main.ts — Describe Your Ex in One Word.
// Picks the funniest one-word verdict on an ex from a scored lexicon and
// writes exactly that word (nothing else) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { CANDIDATES } from "./lexicon.ts";
import { gateOk, pickBest, score } from "./scorer.ts";

const OUT_PATH = "/output/entry.txt";

// Show the runner-up too, so the pick is auditable, not magic.
const ranked = [...CANDIDATES]
  .filter((c) => gateOk(c.word))
  .sort((a, b) => score(b) - score(a));
const best = pickBest(CANDIDATES);
if (!gateOk(best.word)) {
  throw new Error(`picked word fails the gate: ${JSON.stringify(best.word)}`);
}
console.log(`runner-up: ${ranked[1].word} (score ${score(ranked[1]).toFixed(2)})`);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, best.word, "utf8");
console.log(`entry: ${best.word} (score ${best.total.toFixed(2)}) -> ${OUT_PATH}`);
