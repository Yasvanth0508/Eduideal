"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/server/authorization/session";
import { db } from "@/lib/db";
import { questions } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { submitAnswerSchema, SubmitAnswerInput } from "./schemas";
import {
  evaluateAnswer,
  getTopicQuestionsFromDB,
  getStudentQuestionResults,
  saveQuestionResultToDB,
  getChapterProgressStats,
} from "./queries";
import {
  ClientQuestion,
  ClientQuestionResult,
  SubmitAnswerResponse,
  ChapterProgressStats,
} from "./types";

/**
 * Server action to fetch questions from the database for a topic,
 * along with the current student's past question_results records.
 */
export async function fetchTopicQuestionsAction(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug?: string
): Promise<{
  questions: ClientQuestion[];
  results: Record<string, ClientQuestionResult>;
}> {
  try {
    const dbQuestions = await getTopicQuestionsFromDB(
      subjectSlug,
      chapterSlug,
      topicSlug
    );

    const user = await getCurrentUser();
    let results: Record<string, ClientQuestionResult> = {};

    if (user && dbQuestions.length > 0) {
      const qIds = dbQuestions.map((q) => q.id);
      results = await getStudentQuestionResults(user.id, qIds);
    }

    return {
      questions: dbQuestions,
      results,
    };
  } catch (error) {
    console.error("fetchTopicQuestionsAction error:", error);
    return {
      questions: [],
      results: {},
    };
  }
}

/**
 * Server action to validate, evaluate, and store a student's answer in question_results.
 */
export async function submitQuestionAnswerAction(
  input: SubmitAnswerInput
): Promise<SubmitAnswerResponse> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return {
        success: false,
        isCorrect: false,
        correctAnswer: "",
        questionType: "MCQ",
        error: "Authentication required to submit practice questions.",
      };
    }

    const validation = submitAnswerSchema.safeParse(input);
    if (!validation.success) {
      return {
        success: false,
        isCorrect: false,
        correctAnswer: "",
        questionType: "MCQ",
        error: validation.error.issues[0]?.message || "Invalid input data",
      };
    }

    const { questionId, selectedAnswer } = validation.data;

    // Fetch the target question row directly from the database
    const [q] = await db
      .select()
      .from(questions)
      .where(eq(questions.id, questionId))
      .limit(1);

    if (!q) {
      return {
        success: false,
        isCorrect: false,
        correctAnswer: "",
        questionType: "MCQ",
        error: "Question not found in database.",
      };
    }

    // Evaluate against database target answer
    const isCorrect = evaluateAnswer(
      q.questionType,
      q.answer,
      selectedAnswer
    );

    // Store in question_results database table
    const savedResult = await saveQuestionResultToDB({
      studentId: user.id,
      questionId: q.id,
      selectedAnswer: selectedAnswer.trim(),
      isCorrect,
    });

    // Revalidate paths for real-time progress update
    try {
      revalidatePath(`/${q.chapterId}/practice-arena`);
    } catch {
      // Revalidate is optional outside request context
    }

    return {
      success: true,
      isCorrect,
      correctAnswer: q.answer,
      questionType: q.questionType,
      resultId: savedResult.id,
    };
  } catch (error) {
    console.error("submitQuestionAnswerAction error:", error);
    return {
      success: false,
      isCorrect: false,
      correctAnswer: "",
      questionType: "MCQ",
      error: "An unexpected error occurred while recording question result.",
    };
  }
}

/**
 * Server action to fetch chapter progress and topic-wise mastery.
 */
export async function fetchChapterProgressAction(
  subjectSlug: string,
  chapterSlug: string,
  availableTopics: Array<{ slug: string; name: string }> = []
): Promise<ChapterProgressStats> {
  try {
    const user = await getCurrentUser();
    return await getChapterProgressStats(
      user?.id,
      subjectSlug,
      chapterSlug,
      availableTopics
    );
  } catch (error) {
    console.error("fetchChapterProgressAction error:", error);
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
}
