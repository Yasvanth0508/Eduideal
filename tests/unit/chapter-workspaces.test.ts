import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHAPTER_MODULES, modulesFor } from "../../src/features/subjects/components/chapter-workspace-grid.js";

describe("Chapter Workspaces & Modules Contract", () => {
  it("should define exactly 7 chapter study workspaces", () => {
    assert.equal(CHAPTER_MODULES.length, 7);
  });

  it("should include all 7 required chapter workspaces with correct slugs", () => {
    const expectedSlugs = [
      "learning-hub",
      "3d-models",
      "formula-studio",
      "notes",
      "practice-arena",
      "flash-cards",
      "study-planner",
    ];

    const actualSlugs = CHAPTER_MODULES.map((m) => m.slug);
    assert.deepEqual(actualSlugs, expectedSlugs);
  });

  it("should match user-requested module names", () => {
    const expectedTitles = [
      "Learning Hub",
      "3D Models",
      "Formula Studio",
      "Notes",
      "Practice Arena",
      "Flash Cards",
      "Study Planner",
    ];

    const actualTitles = CHAPTER_MODULES.map((m) => m.title);
    assert.deepEqual(actualTitles, expectedTitles);
  });

  it("should have no progress tracker and no separate quiz workspace", () => {
    for (const [subject, chapter] of [
      ["chemistry", "solutions"],
      ["physics", "current-electricity"],
      ["mathematics", "matrices"],
    ]) {
      const slugs = modulesFor(subject, chapter).map((m) => m.slug);
      assert.ok(!slugs.includes("progress"));
      assert.ok(!slugs.includes("quiz"));
    }
  });

  it("should provide description, colorful palette, and icon for every module without badges", () => {
    for (const mod of CHAPTER_MODULES) {
      assert.ok(mod.id, `Module missing id: ${mod.slug}`);
      assert.ok(mod.title, `Module missing title: ${mod.slug}`);
      assert.ok(
        mod.description && mod.description.length >= 15,
        `Module missing concise description: ${mod.slug}`
      );
      assert.ok(mod.icon, `Module missing icon: ${mod.slug}`);
      assert.ok(mod.color, `Module missing color config: ${mod.slug}`);
      assert.ok(mod.color.cardBg, `Module missing cardBg: ${mod.slug}`);
      assert.ok(mod.color.iconBg, `Module missing iconBg: ${mod.slug}`);
      assert.ok(mod.color.titleColor, `Module missing titleColor: ${mod.slug}`);
    }
  });
});
