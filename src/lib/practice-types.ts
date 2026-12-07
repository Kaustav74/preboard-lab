export type TopicId = "sql" | "stack" | "files" | "pycon";

export type Level = "warm-up" | "board";

export type PracticeQuestion = {
  id: string;
  topic: TopicId;
  level: Level;
  title: string;
  hint: string;
  prompt: string;
  setup?: string;
  starter: string;
  checks: string[];
  traps?: string[];
  model: string;
};

export type Mistake = {
  line: string;
  why: string;
  fix: string;
};

export type Review = {
  source: "grok" | "desk";
  score: number;
  verdict: "nailed" | "close" | "off";
  summary: string;
  good: string[];
  mistakes: Mistake[];
  model: string;
};

export type Attempt = {
  id: string;
  at: number;
  question: PracticeQuestion;
  answer: string;
  review: Review;
};

export const TOPICS: { id: TopicId; label: string; blurb: string }[] = [
  { id: "sql", label: "SQL", blurb: "25 queries, different tables" },
  { id: "stack", label: "Stack", blurb: "25 list programs" },
  { id: "files", label: "Files", blurb: "25 text, pickle, CSV" },
  { id: "pycon", label: "Python–MySQL", blurb: "25 connect and CRUD" },
];
