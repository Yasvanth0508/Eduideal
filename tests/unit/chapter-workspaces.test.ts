import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHAPTER_MODULES } from "../../src/features/subjects/components/chapter-workspace-grid.js";

describe("Chapter Workspaces & Modules Contract", () => {
  it("should define exactly 8 chapter study workspaces", () => {
    assert.equal(CHAPTER_MODULES.length, 8);
  });

  it("should include all 8 required chapter workspaces with correct slugs", () => {
    const expectedSlugs = [
      "learning-hub",
      "3d-models",
      "formula-studio",
      "notes",
      "practice-arena",
      "progress",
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
      "Progress",
      "Flash Cards",
      "Study Planner",
    ];

    const actualTitles = CHAPTER_MODULES.map((m) => m.title);
    assert.deepEqual(actualTitles, expectedTitles);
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
