"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/server/authorization/session";
import { saveStudentNote, deleteNoteById, getStudentNotes, EnrichedTopicNote } from "./queries";
import { saveNoteSchema, SaveNoteInput } from "./schemas";
import { TopicNote } from "@/types";
import { contentRegistry } from "@/content/registry";

export interface NoteActionResult {
  ok: boolean;
  note?: TopicNote | EnrichedTopicNote;
  notes?: EnrichedTopicNote[];
  error?: string;
}

/**
 * Common reusable server action to save or update a personal study note.
 * Stores topic (Title) in `topic` column and body in `content` column of topic_notes table.
 */
export async function saveNoteAction(
  rawInput: SaveNoteInput
): Promise<NoteActionResult> {
  try {
    const user = await getCurrentUser();
    if (!user || !user.isActive) {
      return { ok: false, error: "Please log in to save notes." };
    }

    const validation = saveNoteSchema.safeParse(rawInput);
    if (!validation.success) {
      const firstError =
        validation.error.issues[0]?.message || "Invalid note data.";
      return { ok: false, error: firstError };
    }

    const { topic, content, topicId, noteId } = validation.data;

    const saved = await saveStudentNote(user.id, {
      topic,
      content,
      topicId,
      noteId,
    });

    if (!saved) {
      return { ok: false, error: "Failed to save note. Please try again." };
    }

    revalidatePath("/dashboard");
    return { ok: true, note: saved };
  } catch (error) {
    console.error("[saveNoteAction] Error saving study note:", error);
    return {
      ok: false,
      error: "An unexpected error occurred while saving your note.",
    };
  }
}

/**
 * Common reusable server action to delete a note by ID for the logged-in student.
 */
export async function deleteNoteAction(
  noteId: string
): Promise<NoteActionResult> {
  try {
    const user = await getCurrentUser();
    if (!user || !user.isActive) {
      return { ok: false, error: "Please log in to manage notes." };
    }

    if (!noteId) {
      return { ok: false, error: "Note ID is required." };
    }

    const deleted = await deleteNoteById(user.id, noteId);
    if (!deleted) {
      return {
        ok: false,
        error: "Note could not be deleted or was not found.",
      };
    }

    revalidatePath("/dashboard");
    return { ok: true };
  } catch (error) {
    console.error("[deleteNoteAction] Error deleting note:", error);
    return { ok: false, error: "Failed to delete note." };
  }
}

/**
 * Common reusable server action to retrieve notes for the authenticated student.
 * Supports filtering by chapter ID or specific topic IDs.
 * Enriches each note with its mapped Topic Title, Chapter Name, and Subject Name.
 */
export async function getStudentNotesAction(options?: {
  topicIds?: string[];
  chapterId?: string;
}): Promise<NoteActionResult> {
  try {
    const user = await getCurrentUser();
    if (!user || !user.isActive) {
      return { ok: false, error: "Please log in to view your notes." };
    }

    let filterTopicIds = options?.topicIds;
    if (
      options?.chapterId &&
      (!filterTopicIds || filterTopicIds.length === 0)
    ) {
      const chapter = contentRegistry.getChapterById(options.chapterId);
      if (chapter && chapter.topicIds) {
        filterTopicIds = chapter.topicIds;
      }
    }

    const notes = await getStudentNotes(user.id, filterTopicIds);
    return { ok: true, notes };
  } catch (error) {
    console.error("[getStudentNotesAction] Error fetching notes:", error);
    return { ok: false, error: "Failed to load notes." };
  }
}
