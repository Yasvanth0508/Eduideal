import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { saveNoteSchema } from "../../src/features/notes/schemas.js";
import { topicNotes } from "../../src/lib/db/schema.js";

describe("Notes Feature Contract & Schemas", () => {
  it("should validate a valid note payload with topic (title) and content", () => {
    const payload = {
      topic: "Rate Law and Molecularity",
      content: "Elementary steps have molecularity equal to order. Slow step is RDS.",
      topicId: "chem-c03-t02",
    };

    const result = saveNoteSchema.safeParse(payload);
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.topic, "Rate Law and Molecularity");
      assert.equal(
        result.data.content,
        "Elementary steps have molecularity equal to order. Slow step is RDS."
      );
      assert.equal(result.data.topicId, "chem-c03-t02");
    }
  });

  it("should reject note if topic (title) is empty or only whitespace", () => {
    const result = saveNoteSchema.safeParse({
      topic: "   ",
      content: "Some valid note content",
    });

    assert.equal(result.success, false);
    if (!result.success) {
      assert.ok(
        result.error.issues.some((e) => e.path.includes("topic")),
        "Should produce error on topic field"
      );
    }
  });

  it("should reject note if content is empty or only whitespace", () => {
    const result = saveNoteSchema.safeParse({
      topic: "Valid Topic Title",
      content: "    ",
    });

    assert.equal(result.success, false);
    if (!result.success) {
      assert.ok(
        result.error.issues.some((e) => e.path.includes("content")),
        "Should produce error on content field"
      );
    }
  });

  it("should verify topicNotes database schema contains topic and content columns", () => {
    assert.ok(topicNotes.topic, "topicNotes must have topic column for Title");
    assert.ok(topicNotes.content, "topicNotes must have content column for Body");
    assert.ok(topicNotes.studentId, "topicNotes must have studentId column");
    assert.ok(topicNotes.topicId, "topicNotes must have topicId column");
  });

  it("should export common actions and query functions", async () => {
    const actions = await import("../../src/features/notes/actions.js");
    assert.equal(typeof actions.saveNoteAction, "function");
    assert.equal(typeof actions.deleteNoteAction, "function");
    assert.equal(typeof actions.getStudentNotesAction, "function");

    const queries = await import("../../src/features/notes/queries.js");
    assert.equal(typeof queries.saveTopicNote, "function");
    assert.equal(typeof queries.saveStudentNote, "function");
    assert.equal(typeof queries.deleteNoteById, "function");
    assert.equal(typeof queries.getStudentNotes, "function");
    assert.equal(typeof queries.enrichNoteWithContext, "function");
  });

  it("should correctly identify chapter and subject hierarchy for a note via enrichNoteWithContext", async () => {
    const { enrichNoteWithContext } = await import("../../src/features/notes/queries.js");

    const rawNote = {
      id: "note-123",
      studentId: "student-456",
      topicId: "chem-c03-t01",
      topic: "Formula for rate of reaction",
      content: "Rate = -d[R]/dt = +d[P]/dt",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const enriched = enrichNoteWithContext(rawNote);

    assert.equal(enriched.topicId, "chem-c03-t01");
    assert.equal(enriched.chapterId, "chem-c03");
    assert.equal(enriched.chapterName, "Chemical Kinetics");
    assert.equal(enriched.chapterSlug, "chemical-kinetics");
    assert.equal(enriched.subjectId, "chemistry");
    assert.equal(enriched.subjectName, "Class 12 Chemistry");
    assert.equal(enriched.subjectSlug, "chemistry");
  });

  it("should correctly resolve chapter context for notebook notes with unique suffixes", async () => {
    const { enrichNoteWithContext } = await import("../../src/features/notes/queries.js");

    const notebookNote = {
      id: "note-unique-999",
      studentId: "student-456",
      topicId: "chem-c03-t01__random-uuid-1234",
      topic: "Second note in Chapter",
      content: "This is a distinct note in the same chapter.",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const enriched = enrichNoteWithContext(notebookNote);

    assert.equal(enriched.chapterName, "Chemical Kinetics");
    assert.equal(enriched.chapterSlug, "chemical-kinetics");
    assert.equal(enriched.subjectSlug, "chemistry");
  });
});
