import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import katex from "katex";
import { mathsChapters } from "../../src/class 12/mathematics/shared/chapters.js";
import { partsOf } from "../../src/class 12/mathematics/shared/exercises.js";
import { mathematicsChapters } from "../../src/class 12/mathematics/chapters.js";
import * as derivatives from "../../src/class 12/mathematics/application-of-derivatives/formulas.js";
import derivativesNotes from "../../src/class 12/mathematics/application-of-derivatives/notes.js";
import { modelLinks as derivativesModels } from "../../src/class 12/mathematics/application-of-derivatives/3d-models/links.js";
import * as integrals from "../../src/class 12/mathematics/application-of-integrals/formulas.js";
import integralsNotes from "../../src/class 12/mathematics/application-of-integrals/notes.js";
import { modelLinks as integralsModels } from "../../src/class 12/mathematics/application-of-integrals/3d-models/links.js";
import * as geometry from "../../src/class 12/mathematics/three-dimensional-geometry/formulas.js";
import geometryNotes from "../../src/class 12/mathematics/three-dimensional-geometry/notes.js";
import { modelLinks as geometryModels } from "../../src/class 12/mathematics/three-dimensional-geometry/3d-models/links.js";
import * as programming from "../../src/class 12/mathematics/linear-programming/formulas.js";
import programmingNotes from "../../src/class 12/mathematics/linear-programming/notes.js";
import { modelLinks as programmingModels } from "../../src/class 12/mathematics/linear-programming/3d-models/links.js";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import { getTopicPageComponent } from "../../src/class 12/topic-resolver.js";
import { modulesFor } from "../../src/features/subjects/components/chapter-workspace-grid.js";

const lessons: Record<
  string,
  {
    notes: string;
    studio: Pick<typeof derivatives, "experiments" | "modes">;
    links: typeof derivativesModels;
    /** Questions of each exercise in the book. */
    counts: number[];
  }
> = {
  "application-of-derivatives": {
    notes: derivativesNotes,
    studio: derivatives,
    links: derivativesModels,
    counts: [18, 19, 29, 16],
  },
  "application-of-integrals": {
    notes: integralsNotes,
    studio: integrals,
    links: integralsModels,
    counts: [4, 5],
  },
  "three-dimensional-geometry": {
    notes: geometryNotes,
    studio: geometry,
    links: geometryModels,
    counts: [5, 15, 5],
  },
  "linear-programming": {
    notes: programmingNotes,
    studio: programming,
    links: programmingModels,
    counts: [10],
  },
};
const typeset = (tex: string) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: true });
/** Every $maths$ and $$maths$$ of a text. */
const maths = (text: string) =>
  [...text.matchAll(/\$\$(.+?)\$\$|\$([^$]+)\$/g)].map((m) => m[1] ?? m[2]);
/** Reads "−39", "2√3/9", "5/4", "2π" and "1/e". */
const valueOf = (text: string) => {
  const part = (s: string) => {
    const [, digits, root, letter] = /^(\d*\.?\d*)(?:√(\d+))?([πe]?)$/.exec(s)!;
    return (
      Number(digits || 1) *
      Math.sqrt(Number(root ?? 1)) *
      (letter === "π" ? Math.PI : letter === "e" ? Math.E : 1)
    );
  };
  const minus = text.startsWith("−") ? -1 : 1;
  const [top, below = "1"] = text.replace("−", "").split("/");
  return (minus * part(top)) / part(below);
};

