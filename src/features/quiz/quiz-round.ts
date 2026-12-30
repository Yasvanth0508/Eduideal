import type { OptionLabel } from "@/features/practice-arena/board-types";

export interface QuizQuestion {
  id: string;
  /** Questions that test the same idea share a concept. One round never repeats a concept. */
  concept: string;
  year: number;
  question: string[];
  options: string[];
  correct: OptionLabel;
  /** Short reason, shown with the result. */
  reason: string;
}

export type QuizAnswers = Record<string, OptionLabel>;

export const QUIZ_LENGTH = 10;

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

/**
 * Picks a random round with one question for each concept.
 * Questions from the previous round are used only when there are not enough new ones.
 */
export function pickRound(
  pool: QuizQuestion[],
  previousIds: string[] = [],
  length = QUIZ_LENGTH,
  random: () => number = Math.random
): QuizQuestion[] {
  const previous = new Set(previousIds);
  const shuffled = shuffle(pool, random);
  const ordered = [
    ...shuffled.filter((item) => !previous.has(item.id)),
    ...shuffled.filter((item) => previous.has(item.id)),
  ];

  const concepts = new Set<string>();
  const round: QuizQuestion[] = [];
  for (const item of ordered) {
    if (round.length === length) break;
    if (concepts.has(item.concept)) continue;
    concepts.add(item.concept);
    round.push(item);
  }
  return shuffle(round, random);
}

export function scoreRound(round: QuizQuestion[], answers: QuizAnswers) {
  const correct = round.filter((item) => answers[item.id] === item.correct).length;
  const answered = round.filter((item) => answers[item.id]).length;
  return { correct, wrong: answered - correct, unanswered: round.length - answered };
}
