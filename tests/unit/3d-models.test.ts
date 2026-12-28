import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import { ThreeDModelsView } from "../../src/features/3d-models/index.js";
import type {
  Lab,
  ModelAbout,
} from "../../src/class 12/chemistry/electrochemistry/3d-models/stage.js";

/** Every mode named in a lesson link must be written in that model's file. */
function assertModesExist(
  chapter: string,
  links: Record<string, { slug: string; mode?: string }[]>,
) {
  for (const { slug, mode } of Object.values(links).flat()) {
    if (!mode) continue;
    const source = readFileSync(
      `src/class 12/chemistry/${chapter}/3d-models/${slug}.tsx`,
      "utf8",
    );
    // Some models reuse the experiments of another file.
    const shared = [
      ...source.matchAll(/from "(\.\.?\/[^"]*3d-models\/[\w-]+)"/g),
    ]
      .map(
        ([, path]) => `src/class 12/chemistry/${chapter}/3d-models/${path}.tsx`,
      )
      .filter((path) => existsSync(path))
      .map((path) => readFileSync(path, "utf8"));
    assert.ok(
      [source, ...shared].some((text) => text.includes(`"${mode}"`)),
      `${slug} has no mode ${mode}`,
    );
  }
}

describe("3D Models Architecture & Resolver Contract", () => {
  it("should export ThreeDModelsView as a React function component", () => {
    assert.equal(typeof ThreeDModelsView, "function");
  });

  it("should resolve authored 3D models for Aldehydes, Ketones and Carboxylic Acids", () => {
    const models = getChapter3DModels("chemistry", "aldehydes-ketones-acids");
    assert.ok(Array.isArray(models), "Models must be an array");
    assert.ok(models.length >= 1, "Expected at least 1 authored 3D model");

    const hasAldolModel = models.some((m) => m.slug === "aldol-condensation");
    assert.ok(
      hasAldolModel,
      "Expected aldol-condensation model to be resolved",
    );
  });

  it("should resolve models with alternative chapter slugs", () => {
    const longSlugModels = getChapter3DModels(
      "chemistry",
      "aldehydes-ketones-and-carboxylic-acids",
    );
    assert.ok(longSlugModels.length >= 1);

    const idModels = getChapter3DModels("chemistry", "chem-c08");
    assert.ok(idModels.length >= 1);
  });

  it("maps all eight Chemical Kinetics models", async () => {
    const { modelLinks } =
      await import("../../src/class 12/chemistry/chemical-kinetics/lesson.js");
    const models = getChapter3DModels("chemistry", "chemical-kinetics");
    const linked = new Set(
      Object.values(modelLinks)
        .flat()
        .map((link) => link.slug),
    );
    assert.equal(models.length, 8);
    assert.deepEqual(
      models.map((model) => model.slug).sort(),
      [...linked].sort(),
    );
    assert.equal(modelLinks["9.2"][0].slug, "energy-profile");
    assert.equal(modelLinks["9.3"][0].slug, "kinetic-energy");
    assert.equal(modelLinks["9.4"][0].mode, "activation");
    assert.equal(modelLinks["9.5"][0].mode, "threshold");
    assert.equal(modelLinks["10.5"][0].mode, "neg");
    assertModesExist("chemical-kinetics", modelLinks);
  });

  it("should open a registered model and mode from every Amines lesson link", async () => {
    const { modelLinks } =
      await import("../../src/class 12/chemistry/amines/lesson.js");
    const slugs = getChapter3DModels("chemistry", "amines").map((m) => m.slug);
    const linked = new Set(
      Object.values(modelLinks)
        .flat()
        .map((link) => link.slug),
    );
    assert.equal(slugs.length, 19);
    assert.deepEqual([...linked].sort(), [...slugs].sort());
    assertModesExist("amines", modelLinks);
  });

  it("should return empty array for unauthored chapters or subjects", () => {
    const unauthoredChapter = getChapter3DModels("chemistry", "polymers");
    assert.deepEqual(unauthoredChapter, []);

    const unknownSubject = getChapter3DModels(
      "physics",
      "aldehydes-ketones-acids",
    );
    assert.deepEqual(unknownSubject, []);
  });

  it("should guarantee every model has a title, category, and React component", () => {
    const models = getChapter3DModels("chemistry", "aldehydes-ketones-acids");
    for (const m of models) {
      assert.ok(m.slug, `Model missing slug: ${m.title}`);
      assert.ok(m.title, `Model missing title: ${m.slug}`);
      assert.ok(m.category, `Model missing category: ${m.slug}`);
      assert.ok(m.component, `Model missing component: ${m.slug}`);
    }
  });

  it("should open a registered model from every Electrochemistry lesson link", async () => {
    const { modelLinks } =
      await import("../../src/class 12/chemistry/electrochemistry/lesson.js");
    const slugs = getChapter3DModels("chemistry", "electrochemistry").map(
      (m) => m.slug,
    );
    const linked = new Set(Object.values(modelLinks).map((link) => link.slug));
    assert.equal(slugs.length, 14);
    assert.deepEqual([...linked].sort(), [...slugs].sort());
  });

  it("should open a registered model and mode from every Biomolecules lesson link", async () => {
    const { modelLinks } =
      await import("../../src/class 12/chemistry/biomolecules/lesson.js");
    const slugs = getChapter3DModels("chemistry", "biomolecules").map(
      (m) => m.slug,
    );
    const linked = new Set(Object.values(modelLinks).map((link) => link.slug));
    assert.equal(slugs.length, 14);
    assert.deepEqual([...linked].sort(), [...slugs].sort());
  });

  // Chapters whose lesson links live beside their models, with the expected model count.
  const LINKED: Record<string, number> = {
    "haloalkanes-haloarenes": 19,
    "alcohols-phenols-ethers": 23,
    "d-and-f-block-elements": 23,
    "coordination-compounds": 17,
    "aldehydes-ketones-acids": 24,
  };
  for (const [chapter, count] of Object.entries(LINKED)) {
    it(`opens a registered model, mode and poster from every organic chapter link: ${chapter}`, async () => {
      const { modelLinks } = await import(
        `../../src/class 12/chemistry/${chapter}/3d-models/links.js`
      );
      const models = getChapter3DModels("chemistry", chapter);
      const links = Object.values(
        modelLinks as Record<string, { slug: string; mode?: string }[]>,
      ).flat();
      assert.equal(models.length, count);
      assert.deepEqual(
        [...new Set(links.map(({ slug }) => slug))].sort(),
        models.map(({ slug }) => slug).sort(),
      );
      for (const { poster } of models) {
        assert.ok(existsSync(`public${poster}`), `missing ${poster}`);
      }
      assertModesExist(chapter, modelLinks);
    });
  }

  // The sidebar of a model explains each of its modes in simple and technical words.
  const EXPLAINED: Record<string, number> = {
    solutions: 9,
    electrochemistry: 14,
    "chemical-kinetics": 8,
    amines: 19,
    biomolecules: 14,
    ...LINKED,
  };
  for (const [chapter, count] of Object.entries(EXPLAINED)) {
    it(`names and explains every mode of every model: ${chapter}`, async () => {
      const folder = `../../src/class 12/chemistry/${chapter}/3d-models`;
      const { ABOUT } = (await import(`${folder}/about.js`)) as {
        ABOUT: Record<string, ModelAbout>;
      };
      const models = getChapter3DModels("chemistry", chapter);
      assert.equal(models.length, count);
      assert.deepEqual(
        Object.keys(ABOUT).sort(),
        models.map(({ slug }) => slug).sort(),
      );
      for (const { slug, title } of models) {
        assert.equal(title, ABOUT[slug].title);
        const { lab } = (await import(`${folder}/${slug}.js`)) as { lab: Lab };
        assert.deepEqual(
          Object.keys(ABOUT[slug].modes),
          lab.modes.map(({ id }) => id),
          `${slug}: modes and explanations differ`,
        );
        for (const [mode, text] of Object.entries(ABOUT[slug].modes)) {
          const where = `${slug}, ${mode}`;
          assert.ok(text.name.length > 3, `${where} has no name`);
          assert.ok(text.simple.length > 20, `${where} has no simple words`);
          assert.ok(
            text.technical.length > 20,
            `${where} has no technical words`,
          );
        }
      }
    });
  }
});
