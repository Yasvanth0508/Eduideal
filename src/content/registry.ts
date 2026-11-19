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

// Global singleton instance with default curriculum registered
export const contentRegistry = new ContentRegistry();

// Initialize default subjects and chapters (with empty topicIds)
contentRegistry.registerSubject({
  id: "physics",
  slug: "physics",
  title: "Class 12 Physics",
  description: "Senior secondary Physics covering electrostatics, magnetism, optics, and modern physics.",
  grade: 12,
  chapterIds: ["phy-c01"],
});

contentRegistry.registerChapter({
  id: "phy-c01",
  subjectId: "physics",
  slug: "chapter-01",
  title: "Electric Charges and Fields",
  order: 1,
  description: "Study of electric charges, Coulomb's law, electric field lines, and Gauss's law.",
  topicIds: [], // Empty: unauthored
});

contentRegistry.registerSubject({
  id: "chemistry",
  slug: "chemistry",
  title: "Class 12 Chemistry",
  description: "Senior secondary Chemistry covering physical, organic, and inorganic chemistry.",
  grade: 12,
  chapterIds: [
    "chem-c01",
    "chem-c02",
    "chem-c03",
    "chem-c04",
    "chem-c05",
    "chem-c06",
    "chem-c07",
    "chem-c08",
    "chem-c09",
    "chem-c10",
  ],
});

contentRegistry.registerChapter({
  id: "chem-c01",
  subjectId: "chemistry",
  slug: "solutions",
  title: "Solutions",
  order: 1,
  description: "Colligative properties, Raoult's law, ideal and non-ideal solutions. (Weightage: 7 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-01", "chem-c01");

contentRegistry.registerChapter({
  id: "chem-c02",
  subjectId: "chemistry",
  slug: "electrochemistry",
  title: "Electrochemistry",
  order: 2,
  description: "Nernst equation, conductance, electrolytic and galvanic cells, corrosion. (Weightage: 9 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-02", "chem-c02");

contentRegistry.registerChapter({
  id: "chem-c03",
  subjectId: "chemistry",
  slug: "chemical-kinetics",
  title: "Chemical Kinetics",
  order: 3,
  description: "Rate of reaction, order and molecularity, Arrhenius equation. (Weightage: 7 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-03", "chem-c03");

contentRegistry.registerChapter({
  id: "chem-c04",
  subjectId: "chemistry",
  slug: "d-and-f-block-elements",
  title: "d- and f-Block Elements",
  order: 4,
  description: "Transition elements, lanthanoid contraction, properties of KMnO4 and K2Cr2O7. (Weightage: 7 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-04", "chem-c04");

contentRegistry.registerChapter({
  id: "chem-c05",
  subjectId: "chemistry",
  slug: "coordination-compounds",
  title: "Coordination Compounds",
  order: 5,
  description: "Ligands, coordination number, VBT, CFT, isomerism. (Weightage: 7 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-05", "chem-c05");

contentRegistry.registerChapter({
  id: "chem-c06",
  subjectId: "chemistry",
  slug: "haloalkanes-and-haloarenes",
  title: "Haloalkanes and Haloarenes",
  order: 6,
  description: "SN1 and SN2 mechanisms, elimination reactions, polyhalogen compounds. (Weightage: 6 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-06", "chem-c06");

contentRegistry.registerChapter({
  id: "chem-c07",
  subjectId: "chemistry",
  slug: "alcohols-phenols-and-ethers",
  title: "Alcohols, Phenols and Ethers",
  order: 7,
  description: "Lucas test, Williamson synthesis, Reimer-Tiemann reaction. (Weightage: 6 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-07", "chem-c07");

contentRegistry.registerChapter({
  id: "chem-c08",
  subjectId: "chemistry",
  slug: "aldehydes-ketones-and-carboxylic-acids",
  title: "Aldehydes, Ketones and Carboxylic Acids",
  order: 8,
  description: "Aldol and Cannizzaro reactions, nucleophilic addition mechanisms. (Weightage: 8 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-08", "chem-c08");

contentRegistry.registerChapter({
  id: "chem-c09",
  subjectId: "chemistry",
  slug: "amines",
  title: "Amines",
  order: 9,
  description: "Basicity, Hinsberg test, diazotisation, Hofmann bromamide reaction. (Weightage: 6 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-09", "chem-c09");

contentRegistry.registerChapter({
  id: "chem-c10",
  subjectId: "chemistry",
  slug: "biomolecules",
  title: "Biomolecules",
  order: 10,
  description: "Carbohydrates, proteins, enzymes, vitamins, DNA and RNA. (Weightage: 7 Marks)",
  topicIds: [],
});
contentRegistry.registerChapterAlias("chemistry", "chapter-10", "chem-c10");

contentRegistry.registerSubject({
  id: "mathematics",
  slug: "mathematics",
  title: "Class 12 Mathematics",
  description: "Senior secondary Mathematics covering calculus, algebra, vectors, and probability.",
  grade: 12,
  chapterIds: ["math-c01"],
});

contentRegistry.registerChapter({
  id: "math-c01",
  subjectId: "mathematics",
  slug: "chapter-01",
  title: "Relations and Functions",
  order: 1,
  description: "Types of relations, one-one and onto functions, and inverse trigonometric functions.",
  topicIds: [], // Empty: unauthored
});
