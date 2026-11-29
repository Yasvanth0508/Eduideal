import {
  SubjectMetadata,
  ChapterMetadata,
  TopicMetadata,
  TopicContent,
} from "@/types/content";
import {
  subjectMetadataSchema,
  chapterMetadataSchema,
  topicMetadataSchema,
  topicContentSchema,
} from "@/lib/validation/content-schema";
import { chemistryChapters } from "@/class 12/chemistry/chapters";
import { physicsChapters } from "@/class 12/physics/chapters";
import { mathematicsChapters } from "@/class 12/mathematics/chapters";

export type TopicLoader = () => Promise<TopicContent> | TopicContent;

export class ContentRegistry {
  private subjectsById = new Map<string, SubjectMetadata>();
  private subjectsBySlug = new Map<string, string>(); // slug -> id

  private chaptersById = new Map<string, ChapterMetadata>();
  private chaptersBySlug = new Map<string, string>(); // "subjectSlug/chapterSlug" -> id

  private topicsById = new Map<string, TopicMetadata>();
  private topicsBySlug = new Map<string, string>(); // "subjectSlug/chapterSlug/topicSlug" -> id

  private topicLoaders = new Map<string, TopicLoader>();

  /**
   * Registers a subject in the registry after validating against the schema.
   */
  public registerSubject(subject: SubjectMetadata): void {
    const validated = subjectMetadataSchema.parse(subject);
    this.subjectsById.set(validated.id, validated);
    this.subjectsBySlug.set(validated.slug.toLowerCase(), validated.id);
  }

  /**
   * Registers a chapter in the registry after validating against the schema.
   */
  public registerChapter(chapter: ChapterMetadata): void {
    const validated = chapterMetadataSchema.parse(chapter);
    this.chaptersById.set(validated.id, validated);

    const subject = this.subjectsById.get(validated.subjectId);
    const subjectSlug = subject ? subject.slug.toLowerCase() : validated.subjectId.toLowerCase();
    const key = `${subjectSlug}/${validated.slug.toLowerCase()}`;
    this.chaptersBySlug.set(key, validated.id);
  }

  /**
   * Registers a topic and its content loader module into the registry.
   */
  
  /**
   * Registers an alias slug pointing to an existing chapter ID without duplicating chapter in the list.
   */
  public registerChapterAlias(
    subjectSlug: string,
    aliasChapterSlug: string,
    targetChapterId: string
  ): void {
    const key = `${subjectSlug.toLowerCase()}/${aliasChapterSlug.toLowerCase()}`;
    this.chaptersBySlug.set(key, targetChapterId);
  }

  /**
   * Registers an alias slug pointing to an existing topic ID without duplicating topic in the list.
   */
  public registerTopicAlias(
    subjectSlug: string,
    chapterSlug: string,
    aliasTopicSlug: string,
    targetTopicId: string
  ): void {
    const key = `${subjectSlug.toLowerCase()}/${chapterSlug.toLowerCase()}/${aliasTopicSlug.toLowerCase()}`;
    this.topicsBySlug.set(key, targetTopicId);
  }
  public registerTopic(
    metadata: TopicMetadata,
    loader?: TopicLoader
  ): void {
    const validatedMeta = topicMetadataSchema.parse(metadata);
    this.topicsById.set(validatedMeta.id, validatedMeta);

    const subject = this.subjectsById.get(validatedMeta.subjectId);
    const chapter = this.chaptersById.get(validatedMeta.chapterId);

    const subjectSlug = subject ? subject.slug.toLowerCase() : validatedMeta.subjectId.toLowerCase();
    const chapterSlug = chapter ? chapter.slug.toLowerCase() : validatedMeta.chapterId.toLowerCase();
    const key = `${subjectSlug}/${chapterSlug}/${validatedMeta.slug.toLowerCase()}`;
    this.topicsBySlug.set(key, validatedMeta.id);

    if (loader) {
      this.topicLoaders.set(validatedMeta.id, loader);
    }
  }

  // --- Lookups ---

  public getSubject(idOrSlug: string): SubjectMetadata | null {
    if (!idOrSlug) return null;
    const direct = this.subjectsById.get(idOrSlug);
    if (direct) return direct;

    const bySlugId = this.subjectsBySlug.get(idOrSlug.toLowerCase());
    if (bySlugId) return this.subjectsById.get(bySlugId) || null;

    return null;
  }

  public getAllSubjects(): SubjectMetadata[] {
    return Array.from(this.subjectsById.values());
  }

  public getChapterById(chapterId: string): ChapterMetadata | null {
    if (!chapterId) return null;
    return this.chaptersById.get(chapterId) || null;
  }

  public getChapter(subjectSlug: string, chapterSlug: string): ChapterMetadata | null {
    if (!subjectSlug || !chapterSlug) return null;
    const key = `${subjectSlug.toLowerCase()}/${chapterSlug.toLowerCase()}`;
    const chapterId = this.chaptersBySlug.get(key);
    if (!chapterId) return null;
    return this.chaptersById.get(chapterId) || null;
  }

  public getChaptersBySubject(subjectIdOrSlug: string): ChapterMetadata[] {
    const subject = this.getSubject(subjectIdOrSlug);
    if (!subject) return [];
    return Array.from(this.chaptersById.values())
      .filter((c) => c.subjectId === subject.id)
      .sort((a, b) => a.order - b.order);
  }

  public getTopicMetadata(topicId: string): TopicMetadata | null {
    if (!topicId) return null;
    return this.topicsById.get(topicId) || null;
  }

