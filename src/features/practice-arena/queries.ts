import { chemistryChapters } from "@/class 12/chemistry/chapters";
import { db } from "@/lib/db";
import { questions, questionResults, subjects } from "@/lib/db/schema";
import { eq, and, asc, inArray, or } from "drizzle-orm";
import { ClientQuestion, ClientQuestionResult, DBQuestionOption } from "./types";

// Keep legacy question records intact but exclude retired topic slugs from this syllabus.
function currentKineticsTopics(subject: string, chapter: string) {
  if (subject.trim().toLowerCase() !== "chemistry" || chapter.trim().toLowerCase() !== "chemical-kinetics") {
    return undefined;
  }
  const syllabus = chemistryChapters.find(item => item.slug === "chemical-kinetics");
  return inArray(questions.topicId, syllabus?.topics.map(topic => topic.slug) ?? []);
}

/**
 * Evaluates whether a student's answer matches the target answer stored in the database.
 */
export function evaluateAnswer(
  questionType: "MCQ" | "NUMERICAL",
  correctAnswer: string,
  studentAnswer: string
): boolean {
  if (questionType === "MCQ") {
    return studentAnswer.trim().toUpperCase() === correctAnswer.trim().toUpperCase();
  }

  // NUMERICAL validation
  const s = parseFloat(studentAnswer.trim());
  const c = parseFloat(correctAnswer.trim());

  if (isNaN(s) || isNaN(c)) {
    return false;
  }

  if (s === c) {
    return true;
  }

  if (c === 0) {
    return Math.abs(s) <= 0.01;
  }

  // Relative tolerance (2%) or small absolute difference for rounding
  const relativeDiff = Math.abs((s - c) / c);
  if (relativeDiff <= 0.02) {
    return true;
  }

  return Math.abs(s - c) <= 0.01;
}

/**
 * Fetches questions from the database for a specific subject, chapter, and topic.
 */
export async function getTopicQuestionsFromDB(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug?: string
): Promise<ClientQuestion[]> {
  const [sub] = await db
    .select({ id: subjects.id })
    .from(subjects)
    .where(eq(subjects.slug, subjectSlug.toLowerCase().trim()))
    .limit(1);

  if (!sub) {
    return [];
  }

  const conditions = [
    eq(questions.subjectId, sub.id),
    eq(questions.chapterId, chapterSlug.toLowerCase().trim()),
    eq(questions.isActive, true),
  ];

  const currentTopics = currentKineticsTopics(subjectSlug, chapterSlug);
  if (currentTopics) conditions.push(currentTopics);

  if (topicSlug) {
    conditions.push(
      or(
        eq(questions.topicId, topicSlug.toLowerCase().trim()),
        eq(questions.topicId, topicSlug.trim())
      )!
    );
  }

  const rows = await db
    .select()
    .from(questions)
    .where(and(...conditions))
    .orderBy(asc(questions.displayOrder), asc(questions.createdAt));

  return rows.map((row) => {
    let options: DBQuestionOption[] | undefined = undefined;

    if (row.questionType === "MCQ") {
      options = [
        { label: "A", text: row.optionA || "" },
        { label: "B", text: row.optionB || "" },
        { label: "C", text: row.optionC || "" },
        { label: "D", text: row.optionD || "" },
      ];
    }

    return {
      id: row.id,
      subjectId: row.subjectId,
      chapterId: row.chapterId,
      topicId: row.topicId,
      questionType: row.questionType,
      questionText: row.questionText,
      options,
      displayOrder: row.displayOrder,
    };
  });
}

/**
 * Fetches past question attempts from the database for a student across specific questions.
 */
export async function getStudentQuestionResults(
  studentId: string,
  questionIds: string[]
): Promise<Record<string, ClientQuestionResult>> {
  if (!questionIds || questionIds.length === 0) {
    return {};
  }

  const rows = await db
    .select()
    .from(questionResults)
    .where(
      and(
        eq(questionResults.studentId, studentId),
        inArray(questionResults.questionId, questionIds)
      )
    );

  const resultsMap: Record<string, ClientQuestionResult> = {};
  for (const row of rows) {
    resultsMap[row.questionId] = {
      id: row.id,
      questionId: row.questionId,
      studentId: row.studentId,
      selectedAnswer: row.selectedAnswer,
      isCorrect: row.isCorrect,
      attemptedAt: row.attemptedAt,
    };
  }

  return resultsMap;
}

/**
 * Inserts a student's answer evaluation result into the question_results database table.
 */
