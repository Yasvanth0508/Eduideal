import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getSubjectCurriculum } from "../../src/features/subjects/queries.js";

describe("Subject Curriculum Dynamic Query", () => {
  it("should return null for unknown subject", async () => {
    const result = await getSubjectCurriculum("non-existent-subject");
    assert.equal(result, null);
  });

  it("should return dynamic curriculum with chapters and topics for chemistry", async () => {
    const curriculum = await getSubjectCurriculum("chemistry");
    assert.ok(curriculum);
    assert.equal(curriculum.subjectSlug, "chemistry");
    assert.ok(curriculum.chapters.length >= 1);

    const solutionsChapter = curriculum.chapters.find(
      (c) => c.slug === "solutions" || c.id === "chem-c01"
    );
    assert.ok(solutionsChapter);
    assert.equal(solutionsChapter.name, "Solutions");
    assert.ok(solutionsChapter.topics.length >= 6);

    // Verify sequential topic order
    const firstTopic = solutionsChapter.topics[0];
    assert.equal(firstTopic.displayOrder, 1);
    assert.ok(firstTopic.name.length > 0);
    assert.ok(firstTopic.slug.length > 0);
  });

  it("should return chapters even if unauthored for physics", async () => {
    const curriculum = await getSubjectCurriculum("physics");
    assert.ok(curriculum);
    assert.equal(curriculum.subjectSlug, "physics");
    assert.ok(curriculum.chapters.length >= 1);

    const firstChapter = curriculum.chapters[0];
    assert.equal(firstChapter.name, "Electric Charges and Fields");
    assert.equal(firstChapter.topics.length, 0);
  });
});
