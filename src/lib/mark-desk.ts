import type { PracticeQuestion, Review } from "@/lib/practice-types";

export function squash(value: string): string {
  return value.toLowerCase().replace(/\s+/g, "");
}

export function deskMark(question: PracticeQuestion, answer: string): Review {
  const raw = answer.trim();
  if (!raw) {
    return {
      source: "desk",
      score: 0,
      verdict: "off",
      summary: "Nothing to mark yet.",
      good: [],
      mistakes: [
        {
          line: "Empty answer",
          why: "The editor has no query or program in it.",
          fix: "Write the answer the question asks for, then check it.",
        },
      ],
      model: question.model,
    };
  }

  const flat = squash(raw);
  const hit = question.checks.filter((check) => flat.includes(squash(check)));
  const miss = question.checks.filter((check) => !flat.includes(squash(check)));
  const tripped = (question.traps ?? []).filter((trap) => flat.includes(squash(trap)));

  let score = Math.round((hit.length / Math.max(question.checks.length, 1)) * 10);
  score -= tripped.length * 3;
  if (raw.length < 15) score = Math.min(score, 3);
  score = Math.max(0, Math.min(10, score));

  const verdict = score >= 8 ? "nailed" : score >= 5 ? "close" : "off";
  const mistakes = [
    ...tripped.map((trap) => ({
      line: trap,
      why: `“${trap}” is the wrong tool for this question, or it is unsafe here.`,
      fix: "Take it out and use the operation the question actually asks for.",
    })),
    ...miss.map((check) => ({
      line: check,
      why: `A working answer for this task includes ${check}.`,
      fix: `Add ${check}. Spacing and quote style do not matter.`,
    })),
  ].slice(0, 6);

  const good = hit.slice(0, 4).map((check) => `Has ${check}.`);
  const summary =
    verdict === "nailed"
      ? "The expected pieces are here. Still read the model — a keyword check cannot see every logic slip."
      : verdict === "close"
        ? "Part of it is right. Close the gaps below and check again."
        : "This does not match the task yet. Treat the list below as a checklist.";

  return {
    source: "desk",
    score,
    verdict,
    summary,
    good,
    mistakes,
    model: question.model,
  };
}
