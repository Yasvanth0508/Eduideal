import assert from "node:assert/strict";
import { test } from "node:test";
import { solutionsBoardQuestions } from "../../src/class 12/chemistry/solutions/practice-arena/index.js";
import { solutionsQuizPool } from "../../src/class 12/chemistry/solutions/quiz/questions.js";
import {
  canBuildExam,
  examPool,
  fullMarks,
  MATHS_PATTERN,
  newAttempt,
  pickExam,
  questionCount,
  SCIENCE_PATTERN,
  scoreOf,
  type ExamQuestion,
} from "../../src/features/mock-exam/exam.js";

const solutions = examPool(solutionsBoardQuestions, solutionsQuizPool);

test("the patterns are those of the board paper", () => {
  assert.deepEqual([questionCount(SCIENCE_PATTERN), fullMarks(SCIENCE_PATTERN)], [33, 70]);
  assert.deepEqual([questionCount(MATHS_PATTERN), fullMarks(MATHS_PATTERN)], [38, 80]);
});

test("Solutions gives a complete paper in the right order", () => {
  assert.ok(canBuildExam(SCIENCE_PATTERN, solutions));
  for (let turn = 0; turn < 200; turn++) {
    const exam = pickExam(SCIENCE_PATTERN, solutions);
    assert.equal(new Set(exam.map(({ id }) => id)).size, 33);
    assert.deepEqual(
      exam.map(({ marks }) => marks),
      SCIENCE_PATTERN.sections.flatMap(({ marks, count }) => Array(count).fill(marks))
    );
    for (const item of exam) assert.equal(Boolean(item.options), item.marks === 1, item.id);
  }
});

const invented = (marks: 1 | 2 | 3 | 4 | 5, count: number): ExamQuestion[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${marks}-${i}`,
    marks,
    group: `topic-${i % 5}`,
    question: [marks === 1 && i % 4 === 0 ? "Assertion (A) : x" : "x"],
    options: marks === 1 ? ["a", "b", "c", "d"] : undefined,
    correct: marks === 1 ? "A" : undefined,
    answer: ["y"],
  }));

test("a large chapter gives a new paper each time, with all topics", () => {
  const pool = ([1, 2, 3, 4, 5] as const).flatMap((marks) => invented(marks, marks === 1 ? 100 : 25));
  for (const pattern of [SCIENCE_PATTERN, MATHS_PATTERN]) {
    let previous: string[] = [];
    for (let turn = 0; turn < 50; turn++) {
      const exam = pickExam(pattern, pool, previous);
      assert.equal(exam.length, questionCount(pattern));
      assert.ok(exam.every(({ id }) => !previous.includes(id)));
      assert.equal(new Set(exam.filter(({ marks }) => marks === 2).map(({ group }) => group)).size, 5);
      const first = exam.slice(0, pattern.sections[0].count).map(({ question }) => question[0] !== "x");
      assert.equal(first.filter(Boolean).length, pattern.assertions);
      assert.ok(first.slice(-pattern.assertions).every(Boolean));
      previous = exam.map(({ id }) => id);
    }
  }
});

test("a chapter with too few questions has no exam", () => {
  assert.equal(canBuildExam(MATHS_PATTERN, invented(1, 100)), false);
});

test("MCQs are marked at once, written answers after the check", () => {
  const exam = pickExam(SCIENCE_PATTERN, solutions);
  const [mcq, other] = exam;
  const [short, long] = [exam[16], exam[32]];
  const attempt = newAttempt(exam, 0);
  attempt.options = { [mcq.id]: mcq.correct!, [other.id]: other.correct === "A" ? "B" : "A" };
  attempt.texts = { [short.id]: "my answer", [exam[17].id]: "   " };
  attempt.onPaper = { [long.id]: true };
  assert.deepEqual(scoreOf(attempt, exam), { score: 1, unchecked: 2 });
  attempt.selfMarks = { [short.id]: 2, [long.id]: 4 };
  assert.deepEqual(scoreOf(attempt, exam), { score: 7, unchecked: 0 });
});
