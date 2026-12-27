import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import katex from "katex";
import { exercise61 } from "../../src/class 12/mathematics/application-of-derivatives/exercise-6-1.js";
import { formulaSheet } from "../../src/class 12/mathematics/application-of-derivatives/formula-sheet.js";
import {
  experiments,
  modes,
} from "../../src/class 12/mathematics/application-of-derivatives/formulas.js";
import notes from "../../src/class 12/mathematics/application-of-derivatives/notes.js";
import { modelLinks } from "../../src/class 12/mathematics/application-of-derivatives/3d-models/links.js";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import { getTopicPageComponent } from "../../src/class 12/topic-resolver.js";
import { modulesFor } from "../../src/features/subjects/components/chapter-workspace-grid.js";

const slug = "application-of-derivatives";
const { questions } = exercise61;
const PI = Math.PI;
const typeset = (tex: string) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: true });
/** Every $maths$ and $$maths$$ of a text. */
const maths = (text: string) =>
  [...text.matchAll(/\$\$(.+?)\$\$|\$([^$]+)\$/g)].map((m) => m[1] ?? m[2]);
/** Slope of a function, worked out with two near points. */
const slope = (f: (x: number) => number, x: number, d = 1e-5) =>
  (f(x + d) - f(x - d)) / (2 * d);
const near = (value: number, wanted: number) =>
  assert.ok(
    Math.abs(value - wanted) <= 1e-5 * Math.max(1, Math.abs(wanted)),
    `${value} is not ${wanted}`,
  );

