// scorer.ts — weights the five judge criteria in the order the published
// brief weighs them (verdict first, recognition last), then ranks.
import type { Candidate } from "./lexicon.ts";

export const WEIGHTS = {
  verdict: 0.3,
  punch: 0.25,
  surprise: 0.2,
  craft: 0.15,
  recognition: 0.1,
} as const;

export function score(c: Candidate): number {
  return (
    c.verdict * WEIGHTS.verdict +
    c.punch * WEIGHTS.punch +
    c.surprise * WEIGHTS.surprise +
    c.craft * WEIGHTS.craft +
    c.recognition * WEIGHTS.recognition
  );
}

/** Gate: exactly one word, 1-111 chars, letters only, no punctuation tricks. */
export function gateOk(word: string): boolean {
  return word.length >= 1 && word.length <= 111 && /^[A-Za-z]+$/.test(word);
}

/** Highest score wins; ties break to the shorter word, then alphabetical. */
export function pickBest(candidates: Candidate[]): { word: string; total: number } {
  const ranked = candidates
    .filter((c) => gateOk(c.word))
    .map((c) => ({ word: c.word, total: score(c) }))
    .sort(
      (a, b) =>
        b.total - a.total ||
        a.word.length - b.word.length ||
        a.word.localeCompare(b.word),
    );
  if (ranked.length === 0) throw new Error("no candidate passes the gate");
  return ranked[0];
}
