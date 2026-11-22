import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { FormulaStudioView } from "../../src/features/formula-studio/index.js";

describe("Formula Studio Architecture & Resolution Contract", () => {
  it("should export FormulaStudioView as a React function component", () => {
    assert.equal(typeof FormulaStudioView, "function");
  });

  it("should resolve authored formulas for Chemical Kinetics", () => {
    const formulas = getChapterFormulas("chemistry", "chemical-kinetics");
    assert.ok(Array.isArray(formulas), "Formulas must be an array");
    assert.ok(formulas.length >= 1, "Must have at least one formula");

    const averageRate = formulas.find((f) => f.slug === "average-rate");
    assert.ok(averageRate, "average-rate formula must exist");
    assert.equal(averageRate.title, "Average Rate of Reaction");
    assert.ok(
      typeof averageRate.component === "function" ||
      typeof averageRate.component === "object",
      "average-rate component must be a valid component"
    );

    const freeEnergy = formulas.find((f) => f.slug === "free-energy-catalyst");
    assert.ok(freeEnergy, "free-energy-catalyst formula must exist");
    assert.ok(
      typeof freeEnergy.component === "function" ||
      typeof freeEnergy.component === "object",
      "free-energy-catalyst component must be a valid component"
    );
  });

  it("should return an empty array for unauthored chapters or subjects without throwing", () => {
    const unauthoredChapter = getChapterFormulas("chemistry", "solutions");
    assert.deepEqual(unauthoredChapter, []);

    const unknownSubject = getChapterFormulas("physics", "chemical-kinetics");
    assert.deepEqual(unknownSubject, []);
  });

  it("should handle case-insensitive and trimmed parameters properly", () => {
    const formulas = getChapterFormulas("  CHEMISTRY  ", "  chemical-kinetics  ");
    assert.ok(formulas.length >= 1);
    const averageRate = formulas.find((f) => f.slug === "average-rate");
    assert.ok(averageRate);
  });
});