for (const { slug, exercises } of mathsChapters) {
  const { notes, studio, links, counts } = lessons[slug];
  const questions = exercises.flatMap(({ title, questions: list }) =>
    list.map((question) => ({
      at: `${title}, question ${question.n}`,
      question,
      parts: partsOf(question),
    })),
  );
  const steps = questions.flatMap(({ at, parts }) =>
    parts.flatMap(({ ways, label = "" }) =>
      ways.flatMap((way) =>
        way.steps.map((step) => ({
          ...step,
          at: step.at,
          place: `${at} ${label}`,
        })),
      ),
    ),
  );

  describe(`Mathematics: ${slug}`, () => {
    it("has all questions of the book, with one or two approaches", () => {
      assert.deepEqual(
        exercises.map((exercise) => exercise.questions.length),
        counts,
      );
      for (const { questions: list } of exercises)
        assert.deepEqual(
          list.map(({ n }) => n),
          list.map((_, i) => i + 1),
        );
      for (const { at, parts } of questions)
        for (const { ways } of parts) {
          assert.ok(ways.length === 1 || ways.length === 2, at);
          for (const way of ways)
            assert.ok(way.steps.length >= 2 && way.steps.length <= 6, at);
        }
    });
    it("typesets every formula", () => {
      const texts = [
        notes,
        ...steps.map(({ text }) => text),
        ...questions.flatMap(({ question, parts }) => [
          question.ask,
          ...(question.options ?? []),
          ...parts.flatMap(({ ask = "", answer, ways }) => [
            ask,
            answer,
            ...ways.map(({ idea }) => idea),
          ]),
        ]),
      ];
      const sheets = exercises.flatMap(({ sheet }) => sheet);
      for (const tex of [
        ...texts.flatMap(maths),
        ...sheets.flatMap(({ formulas }) => formulas.map((f) => f.tex)),
        ...studio.experiments.map(({ formula }) => formula),
      ])
        assert.doesNotThrow(() => typeset(tex), tex);
      for (const text of texts)
        assert.equal(text.split("$").length % 2, 1, `Open $ in: ${text}`);
    });
    it("keeps every large formula on its own line", () => {
      for (const { text, place } of steps)
        for (const line of text.split("\n"))
          if (line.includes("$$")) assert.match(line, /^\$\$[^$]+\$\$$/, place);
    });
    it("draws every picture over the whole slider without a broken number", () => {
      for (const { at: place, parts } of questions)
        for (const { story, solid, ways } of parts) {
          const { min, max } = story.control;
          for (const { at } of ways.flatMap((way) => way.steps))
            if (at !== undefined)
              assert.ok(at >= min && at <= max, `${place}: ${at}`);
          assert.ok(story.scene, `${place} has a 2D frame`);
          assert.ok(!solid || solid.model, `${place} has a 3D model`);
          for (let i = 0; i <= 10; i++) {
            const v = min + ((max - min) * i) / 10;
            assert.doesNotMatch(
              JSON.stringify(story.readouts(v)),
              /NaN|Infinity|∞/,
              place,
            );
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
              `${place}, ${v}`,
            );
          }
        }
    });
    it("draws exact slopes and turning points", () => {
      for (const { at: place, parts } of questions)
        for (const { story } of parts) {
          if (!story.curve) continue;
          const { f, d, range, turns } = story.curve;
          const [low, high] = range;
          const near = (x: number) =>
            turns.some((t) => Math.abs(t.x - x) < 0.05);
          for (let i = 1; i < 60; i++) {
            const x = low + ((high - low) * i) / 60;
            const step = 1e-6;
            const slope = (f(x + step) - f(x - step)) / (2 * step);
            if (near(x) || !Number.isFinite(slope) || Math.abs(slope) > 1e4)
              continue;
            assert.ok(
              Math.abs(slope - d(x)) <= 2e-3 * Math.max(1, Math.abs(slope)),
              `${place}: slope at ${x} is ${slope}, not ${d(x)}`,
            );
          }
          for (const { x, kind, tag } of turns) {
            if (kind === "hole") continue;
            const inside = x > low && x < high;
            if (inside && Number.isFinite(d(x)))
              assert.ok(Math.abs(d(x)) < 1e-9, `${place}: f′(${x})`);
            const shown = tag && /[−\d√].*$/.exec(tag)?.[0];
            if (shown)
              assert.ok(
                Math.abs(valueOf(shown) - f(x)) < 1e-9,
                `${place}: ${tag}, but f(${x}) = ${f(x)}`,
              );
          }
        }
    });
    it("measures exact areas", () => {
      for (const { at: place, parts } of questions)
        for (const { story } of parts) {
          if (!story.area) continue;
          const { f, range, upTo } = story.area;
          const [from, to] = range;
          for (const v of [from + (to - from) * 0.37, to]) {
            const n = 60000;
            let total = 0;
            for (let i = 0; i < n; i++)
              total += Math.abs(f(from + ((i + 0.5) * (v - from)) / n));
            total *= (v - from) / n;
            assert.ok(
              Math.abs(total - upTo(v)) <= 1e-4 * Math.max(1, total),
              `${place}: ${total}, not ${upTo(v)}`,
            );
          }
        }
    });
    it("solves each calculator for every letter", () => {
      for (const { slug: name } of studio.experiments)
        for (const { target, fields } of studio.modes[name]) {
          const values = Object.fromEntries(
            fields.map((entry) => [entry.name, entry.initial]),
          );
          const result = target.compute!(
            values as unknown as Record<string, number>,
          );
          const wanted = Number(target.initial);
          assert.ok(
            Math.abs(result - wanted) <=
              0.012 * Math.max(0.01, Math.abs(wanted)),
            `${name}, ${target.name}: ${result} is not ${wanted}`,
          );
        }
    });
    it("is connected to the mathematics modules", () => {
      const chapter = mathematicsChapters.find((item) => item.slug === slug)!;
      for (const topic of chapter.topics)
        assert.ok(
          getTopicPageComponent("mathematics", slug, topic.slug),
          topic.slug,
        );
      const formulas = getChapterFormulas("mathematics", slug).map(
        (f) => f.slug,
      );
      for (const { sheet, title } of exercises) {
        assert.ok(sheet.length, `${title} has a formula sheet`);
        for (const { formulas: list } of sheet)
          for (const { studio: name } of list)
            if (name) assert.ok(formulas.includes(name), name);
      }
      const models = getChapter3DModels("mathematics", slug);
      assert.ok(models.length <= 15);
      for (const { slug: model } of Object.values(links).flat())
        assert.ok(
          models.some((m) => m.slug === model),
          model,
        );
      for (const { poster } of models)
        assert.ok(existsSync(`public${poster}`), poster);
    });
  });
}
describe("Mathematics modules", () => {
  it("has exercises and a formula sheet only in mathematics", () => {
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
  });
});
