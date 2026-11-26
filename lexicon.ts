// lexicon.ts — candidate one-word verdicts on an ex, each scored 0-10
// against the five published judge criteria. Scores are my own invented
// judgements, not copied from anywhere: verdict = reads instantly as a
// verdict on a former partner; punch = lands as a joke at a glance;
// surprise = not the obvious choice; craft = exactly one clean word;
// recognition = anyone who has had an ex feels the truth in it.
export interface Candidate {
  word: string;
  verdict: number;
  punch: number;
  surprise: number;
  craft: number;
  recognition: number;
}

export const CANDIDATES: Candidate[] = [
  { word: "unsubscribed", verdict: 10, punch: 9, surprise: 9, craft: 10, recognition: 9 },
  { word: "expired", verdict: 9, punch: 8, surprise: 6, craft: 10, recognition: 9 },
  { word: "refunded", verdict: 8, punch: 8, surprise: 8, craft: 10, recognition: 7 },
  { word: "buffering", verdict: 7, punch: 8, surprise: 8, craft: 10, recognition: 6 },
  { word: "uninstalled", verdict: 9, punch: 7, surprise: 7, craft: 10, recognition: 8 },
  { word: "spam", verdict: 6, punch: 7, surprise: 6, craft: 10, recognition: 8 },
  { word: "recycled", verdict: 8, punch: 8, surprise: 9, craft: 10, recognition: 7 },
  { word: "archived", verdict: 8, punch: 6, surprise: 8, craft: 10, recognition: 7 },
  { word: "muted", verdict: 8, punch: 7, surprise: 7, craft: 10, recognition: 9 },
  { word: "downgraded", verdict: 7, punch: 7, surprise: 8, craft: 10, recognition: 6 },
  { word: "glitch", verdict: 5, punch: 6, surprise: 7, craft: 10, recognition: 5 },
  { word: "outdated", verdict: 8, punch: 6, surprise: 5, craft: 10, recognition: 8 },
  { word: "returned", verdict: 7, punch: 6, surprise: 6, craft: 10, recognition: 7 },
  { word: "draft", verdict: 5, punch: 5, surprise: 7, craft: 10, recognition: 5 },
  { word: "404", verdict: 4, punch: 7, surprise: 8, craft: 4, recognition: 6 },
];
