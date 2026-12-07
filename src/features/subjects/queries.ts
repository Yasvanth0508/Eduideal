import { cache } from "react";
import { db } from "@/lib/db";
import { subjects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { contentRegistry } from "@/content/registry";

const isSubjectPublished = cache(async (subjectSlug: string): Promise<boolean> => {
  try {
    const [dbSubject] = await db
      .select({ isPublished: subjects.isPublished })
      .from(subjects)
      .where(eq(subjects.slug, subjectSlug))
      .limit(1);
    return !dbSubject || Boolean(dbSubject.isPublished);
  } catch {
    return true;
  }
});
import {
  ChapterDetail,
  ChapterWithTopics,
  ChapterWithCurriculumTopics,
  SubjectCurriculum,
  TopicDetail,
  TopicListItem,
} from "./types";

/**
 * Fetches all published chapters for a given subject.
 * Subject publication status is verified against the database catalog when available,
 * while chapters and topics are resolved strictly from the static ContentRegistry.
 */
export const getSubjectChapters = cache(async function getSubjectChapters(
  subjectSlug: string
): Promise<ChapterDetail[]> {
  try {
    const regSubject = contentRegistry.getSubject(subjectSlug);
    if (!regSubject) {
      return [];
    }

    if (!(await isSubjectPublished(subjectSlug))) {
      return [];
    }

    const regChapters = contentRegistry.getChaptersBySubject(regSubject.id);

    return regChapters.map((c) => ({
      id: c.id,
      subjectId: c.subjectId,
      name: c.title,
      slug: c.slug,
      description: c.description ?? null,
      displayOrder: c.order,
      isPublished: true,
    }));
  } catch (err) {
    console.error("Error fetching subject chapters:", err);
    return [];
  }
});

/**
 * Fetches a chapter and all its topics in display_order.
 * Resolves curriculum structures strictly from ContentRegistry.
 */
export const getChapterWithTopics = cache(async function getChapterWithTopics(
  subjectSlug: string,
  chapterSlug: string
): Promise<ChapterWithTopics | null> {
  try {
    const regSubject = contentRegistry.getSubject(subjectSlug);
    if (!regSubject) {
      return null;
    }

    const regChapter = contentRegistry.getChapter(subjectSlug, chapterSlug);
    if (!regChapter) {
      return null;
    }

    if (!(await isSubjectPublished(subjectSlug))) {
      return null;
    }

    const regTopics = contentRegistry.getTopicsByChapter(regChapter.id);
    const topicsList: TopicListItem[] = regTopics.map((t) => ({
      id: t.id,
      chapterId: t.chapterId,
      name: t.title,
      slug: t.slug,
      description: t.description ?? null,
      displayOrder: t.order,
      isPublished: true,
      createdAt: null,
      updatedAt: null,
    }));

    return {
      id: regChapter.id,
      subjectId: regChapter.subjectId,
      name: regChapter.title,
      slug: regChapter.slug,
      description: regChapter.description ?? null,
      displayOrder: regChapter.order,
      isPublished: true,
      subjectName: regSubject.title,
      subjectSlug: regSubject.slug,
      topics: topicsList,
    };
  } catch (err) {
    console.error("Error fetching chapter with topics:", err);
    return null;
  }
});

/**
 * Fetches a specific topic by slug within a chapter and subject.
 */
export const getTopicBySlug = cache(async function getTopicBySlug(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug: string
): Promise<TopicDetail | null> {
  try {
    const chapterData = await getChapterWithTopics(subjectSlug, chapterSlug);
    if (!chapterData) {
      return null;
    }

    let topic = chapterData.topics.find((t) => t.slug === topicSlug);
    if (!topic) {
      const aliasMeta = contentRegistry.getTopicMetadataBySlug(subjectSlug, chapterSlug, topicSlug);
      if (aliasMeta) topic = chapterData.topics.find((t) => t.id === aliasMeta.id);
    }
    if (!topic || !topic.isPublished) {
      return null;
    }

    return {
      ...topic,
      chapterName: chapterData.name,
      chapterSlug: chapterData.slug,
      subjectName: chapterData.subjectName,
      subjectSlug: chapterData.subjectSlug,
    };
  } catch (err) {
    console.error("Error fetching topic by slug:", err);
    return null;
  }
});

/**
 * Fetches the full curriculum (chapters and their published topics) for a given subject.
 * Used for dynamic sidebar navigation across the curriculum.
 */
export async function getSubjectCurriculum(
  subjectSlug: string
): Promise<SubjectCurriculum | null> {
  try {
    const regSubject = contentRegistry.getSubject(subjectSlug);
    if (!regSubject) {
      return null;
    }

    try {
      const [dbSubject] = await db
        .select({ isPublished: subjects.isPublished })
        .from(subjects)
        .where(eq(subjects.slug, subjectSlug))
        .limit(1);

      if (dbSubject && !dbSubject.isPublished) {
        return null;
      }
    } catch {
      // DB check optional in offline environments
    }

    const regChapters = contentRegistry.getChaptersBySubject(regSubject.id);
    const chapters: ChapterWithCurriculumTopics[] = regChapters.map((c) => {
      const regTopics = contentRegistry.getTopicsByChapter(c.id);
      const topics: TopicListItem[] = regTopics.map((t) => ({
        id: t.id,
        chapterId: t.chapterId,
        name: t.title,
        slug: t.slug,
        description: t.description ?? null,
        displayOrder: t.order,
        isPublished: true,
        createdAt: null,
        updatedAt: null,
      }));

      return {
        id: c.id,
        subjectId: c.subjectId,
        name: c.title,
        slug: c.slug,
        description: c.description ?? null,
        displayOrder: c.order,
        isPublished: true,
        topics,
      };
    });

    return {
      subjectId: regSubject.id,
      subjectName: regSubject.title,
      subjectSlug: regSubject.slug,
      chapters,
    };
  } catch (err) {
    console.error("Error fetching subject curriculum:", err);
    return null;
  }
}
