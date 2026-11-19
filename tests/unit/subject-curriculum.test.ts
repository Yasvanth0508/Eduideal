import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getSubjectCurriculum } from "../../src/features/subjects/queries.js";

describe("Subject Curriculum Dynamic Query", () => {
  it("should return null for unknown subject", async () => {
    const result = await getSubjectCurriculum("non-existent-subject");
    assert.equal(result, null);
  });

  it("should return 10 theory units for CBSE Class 12 chemistry syllabus", async () => {
    const curriculum = await getSubjectCurriculum("chemistry");
    assert.ok(curriculum);
    assert.equal(curriculum.subjectSlug, "chemistry");
    assert.equal(curriculum.chapters.length, 10);

    const solutionsChapter = curriculum.chapters.find((c) => c.slug === "solutions");
    assert.ok(solutionsChapter);
    assert.equal(solutionsChapter.name, "Solutions");
    assert.equal(solutionsChapter.displayOrder, 1);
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

  it("should categorize chemistry units into Physical, Inorganic, and Organic branches", async () => {
    const curriculum = await getSubjectCurriculum("chemistry");
    assert.ok(curriculum);

    const physicalUnits = curriculum.chapters.filter((c) => [1, 2, 3].includes(c.displayOrder));
    const inorganicUnits = curriculum.chapters.filter((c) => [4, 5].includes(c.displayOrder));
    const organicUnits = curriculum.chapters.filter((c) => [6, 7, 8, 9, 10].includes(c.displayOrder));

    assert.equal(physicalUnits.length, 3);
    assert.equal(inorganicUnits.length, 2);
    assert.equal(organicUnits.length, 5);

    assert.deepEqual(
      physicalUnits.map((u) => u.name),
      ["Solutions", "Electrochemistry", "Chemical Kinetics"]
    );
    assert.deepEqual(
      inorganicUnits.map((u) => u.name),
      ["d- and f-Block Elements", "Coordination Compounds"]
    );
    assert.deepEqual(
      organicUnits.map((u) => u.name),
      [
        "Haloalkanes and Haloarenes",
        "Alcohols, Phenols and Ethers",
        "Aldehydes, Ketones and Carboxylic Acids",
        "Amines",
        "Biomolecules",
      ]
    );
  });
});