export async function saveQuestionResultToDB(params: {
  studentId: string;
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}): Promise<ClientQuestionResult> {
  const [created] = await db
    .insert(questionResults)
    .values({
      studentId: params.studentId,
      questionId: params.questionId,
      selectedAnswer: params.selectedAnswer.trim(),
      isCorrect: params.isCorrect,
      attemptedAt: new Date(),
    })
    .returning();

  return {
    id: created.id,
    questionId: created.questionId,
    studentId: created.studentId,
    selectedAnswer: created.selectedAnswer,
    isCorrect: created.isCorrect,
    attemptedAt: created.attemptedAt,
  };
}

/**
 * Calculates topic-wise mastery and overall chapter progress for a student.
 * Mastery percentage is strictly based on the number of questions answered correctly.
 */
export async function getChapterProgressStats(
  studentId: string | null | undefined,
  subjectSlug: string,
  chapterSlug: string,
  availableTopics: Array<{ slug: string; name: string }> = []
): Promise<{
  totalQuestions: number;
  answeredQuestions: number;
  correctQuestions: number;
  progressPercent: number;
  topics: Array<{
    topicSlug: string;
    topicName: string;
    totalQuestions: number;
    correctQuestions: number;
    masteryPercent: number;
  }>;
}> {
  const [sub] = await db
    .select({ id: subjects.id })
    .from(subjects)
    .where(eq(subjects.slug, subjectSlug.toLowerCase().trim()))
    .limit(1);

  if (!sub) {
    return {
      totalQuestions: 0,
      answeredQuestions: 0,
      correctQuestions: 0,
      progressPercent: 0,
      topics: availableTopics.map((t) => ({
        topicSlug: t.slug,
        topicName: t.name,
        totalQuestions: 0,
        correctQuestions: 0,
        masteryPercent: 0,
      })),
    };
  }

  // 1. Fetch all questions for this chapter
  const chapterQuestions = await db
    .select()
    .from(questions)
    .where(
      and(
        eq(questions.subjectId, sub.id),
        eq(questions.chapterId, chapterSlug.toLowerCase().trim()),
        eq(questions.isActive, true),
        currentKineticsTopics(subjectSlug, chapterSlug)
      )
    );

  const totalQuestions = chapterQuestions.length;

  // 2. Fetch student's results if studentId is provided
  const correctQuestionIds = new Set<string>();
  const answeredQuestionIds = new Set<string>();

  if (studentId && chapterQuestions.length > 0) {
    const qIds = chapterQuestions.map((q) => q.id);
    const results = await db
      .select({
        questionId: questionResults.questionId,
        isCorrect: questionResults.isCorrect,
      })
      .from(questionResults)
      .where(
        and(
          eq(questionResults.studentId, studentId),
          inArray(questionResults.questionId, qIds)
        )
      );

    for (const res of results) {
      answeredQuestionIds.add(res.questionId);
      if (res.isCorrect) {
        correctQuestionIds.add(res.questionId);
      }
    }
  }

  const answeredQuestions = answeredQuestionIds.size;
  const correctQuestions = correctQuestionIds.size;
  const progressPercent =
    totalQuestions > 0
      ? Math.round((correctQuestions / totalQuestions) * 100)
      : 0;

  // 3. Build topic-wise breakdown
  const questionsByTopic: Record<string, typeof chapterQuestions> = {};
  for (const q of chapterQuestions) {
    const tSlug = (q.topicId || "general").toLowerCase().trim();
    if (!questionsByTopic[tSlug]) {
      questionsByTopic[tSlug] = [];
    }
    questionsByTopic[tSlug].push(q);
  }

  const topicsResult = [];
  const processedTopicSlugs = new Set<string>();

  // Follow availableTopics order
  for (const t of availableTopics) {
    const slug = t.slug.toLowerCase().trim();
    processedTopicSlugs.add(slug);
    const qList = questionsByTopic[slug] || [];
    const tTotal = qList.length;
    const tCorrect = qList.filter((q) => correctQuestionIds.has(q.id)).length;
    const tMastery = tTotal > 0 ? Math.round((tCorrect / tTotal) * 100) : 0;

    topicsResult.push({
      topicSlug: t.slug,
      topicName: t.name,
      totalQuestions: tTotal,
      correctQuestions: tCorrect,
      masteryPercent: tMastery,
    });
  }

  // Any remaining questions with topics not in availableTopics
  for (const [slug, qList] of Object.entries(questionsByTopic)) {
    if (!processedTopicSlugs.has(slug)) {
      const tTotal = qList.length;
      const tCorrect = qList.filter((q) => correctQuestionIds.has(q.id)).length;
      const tMastery = tTotal > 0 ? Math.round((tCorrect / tTotal) * 100) : 0;
      topicsResult.push({
        topicSlug: slug,
        topicName: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        totalQuestions: tTotal,
        correctQuestions: tCorrect,
        masteryPercent: tMastery,
      });
    }
  }

  return {
    totalQuestions,
    answeredQuestions,
    correctQuestions,
    progressPercent,
    topics: topicsResult,
  };
}
