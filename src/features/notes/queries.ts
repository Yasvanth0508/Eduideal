import { db } from "@/lib/db";
import { topicNotes } from "@/lib/db/schema";
import { eq, and, desc, inArray } from "drizzle-orm";
import { contentRegistry } from "@/content/registry";

export interface EnrichedTopicNote {
  id: string;
  studentId: string;
  topicId: string;
  topic: string | null;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  chapterId?: string;
  chapterName?: string;
  chapterSlug?: string;
  subjectId?: string;
  subjectName?: string;
  subjectSlug?: string;
}

/**
 * Enriches a raw database note row with educational curriculum hierarchy metadata
 * (identifying its topic title, chapter name, chapter slug, and subject name).
 */
export function enrichNoteWithContext(note: {
  id: string;
  studentId: string;
  topicId: string;
  topic: string | null;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}): EnrichedTopicNote {
  // Strip any custom suffix separator (e.g. "chem-c03-t01__abc123" -> "chem-c03-t01")
  const baseId = (note.topicId || "").split("__")[0].split(":")[0];
  const meta = contentRegistry.getTopicMetadata(baseId);

  // If baseId matches a chapter directly (e.g. "chem-c03") or via topic metadata
  const chapter = meta
    ? contentRegistry.getChapterById(meta.chapterId)
    : contentRegistry.getChapterById(baseId);

  const subject = meta
    ? contentRegistry.getSubject(meta.subjectId)
    : chapter
    ? contentRegistry.getSubject(chapter.subjectId)
    : undefined;

  return {
    ...note,
    chapterId: meta?.chapterId || chapter?.id,
    chapterName: chapter?.title,
    chapterSlug: chapter?.slug,
    subjectId: meta?.subjectId || subject?.id,
    subjectName: subject?.title,
    subjectSlug: subject?.slug,
  };
}

/**
 * Retrieves a student's note for a specific code-defined topic ID.
 */
export async function getTopicNote(studentId: string, topicId: string) {
  try {
    const [note] = await db
      .select()
      .from(topicNotes)
      .where(
        and(
          eq(topicNotes.studentId, studentId),
          eq(topicNotes.topicId, topicId)
        )
      )
      .limit(1);

    return note || null;
  } catch (error) {
    console.error(`Error fetching note for topic ${topicId}:`, error);
    return null;
  }
}

/**
 * Saves (inserts or updates) a student's note for a code-defined topic ID.
 * Topic existence is verified in the application ContentRegistry.
 * Stores topic (Title) in `topic` column and content in `content` column.
 */
export async function saveTopicNote(
  studentId: string,
  topicId: string,
  content: string,
  topic?: string
) {
  if (!contentRegistry.hasTopic(topicId)) {
    throw new Error(`Topic "${topicId}" does not exist in ContentRegistry.`);
  }

  const trimmed = content.trim();
  const topicName =
    topic || contentRegistry.getTopicMetadata(topicId)?.title || topicId;

  const [saved] = await db
    .insert(topicNotes)
    .values({
      studentId,
      topicId,
      topic: topicName,
      content: trimmed,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [topicNotes.studentId, topicNotes.topicId],
      set: {
        topic: topicName,
        content: trimmed,
        updatedAt: new Date(),
      },
    })
    .returning();

  return saved;
}

/**
 * Saves or updates a student note in the database.
 * Stores topic (Title) in the `topic` column and content in the `content` column.
 * Handles both registered topic IDs and custom user notes.
 */
export async function saveStudentNote(
  studentId: string,
  params: {
    topic: string;
    content: string;
    topicId?: string;
    noteId?: string;
  }
) {
  const trimmedTopic = params.topic.trim();
  const trimmedContent = params.content.trim();

  // If editing an existing note by primary key ID
  if (params.noteId) {
    const [updated] = await db
      .update(topicNotes)
      .set({
        topic: trimmedTopic,
        content: trimmedContent,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(topicNotes.id, params.noteId),
          eq(topicNotes.studentId, studentId)
        )
      )
      .returning();

    return updated ? enrichNoteWithContext(updated) : null;
  }

  // Derive or resolve a valid base topicId
  let resolvedTopicId = params.topicId?.trim();
  if (!resolvedTopicId) {
    // If topic title matches any registered topic slug or title in ContentRegistry, use that ID
    const slugCandidate = trimmedTopic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (contentRegistry.hasTopic(slugCandidate)) {
      resolvedTopicId = slugCandidate;
    } else {
      resolvedTopicId = "general";
    }
  }

  // Generate a distinct topicId per note to allow multiple notes per chapter/topic without constraint conflicts
  const uniqueTopicId = `${resolvedTopicId}__${crypto.randomUUID()}`;

  const [saved] = await db
    .insert(topicNotes)
    .values({
      studentId,
      topicId: uniqueTopicId,
      topic: trimmedTopic,
      content: trimmedContent,
      updatedAt: new Date(),
    })
    .returning();

  return saved ? enrichNoteWithContext(saved) : null;
}

/**
 * Deletes a student's note for a specific topic ID.
 */
export async function deleteTopicNote(studentId: string, topicId: string) {
  try {
    await db
      .delete(topicNotes)
      .where(
        and(
          eq(topicNotes.studentId, studentId),
          eq(topicNotes.topicId, topicId)
        )
      );
    return true;
  } catch (error) {
    console.error(`Error deleting note for topic ${topicId}:`, error);
    return false;
  }
}

/**
 * Deletes a note by its primary key ID for a specific student.
 */
export async function deleteNoteById(studentId: string, noteId: string) {
  try {
    const [deleted] = await db
      .delete(topicNotes)
      .where(
        and(
          eq(topicNotes.id, noteId),
          eq(topicNotes.studentId, studentId)
        )
      )
      .returning({ id: topicNotes.id });

    return !!deleted;
  } catch (error) {
    console.error(`Error deleting note ${noteId}:`, error);
    return false;
  }
}

/**
 * Lists all topic notes created by a student, optionally filtered by topic IDs.
 * Ordered by most recently updated and enriched with chapter and subject metadata.
 */
export async function getStudentNotes(
  studentId: string,
  topicIds?: string[]
): Promise<EnrichedTopicNote[]> {
  try {
    const rawNotes = await db
      .select()
      .from(topicNotes)
      .where(eq(topicNotes.studentId, studentId))
      .orderBy(desc(topicNotes.updatedAt));

    const enriched = rawNotes.map(enrichNoteWithContext);

    if (topicIds && topicIds.length > 0) {
      return enriched.filter((n) => {
        const baseId = (n.topicId || "").split("__")[0].split(":")[0];
        return (
          topicIds.includes(baseId) ||
          (n.chapterId && topicIds.includes(n.chapterId)) ||
          (n.topicId && topicIds.includes(n.topicId))
        );
      });
    }

    return enriched;
  } catch (error) {
    console.error(`Error fetching notes for student ${studentId}:`, error);
    return [];
  }
}
