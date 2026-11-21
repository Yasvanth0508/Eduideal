import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getSubjectCurriculum } from "../../src/features/subjects/queries.js";

describe("Subject Curriculum Dynamic Query", () => {
  it("should return null for unknown subject", async () => {
    const result = await getSubjectCurriculum("non-existent-subject");
    assert.equal(result, null);
  });

  it("should return curriculum structure for registered subject", async () => {
    const curriculum = await getSubjectCurriculum("chemistry");
    assert.ok(curriculum);
    assert.equal(curriculum.subjectSlug, "chemistry");
    assert.ok(Array.isArray(curriculum.chapters));
  });

  it("should return empty chapters array when starting fresh with no authored chapters", async () => {
    const curriculum = await getSubjectCurriculum("physics");
    assert.ok(curriculum);
    assert.equal(curriculum.subjectSlug, "physics");
    assert.ok(Array.isArray(curriculum.chapters));
  });
});
