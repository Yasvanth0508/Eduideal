import { z } from "zod";

export const submitAnswerSchema = z.object({
  questionId: z.string().uuid("Invalid question ID format"),
  selectedAnswer: z
    .string()
    .refine((val) => val.trim().length > 0, "Answer cannot be empty")
    .refine((val) => val.trim().length <= 255, "Answer exceeds maximum length"),
});

export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>;

export const fetchQuestionsSchema = z.object({
  subjectSlug: z.string().min(1),
  chapterSlug: z.string().min(1),
  topicSlug: z.string().optional(),
});

export type FetchQuestionsInput = z.infer<typeof fetchQuestionsSchema>;
