import type { PracticeQuestion, TopicId } from "@/lib/practice-types";
import { FILE_BANK } from "@/lib/bank/files";
import { PYCON_BANK } from "@/lib/bank/pycon";
import { SQL_BANK } from "@/lib/bank/sql";
import { STACK_BANK } from "@/lib/bank/stack";

export const BANK: PracticeQuestion[] = [...SQL_BANK, ...STACK_BANK, ...FILE_BANK, ...PYCON_BANK];

export function questionsFor(topic: TopicId): PracticeQuestion[] {
  return BANK.filter((question) => question.topic === topic);
}

export function firstQuestion(topic: TopicId): PracticeQuestion {
  return questionsFor(topic)[0] ?? BANK[0];
}
