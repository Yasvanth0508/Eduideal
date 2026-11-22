import { z } from "zod";

/**
 * Validation schema for saving a personal student study note.
 * Stores title in `topic` column and body in `content` column of topic_notes table.
 */
export const saveNoteSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(1, "Topic / Title is required.")
    .max(255, "Topic / Title must be under 255 characters."),
  content: z
    .string()
    .trim()
    .min(1, "Note content cannot be empty.")
    .max(10000, "Note content must be under 10,000 characters."),
  topicId: z.string().trim().optional(),
  noteId: z.string().uuid("Invalid note ID format.").optional(),
});

export type SaveNoteInput = z.infer<typeof saveNoteSchema>;