  public getTopicMetadataBySlug(
    subjectSlug: string,
    chapterSlug: string,
    topicSlug: string
  ): TopicMetadata | null {
    if (!subjectSlug || !chapterSlug || !topicSlug) return null;
    const key = `${subjectSlug.toLowerCase()}/${chapterSlug.toLowerCase()}/${topicSlug.toLowerCase()}`;
    const topicId = this.topicsBySlug.get(key);
    if (!topicId) return null;
    return this.topicsById.get(topicId) || null;
  }

  public getTopicsByChapter(chapterId: string): TopicMetadata[] {
    if (!chapterId) return [];
    const chapter = this.chaptersById.get(chapterId);
    if (chapter && chapter.topicIds && chapter.topicIds.length > 0) {
      return chapter.topicIds
        .map((id) => this.topicsById.get(id))
        .filter((t): t is TopicMetadata => Boolean(t));
    }
    return Array.from(this.topicsById.values())
      .filter((t) => t.chapterId === chapterId)
      .sort((a, b) => a.order - b.order);
  }

  public hasTopic(topicId: string): boolean {
    return this.topicsById.has(topicId);
  }

  public hasChapter(chapterId: string): boolean {
    return this.chaptersById.has(chapterId);
  }

  /**
   * Resolves full topic content document by stable topic ID.
   * Validates the loaded content against the topicContentSchema.
   * Returns null if unauthored or not found.
   */
  public async getTopicContent(topicId: string): Promise<TopicContent | null> {
    if (!topicId) return null;
    const loader = this.topicLoaders.get(topicId);
    if (!loader) {
      // If metadata exists but no loader/blocks authored, return topic content with empty blocks
      const meta = this.topicsById.get(topicId);
      if (meta) {
        return {
          metadata: meta,
          blocks: [],
        };
      }
      return null;
    }

    const raw = await loader();
    const validated = topicContentSchema.parse(raw);
    return validated;
  }

  /**
   * Resolves full topic content document by URL slugs.
   */
  public async getTopicContentBySlug(
    subjectSlug: string,
    chapterSlug: string,
    topicSlug: string
  ): Promise<TopicContent | null> {
    const meta = this.getTopicMetadataBySlug(subjectSlug, chapterSlug, topicSlug);
    if (!meta) return null;
    return this.getTopicContent(meta.id);
  }

  /**
   * Checks if a topic has authored content blocks (is not empty).
   */
  public async isTopicAuthored(topicId: string): Promise<boolean> {
    const content = await this.getTopicContent(topicId);
    return Boolean(content && content.blocks && content.blocks.length > 0);
  }

  /**
   * Checks if a chapter has any authored topics.
   */
  public async isChapterAuthored(chapterId: string): Promise<boolean> {
    const chapter = this.getChapterById(chapterId);
    if (!chapter || !chapter.topicIds || chapter.topicIds.length === 0) {
      return false;
    }
    const authoredChecks = await Promise.all(
      chapter.topicIds.map((id) => this.isTopicAuthored(id))
    );
    return authoredChecks.some(Boolean);
  }

  /**
   * Reset registry (used primarily in test suites).
   */
  public clear(): void {
    this.subjectsById.clear();
    this.subjectsBySlug.clear();
    this.chaptersById.clear();
    this.chaptersBySlug.clear();
    this.topicsById.clear();
    this.topicsBySlug.clear();
    this.topicLoaders.clear();
  }
}

// Global singleton instance with curriculum registered from src/class 12/
export const contentRegistry = new ContentRegistry();

const SUBJECTS = [
  { id: "chemistry", slug: "chemistry", title: "Class 12 Chemistry", chapters: chemistryChapters },
  { id: "physics", slug: "physics", title: "Class 12 Physics", chapters: physicsChapters },
  { id: "mathematics", slug: "mathematics", title: "Class 12 Mathematics", chapters: mathematicsChapters },
] as const;

for (const sub of SUBJECTS) {
  contentRegistry.registerSubject({
    id: sub.id,
    slug: sub.slug,
    title: sub.title,
    grade: 12,
    chapterIds: sub.chapters.map((c) => c.id),
  });

  for (const ch of sub.chapters) {
    contentRegistry.registerChapter({
      id: ch.id,
      subjectId: sub.id,
      slug: ch.slug,
      title: ch.title,
      order: ch.order,
      description: ch.description,
      topicIds: (ch.topics || []).map((t) => t.id),
    });

    for (const t of ch.topics || []) {
      contentRegistry.registerTopic({
        id: t.id,
        chapterId: ch.id,
        subjectId: sub.id,
        slug: t.slug,
        title: t.title,
        order: t.order,
        description: t.description,
      });
    }
  }
}

// Aliases for compatibility
contentRegistry.registerChapterAlias(
  "chemistry",
  "unit-1-solutions",
  "chem-c01"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "unit-3-chemical-kinetics",
  "chem-c03"
);
contentRegistry.registerTopicAlias(
  "chemistry",
  "chemical-kinetics",
  "pseudo-first-order-reactionstemperature-dependence-arrhenius-equation-and-activation-energy",
  "chem-c03-t06"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "d-f-block-elements",
  "chem-c04"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "unit-4-d-and-f-block-elements",
  "chem-c04"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "aldehydes-ketones-and-carboxylic-acids",
  "chem-c08"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "unit-8-aldehydes-ketones-and-carboxylic-acids",
  "chem-c08"
);
contentRegistry.registerChapterAlias(
  "chemistry",
  "unit-8-aldehydes-ketones-acids",
  "chem-c08"
);
contentRegistry.registerTopicAlias(
  "chemistry",
  "aldehydes-ketones-acids",
  "integrated-problem-solving-identification-of-unknown-compounds",
  "chem-c08-t10"
);
contentRegistry.registerTopicAlias(
  "chemistry",
  "aldehydes-ketones-and-carboxylic-acids",
  "integrated-problem-solving-identification-of-unknown-compounds",
  "chem-c08-t10"
);
