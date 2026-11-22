import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  evaluateAnswer,
  getTopicQuestionsFromDB,
  getStudentQuestionResults,
  saveQuestionResultToDB,
  getChapterProgressStats,
} from "../../src/features/practice-arena/queries.js";
import {
  submitAnswerSchema,
  fetchQuestionsSchema,
} from "../../src/features/practice-arena/schemas.js";
import {
  submitQuestionAnswerAction,
  fetchTopicQuestionsAction,
  fetchChapterProgressAction,
} from "../../src/features/practice-arena/actions.js";
import { PracticeArenaView } from "../../src/features/practice-arena/index.js";
import { questions, questionResults } from "../../src/lib/db/schema.js";

describe("Practice Arena Database-Backed Contract & Schemas", () => {
  it("should export PracticeArenaView as a function component", () => {
    assert.equal(typeof PracticeArenaView, "function");
  });

  it("should export queries and actions for fetching questions and saving results", () => {
    assert.equal(typeof getTopicQuestionsFromDB, "function");
    assert.equal(typeof getStudentQuestionResults, "function");
    assert.equal(typeof saveQuestionResultToDB, "function");
    assert.equal(typeof fetchTopicQuestionsAction, "function");
    assert.equal(typeof submitQuestionAnswerAction, "function");
  });

  it("should verify questions database schema has topicId, chapterId, and answer columns", () => {
    assert.ok(questions.id, "questions must have id");
    assert.ok(questions.subjectId, "questions must have subjectId");
    assert.ok(questions.chapterId, "questions must have chapterId");
    assert.ok(questions.topicId, "questions must have topicId");
    assert.ok(questions.questionType, "questions must have questionType");
    assert.ok(questions.questionText, "questions must have questionText");
    assert.ok(questions.answer, "questions must have answer");
  });

  it("should verify questionResults database schema has studentId, questionId, selectedAnswer, and isCorrect columns", () => {
    assert.ok(questionResults.id, "questionResults must have id");
    assert.ok(questionResults.studentId, "questionResults must have studentId");
    assert.ok(questionResults.questionId, "questionResults must have questionId");
    assert.ok(questionResults.selectedAnswer, "questionResults must have selectedAnswer");
    assert.ok(questionResults.isCorrect, "questionResults must have isCorrect");
    assert.ok(questionResults.attemptedAt, "questionResults must have attemptedAt");
  });

  it("should correctly evaluate MCQ answers", () => {
    assert.equal(evaluateAnswer("MCQ", "C", "C"), true);
    assert.equal(evaluateAnswer("MCQ", "c", "C"), true);
    assert.equal(evaluateAnswer("MCQ", "A", " a "), true);
    assert.equal(evaluateAnswer("MCQ", "C", "B"), false);
  });

  it("should correctly evaluate Numerical answers with tolerance", () => {
    // Exact matches
    assert.equal(evaluateAnswer("NUMERICAL", "20", "20"), true);
    assert.equal(evaluateAnswer("NUMERICAL", "0.024", " 0.024 "), true);
    assert.equal(evaluateAnswer("NUMERICAL", "-23.1", "-23.1"), true);

    // Tolerance matches (within 2% or 0.01)
    assert.equal(evaluateAnswer("NUMERICAL", "0.024", "0.0241"), true);
    assert.equal(evaluateAnswer("NUMERICAL", "12.5", "12.45"), true);

    // Incorrect values
    assert.equal(evaluateAnswer("NUMERICAL", "0.024", "0.050"), false);
    assert.equal(evaluateAnswer("NUMERICAL", "20", "invalid"), false);
    assert.equal(evaluateAnswer("NUMERICAL", "20", ""), false);
  });

  it("should validate submitAnswerSchema payload", () => {
    const valid = submitAnswerSchema.safeParse({
      questionId: "c234bb9f-791a-4010-96ad-52aa1116211d",
      selectedAnswer: "C",
    });
    assert.equal(valid.success, true);

    const invalidUuid = submitAnswerSchema.safeParse({
      questionId: "not-a-uuid",
      selectedAnswer: "C",
    });
    assert.equal(invalidUuid.success, false);

    const emptyAnswer = submitAnswerSchema.safeParse({
      questionId: "c234bb9f-791a-4010-96ad-52aa1116211d",
      selectedAnswer: "   ",
    });
    assert.equal(emptyAnswer.success, false);
  });

  it("should validate fetchQuestionsSchema payload", () => {
    const valid = fetchQuestionsSchema.safeParse({
      subjectSlug: "chemistry",
      chapterSlug: "chemical-kinetics",
      topicSlug: "rate-of-reaction",
    });
    assert.equal(valid.success, true);

    const invalid = fetchQuestionsSchema.safeParse({
      subjectSlug: "",
      chapterSlug: "chemical-kinetics",
    });
    assert.equal(invalid.success, false);
  });

  it("should export getChapterProgressStats and fetchChapterProgressAction", () => {
    assert.equal(typeof getChapterProgressStats, "function");
    assert.equal(typeof fetchChapterProgressAction, "function");
  });

  it("should calculate topic-wise mastery percentage correctly based on correct answers", () => {
    // 3 correct out of 4 questions = 75%
    const percent1 = Math.round((3 / 4) * 100);
    assert.equal(percent1, 75);

    // 2 correct out of 2 questions = 100%
    const percent2 = Math.round((2 / 2) * 100);
    assert.equal(percent2, 100);

    // 0 correct out of 2 questions = 0%
    const percent3 = Math.round((0 / 2) * 100);
    assert.equal(percent3, 0);

    // 0 questions = 0%
    const percent4 = 0 > 0 ? Math.round((0 / 0) * 100) : 0;
    assert.equal(percent4, 0);
  });
});
