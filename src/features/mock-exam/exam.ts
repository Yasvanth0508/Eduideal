import type { BoardMarks, BoardQuestion, OptionLabel } from "@/features/practice-arena/board-types";
import type { QuizQuestion } from "@/features/quiz/quiz-round";

export interface ExamSection {
  letter: string;
  title: string;
  marks: BoardMarks;
  count: number;
}

export interface ExamPattern {
  minutes: number;
  /** Assertion and Reason questions at the end of Section A. */
  assertions: number;
  sections: ExamSection[];
}

/** Physics and Chemistry: 33 questions, 70 marks. */
export const SCIENCE_PATTERN: ExamPattern = {
  minutes: 180,
  assertions: 4,
  sections: [
    { letter: "A", title: "Multiple Choice Questions", marks: 1, count: 16 },
    { letter: "B", title: "Very Short Answer", marks: 2, count: 5 },
    { letter: "C", title: "Short Answer", marks: 3, count: 7 },
    { letter: "D", title: "Case-Based Questions", marks: 4, count: 2 },
    { letter: "E", title: "Long Answer", marks: 5, count: 3 },
  ],
};

/** Mathematics: 38 questions, 80 marks. Long answers come before the case studies. */
export const MATHS_PATTERN: ExamPattern = {
  minutes: 180,
  assertions: 2,
  sections: [
    { letter: "A", title: "Multiple Choice Questions", marks: 1, count: 20 },
    { letter: "B", title: "Very Short Answer", marks: 2, count: 5 },
    { letter: "C", title: "Short Answer", marks: 3, count: 6 },
    { letter: "D", title: "Long Answer", marks: 5, count: 4 },
    { letter: "E", title: "Case-Based Questions", marks: 4, count: 3 },
  ],
};

export const questionCount = ({ sections }: ExamPattern) =>
  sections.reduce((sum, { count }) => sum + count, 0);
export const fullMarks = ({ sections }: ExamPattern) =>
  sections.reduce((sum, { count, marks }) => sum + count * marks, 0);

export interface ExamQuestion {
  id: string;
  marks: BoardMarks;
  /** One exam avoids two questions of the same group: a concept or a topic. */
  group: string;
  question: string[];
  options?: string[];
  correct?: OptionLabel;
  answer: string[];
}

/** All questions of one chapter. MCQs of the quiz are used too. */
export function examPool(
  questionsByTopic: Record<string, BoardQuestion[]>,
  quizPool: QuizQuestion[] = []
): ExamQuestion[] {
  const pool = new Map<string, ExamQuestion>();
  for (const item of quizPool) {
    pool.set(item.id, {
      id: item.id,
      marks: 1,
      group: item.concept,
      question: item.question,
      options: item.options,
      correct: item.correct,
      answer: [item.reason],
    });
  }
  for (const [topic, questions] of Object.entries(questionsByTopic)) {
    for (const item of questions) {
      if (pool.has(item.id)) continue;
      const { id, marks, question, options, correct, answer } = item;
      pool.set(id, { id, marks, group: topic, question, options, correct, answer });
    }
  }
  return [...pool.values()];
}

/** False while the chapter has too few questions for a complete paper. */
export const canBuildExam = (pattern: ExamPattern, pool: ExamQuestion[]) =>
  pattern.sections.every(
    ({ marks, count }) => pool.filter((item) => item.marks === marks).length >= count
  );

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

const isAssertion = ({ question }: ExamQuestion) => /^Assertion/.test(question[0]);

/** Takes questions from all groups in turn. Questions of the last exam come last. */
function pick(
  items: ExamQuestion[],
  count: number,
  previous: Set<string>,
  random: () => number
): ExamQuestion[] {
  const shuffled = shuffle(items, random);
  const waiting = [
    ...shuffled.filter(({ id }) => !previous.has(id)),
    ...shuffled.filter(({ id }) => previous.has(id)),
  ];
  const used = new Map<string, number>();
  const picked: ExamQuestion[] = [];
  while (picked.length < count && waiting.length > 0) {
    const fresh = waiting.filter(({ id }) => !previous.has(id));
    const choice = fresh.length > 0 ? fresh : waiting;
    const least = Math.min(...choice.map(({ group }) => used.get(group) ?? 0));
    const next = choice.find(({ group }) => (used.get(group) ?? 0) === least)!;
    waiting.splice(waiting.indexOf(next), 1);
    used.set(next.group, least + 1);
    picked.push(next);
  }
  return picked;
}

/** A paper in the order of the board exam. Call it only when `canBuildExam` is true. */
export function pickExam(
  pattern: ExamPattern,
  pool: ExamQuestion[],
  previousIds: string[] = [],
  random: () => number = Math.random
): ExamQuestion[] {
  const previous = new Set(previousIds);
  return pattern.sections.flatMap(({ marks, count }) => {
    const items = pool.filter((item) => item.marks === marks);
    if (marks !== 1) return pick(items, count, previous, random);
    const plain = items.filter((item) => !isAssertion(item));
    const assertions = pick(items.filter(isAssertion), pattern.assertions, previous, random);
    // Too few of one kind: the other kind fills the section.
    const first = pick(plain, count - assertions.length, previous, random);
    const chosen = new Set([...first, ...assertions].map(({ id }) => id));
    const more = pick(
      items.filter(({ id }) => !chosen.has(id)),
      count - chosen.size,
      previous,
      random
    );
    return [...first, ...more.filter((item) => !isAssertion(item)), ...assertions, ...more.filter(isAssertion)];
  });
}

/** Everything about one attempt. It is saved in the browser. */
export interface Attempt {
  ids: string[];
  startedAt: number;
  submittedAt?: number;
  /** Chosen options of the MCQs. */
  options: Record<string, OptionLabel>;
  /** Typed answers. */
  texts: Record<string, string>;
  /** Answers that are written on paper. */
  onPaper: Record<string, boolean>;
  /** Questions to look at again. */
  later: Record<string, boolean>;
  /** Marks that the student gave after comparing with the solution. */
  selfMarks: Record<string, number>;
}

export const newAttempt = (questions: ExamQuestion[], now: number): Attempt => ({
  ids: questions.map(({ id }) => id),
  startedAt: now,
  options: {},
  texts: {},
  onPaper: {},
  later: {},
  selfMarks: {},
});

export const isAnswered = (attempt: Attempt, { id }: ExamQuestion) =>
  Boolean(attempt.options[id] || attempt.texts[id]?.trim() || attempt.onPaper[id]);

/** Marks of one question. Undefined: the student has to check it first. */
export function marksOf(attempt: Attempt, question: ExamQuestion): number | undefined {
  if (question.options) return attempt.options[question.id] === question.correct ? question.marks : 0;
  if (!isAnswered(attempt, question)) return 0;
  return attempt.selfMarks[question.id];
}

export function scoreOf(attempt: Attempt, questions: ExamQuestion[]) {
  const marks = questions.map((question) => marksOf(attempt, question));
  return {
    score: marks.reduce<number>((sum, value) => sum + (value ?? 0), 0),
    unchecked: marks.filter((value) => value === undefined).length,
  };
}
