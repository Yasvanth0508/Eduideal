export type DBQuestionType = "MCQ" | "NUMERICAL";

export interface DBQuestionOption {
  label: "A" | "B" | "C" | "D";
  text: string;
}

export interface ClientQuestion {
  id: string;
  subjectId: string;
  chapterId: string;
  topicId: string | null;
  questionType: DBQuestionType;
  questionText: string;
  options?: DBQuestionOption[];
  displayOrder: number;
}

export interface ClientQuestionResult {
  id: string;
  questionId: string;
  studentId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  attemptedAt: Date;
}

export interface SubmitAnswerResponse {
  success: boolean;
  isCorrect: boolean;
  correctAnswer: string;
  questionType: DBQuestionType;
  resultId?: string;
  error?: string;
}

export interface TopicMasteryStat {
  topicSlug: string;
  topicName: string;
  totalQuestions: number;
  correctQuestions: number;
  masteryPercent: number;
}

export interface ChapterProgressStats {
  totalQuestions: number;
  answeredQuestions: number;
  correctQuestions: number;
  progressPercent: number;
  topics: TopicMasteryStat[];
}
