import "../helpers/css-modules.js";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import katex from "katex";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { SheetBox } from "../../src/components/formula-sheet/types.js";
import { sheetChapters } from "../../src/components/formula-sheet/version.js";
import {
  getChapterFormulas,
  getChapterFormulaSheet,
} from "../../src/class 12/formula-resolver.js";
import { kineticsSheet } from "../../src/class 12/chemistry/chemical-kinetics/formula-sheet/data.js";
import { calculators } from "../../src/class 12/chemistry/chemical-kinetics/formulas/solver.js";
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
    const unauthoredChapter = getChapterFormulas("chemistry", "polymers");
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

describe("Formula sheets", () => {
  it("open only in chapters that have a sheet", () => {
    for (const { subject, slug } of sheetChapters())
      assert.ok(getChapterFormulaSheet(subject, slug), slug);
    assert.equal(getChapterFormulaSheet("physics", "solutions"), null);
  });

  for (const { slug, folder, file } of sheetChapters()) {
    it(`is complete and has its PDF: ${slug}`, async () => {
      const load = (name: string) =>
        import(pathToFileURL(path.resolve(folder, name)).href);
      const boxes = Object.values(await load("data.ts")).find(
        Array.isArray,
      ) as SheetBox[];
      for (const { title, formulas } of boxes) {
        assert.ok(formulas.length, title);
        const names = formulas.map(({ name }) => name);
        assert.equal(new Set(names).size, names.length, title);
        for (const { tex } of formulas)
          assert.doesNotThrow(() => katex.renderToString(tex), tex);
      }
      const { default: Sheet } = await load("index.tsx");
      const html = renderToStaticMarkup(createElement(Sheet, { print: true }));
      assert.ok(!/<svg[^>]*><\/svg>/.test(html), "a drawing is missing");
      for (const { title } of boxes)
        assert.ok(html.includes(title.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")), title);
      const help = "The sheet has changed. Run npm run sheet:pdf";
      assert.equal((await load("pdf.ts")).PDF_FILE, file, help);
      assert.ok(existsSync(`public/formula-sheets/${file}`), help);
    });
  }

  it("has every formula of the Chemical Kinetics calculators", () => {
    const plain = (tex: string) =>
      tex
        .replace(/\\(left|right|dfrac|frac|,|cdot)|[{}\s]/g, (part) =>
          part.endsWith("frac") ? "/" : "",
        )
        // The calculator takes entropy in J, the sheet in the unit of ΔH.
        .replaceAll("/1000", "")
        .replaceAll("1000", "")
        .replaceAll("2.303", "\\ln10");
    const sheet = kineticsSheet
      .flatMap(({ formulas }) => formulas.map(({ tex }) => plain(tex)))
      .join(" ; ");
    for (const [slug, fields] of Object.entries(calculators))
      for (const { equation } of fields)
        if (equation && equation !== "k=r")
          assert.ok(sheet.includes(plain(equation)), `${slug}: ${equation}`);
  });
});