describe("Mathematics: Exercise 6.1", () => {
  it("has all 18 questions, each solved in three to six steps", () => {
    assert.deepEqual(
      questions.map(({ n }) => n),
      Array.from({ length: 18 }, (_, i) => i + 1),
    );
    for (const { n, steps } of questions)
      assert.ok(steps.length >= 3 && steps.length <= 6, `Question ${n}`);
  });
  it("typesets every formula", () => {
    const texts = [
      notes,
      ...questions.flatMap(({ ask, answer, options = [], steps }) => [
        ask,
        answer,
        ...options,
        ...steps.map(({ text }) => text),
      ]),
    ];
    for (const tex of [
      ...texts.flatMap(maths),
      ...formulaSheet.flatMap(({ formulas }) => formulas.map((f) => f.tex)),
      ...experiments.map(({ formula }) => formula),
    ])
      assert.doesNotThrow(() => typeset(tex), tex);
  });
  it("keeps every large formula on its own line", () => {
    for (const { n, steps } of questions)
      for (const { text } of steps)
        for (const line of text.split("\n"))
          if (line.includes("$$"))
            assert.match(line, /^\$\$[^$]+\$\$$/, `Question ${n}`);
  });
  it("agrees with the answers worked out from small steps of time", () => {
    const area = (r: number) => PI * r * r;
    const ball = (r: number) => (4 / 3) * PI * r ** 3;
    near(slope(area, 3), 6 * PI);
    near(slope(area, 4), 8 * PI);
    near(
      slope((t) => 6 * Math.cbrt(12 ** 3 + 8 * t) ** 2, 0),
      8 / 3,
    );
    near(
      slope((t) => area(10 + 3 * t), 0),
      60 * PI,
    );
    near(
      slope((t) => (10 + 3 * t) ** 3, 0),
      900,
    );
    near(
      slope((t) => area(8 + 5 * t), 0),
      80 * PI,
    );
    near(
      slope((t) => 2 * PI * (4 + 0.7 * t), 0),
      1.4 * PI,
    );
    near(
      slope((t) => 2 * (8 - 5 * t + 6 + 4 * t), 0),
      -2,
    );
    near(
      slope((t) => (8 - 5 * t) * (6 + 4 * t), 0),
      2,
    );
    near(
      slope((t) => Math.cbrt((3 * (ball(15) + 900 * t)) / (4 * PI)), 0),
      1 / PI,
    );
    near(slope(ball, 10), 400 * PI);
    // Ladder in centimetres.
    near(
      slope((t) => Math.sqrt(500 ** 2 - (400 + 2 * t) ** 2), 0),
      -8 / 3,
    );
    for (const x of [4, -4])
      near(
        slope((u) => (u ** 3 + 2) / 6, x),
        8,
      );
    near((4 ** 3 + 2) / 6, 11);
    near(((-4) ** 3 + 2) / 6, -31 / 3);
    near(
      slope((t) => ball(1 + t / 2), 0),
      2 * PI,
    );
    for (const x of [0, 1, 2.5])
      near(
        slope((u) => ball(0.75 * (2 * u + 1)), x),
        (27 / 8) * PI * (2 * x + 1) ** 2,
      );
    near(
      slope((t) => Math.cbrt((12 * PI * 4 ** 3 + 12 * t) / (12 * PI)), 0),
      1 / (48 * PI),
    );
    near(
      slope((x) => 0.007 * x ** 3 - 0.003 * x ** 2 + 15 * x + 4000, 17),
      20.967,
    );
    near(
      slope((x) => 13 * x * x + 26 * x + 15, 7),
      208,
    );
    near(slope(area, 6), 12 * PI);
    near(
      slope((x) => 3 * x * x + 36 * x + 5, 15),
      126,
    );
  });
  it("draws every picture over the whole slider without a broken number", () => {
    for (const { n, story, steps } of questions) {
      const { min, max } = story.control;
      for (const { at } of steps)
        if (at !== undefined)
          assert.ok(at >= min && at <= max, `Question ${n}: ${at}`);
      for (let i = 0; i <= 10; i++) {
        const v = min + ((max - min) * i) / 10;
        assert.doesNotMatch(
          JSON.stringify(story.readouts(v)),
          /NaN|Infinity|∞/,
          `Question ${n}`,
        );
        if (!story.scene) continue;
        const html = renderToStaticMarkup(
          React.createElement(
            "svg",
            null,
            React.createElement(story.scene, { v }),
          ),
        );
        assert.doesNotMatch(
          html,
          /NaN|Infinity|undefined/,
          `Question ${n} at ${v}`,
        );
      }
      assert.ok(story.scene || story.model, `Question ${n} has a picture`);
    }
  });
  it("solves each calculator for every letter", () => {
    for (const { slug: name } of experiments)
      for (const { target, fields } of modes[name]) {
        const values = Object.fromEntries(
          fields.map((entry) => [entry.name, entry.initial]),
        );
        const result = target.compute!(
          values as unknown as Record<string, number>,
        );
        const wanted = Number(target.initial);
        assert.ok(
          Math.abs(result - wanted) <= 0.012 * Math.abs(wanted),
          `${name}, ${target.name}: ${result} is not ${wanted}`,
        );
      }
  });
  it("is connected to the mathematics modules", () => {
    const names = modulesFor("mathematics").map((m) => m.slug);
    for (const name of [
      "learning-hub",
      "exercises",
      "formula-studio",
      "formula-sheet",
      "3d-models",
    ])
      assert.ok(names.includes(name));
    assert.equal(modulesFor("physics").length, 8);
    assert.ok(
      getTopicPageComponent(
        "mathematics",
        slug,
        "rate-of-change-of-quantities",
      ),
    );
    const formulas = getChapterFormulas("mathematics", slug).map((f) => f.slug);
    for (const { formulas: list } of formulaSheet)
      for (const { studio, name } of list)
        if (studio) assert.ok(formulas.includes(studio), name);
    const models = getChapter3DModels("mathematics", slug);
    for (const { slug: model } of Object.values(modelLinks).flat())
      assert.ok(
        models.some((m) => m.slug === model),
        model,
      );
    for (const { poster } of models)
      assert.ok(existsSync(`public${poster}`), poster);
  });
});
