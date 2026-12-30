import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import katex from "katex";
import {
  bookSlugs,
  exerciseOf,
  outlineOf,
} from "../../src/class 12/mathematics/shared/books.js";
import { partsOf } from "../../src/class 12/mathematics/shared/exercises.js";
import { PATTERN_CHAPTERS } from "../../src/class 12/mathematics/shared/pattern-chapters.js";
import { mathematicsChapters } from "../../src/class 12/mathematics/chapters.js";
import type { ModelLinks } from "../../src/class 12/physics/shared/lesson.js";
import type { studio as makeStudio } from "../../src/class 12/physics/shared/studio.js";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import { getTopicPageComponent } from "../../src/class 12/topic-resolver.js";
import { touching } from "../../src/class 12/mathematics/shared/plain-check.js";
import { modulesFor } from "../../src/features/subjects/components/chapter-workspace-grid.js";

/** Questions of each exercise in the book. */
const COUNTS: Record<string, number[]> = {
  "relations-and-functions": [16, 12, 7],
  "inverse-trigonometric-functions": [14, 15, 14],
  matrices: [10, 22, 12, 1, 11],
  determinants: [8, 5, 5, 18, 16, 9],
  "continuity-and-differentiability": [34, 10, 15, 10, 18, 11, 17, 22],
  "application-of-derivatives": [18, 19, 29, 16],
  integrals: [22, 39, 24, 25, 23, 24, 11, 22, 10, 21, 40],
  "application-of-integrals": [4, 5],
  "differential-equations": [12, 12, 23, 17, 19, 15],
  "vector-algebra": [5, 19, 18, 12, 19],
  "three-dimensional-geometry": [5, 15, 5],
  "linear-programming": [10],
  probability: [17, 18, 14, 13],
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

/** Calculates TeX that has only numbers in it. Other TeX gives null. */
const calculate = (tex: string) => {
  if (/[A-Zπ]/.test(tex) || /\\(pi|text|theta|alpha)/.test(tex)) return null;
  let code = tex
    // The greatest integer: [1.9] is 1.
    .replace(/\[(-?\d+\.\d+)\]/g, (_, n) => String(Math.floor(Number(n))))
    .replace(/\\(left|right|d(?=frac)|,|;| )/g, (_, word) =>
      word === "d" ? "\\" : " ",
    )
    .replace(/\\times/g, "*")
    .replace(/\\div/g, "/")
    .replace(/\\sqrt(\d)/g, "\\sqrt{$1}")
    .replace(/\\frac(\d)(\d)/g, "\\frac{$1}{$2}")
    .replace(/\^(\d)/g, "**$1")
    .replace(/\\sqrt\{/g, "R{")
    .replace(/\\frac\{/g, "F{");
  // "F{a}{b}" becomes "F(a,b)", and a number before a root is a product.
  code = code
    .replace(/\}\s*\{/g, ",")
    .replace(/\{/g, "(")
    .replace(/\}/g, ")")
    .replace(/\[/g, "(")
    .replace(/\]/g, ")")
    .replace(/([\d)])\s*(?=[RF(])/g, (all, before, at, text) =>
      /[RF]$/.test(text.slice(0, at + 1)) ? all : `${before}*`,
    )
    .replace(/\)\s*(?=\d)/g, ")*");
  if (!/\d/.test(code) || !/^[\d\s.,+\-*/()RF]+$/.test(code)) return null;
  // A minus sign in front of a power belongs to the whole power.
  code = code.replace(/\((-\d+)\)\*\*2/g, "($1)*($1)");
  try {
    return Number(
      new Function("R", "F", `return (${code})`)(
        Math.sqrt,
        (a: number, b: number) => a / b,
      ),
    );
  } catch {
    return null;
  }
};

for (const slug of bookSlugs)
  describe(`Mathematics: ${slug}`, async () => {
    const counts = COUNTS[slug];
    const folder = `../../src/class 12/mathematics/${slug}`;
    const notes: string = (await import(`${folder}/notes.js`)).default;
    const studio: Pick<
      ReturnType<typeof makeStudio>,
      "experiments" | "modes"
    > = await import(`${folder}/formulas.js`);
    const links: ModelLinks = (await import(`${folder}/3d-models/links.js`))
      .modelLinks;
    const outline = (await outlineOf(slug))!;
    const exercises = await Promise.all(
      outline.map(async ({ id, count }) => {
        const exercise = (await exerciseOf(slug, id))!;
        assert.equal(exercise.questions.length, count, `${slug} ${id}`);
        return exercise;
      }),
    );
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
          [...way.steps, ...(way.detail?.steps ?? [])].map((step) => ({
            ...step,
            at: step.at,
            place: `${at} ${label}`,
          })),
        ),
      ),
    );

    const patterns = exercises.flatMap((exercise) => exercise.patterns ?? []);

    if (PATTERN_CHAPTERS.includes(slug)) {
      it("has a detailed solution for every approach", () => {
        for (const { at, parts } of questions)
          for (const { ways, label = "" } of parts)
            for (const { detail, steps: short } of ways) {
              assert.ok(detail, `${at} ${label}`);
              assert.ok(detail.steps.length > short.length, `${at} ${label}`);
              assert.ok(detail.formulas.length && detail.letters.length, at);
              // They are shown as plain words.
              for (const [, say] of detail.formulas)
                assert.doesNotMatch(say, /\*\*|\$/, `${at}: ${say}`);
            }
      });
      it("calculates every line with numbers correctly", () => {
        const lines = [
          ...steps.flatMap(({ text, place }) =>
            maths(text).map((tex) => [place, tex]),
          ),
          ...patterns.flatMap((p) =>
            p.steps.map(([, tex]) => [`Pattern ${p.name}`, tex]),
          ),
        ];
        let checked = 0;
        const wrong: string[] = [];
        const single = lines.flatMap(([place, tex]) =>
          tex
            .split(/,\\ |,\\quad|\\Rightarrow|\\text\{ and \}/)
            .map((part) => [place, part]),
        );
        for (const [place, tex] of single) {
          const sides = tex
            .replace(/^[xyz]:|^\\hat [ijk]:/, "")
            .split("=")
            .map(calculate)
            .filter((value) => value !== null);
          for (const value of sides.slice(1)) {
            checked++;
            if (!(Math.abs(value - sides[0]!) < 1e-9))
              wrong.push(`${place}: ${tex} gives ${sides.join(" and ")}`);
          }
        }
        assert.deepEqual(wrong, []);
        // Differential equations have few lines with numbers. There the
        // solutions are tested with the paths of the pictures.
        const least = slug === "differential-equations" ? 4 : 15;
        assert.ok(checked > least, `only ${checked} lines were calculated`);
      });
      it("has a core pattern for every question", () => {
        for (const exercise of exercises)
          assert.deepEqual(
            [...new Set(exercise.patterns!.flatMap((p) => p.questions))].sort(
              (a, b) => a - b,
            ),
            exercise.questions.map(({ n }) => n),
          );
      });
    }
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
          ...parts.flatMap(({ ask = "", answer, ways, scenario }) => [
            ask,
            answer,
            scenario?.story ?? "",
            ...(scenario?.events ?? []).map(({ tex }) => `$${tex}$`),
            ...(scenario?.terms ?? []).flatMap((term) => [
              `$${term.tex}$`,
              `$${term.value}$`,
              term.meaning,
            ]),
            ...(scenario?.finds ?? []).flatMap((find) => [
              `$${find.tex}$`,
              `$${find.formula}$`,
              find.ask,
              find.answer,
              ...find.steps,
            ]),
            ...ways.flatMap(({ idea, detail }) => [
              idea,
              ...(detail?.letters ?? []).flatMap(([tex, meaning]) => [
                `$${tex}$`,
                meaning,
              ]),
            ]),
          ]),
        ]),
        ...patterns.flatMap(({ spot, example, answer, trap, steps: list }) => [
          ...spot,
          example,
          answer,
          trap,
          ...list.map(([, tex]) => `$${tex}$`),
        ]),
      ];
      const sheets = exercises.flatMap(({ sheet }) => sheet);
      for (const tex of [
        ...texts.flatMap(maths),
        ...sheets.flatMap(({ formulas }) => formulas.map((f) => f.tex)),
        ...studio.experiments.map(({ formula }) => formula),
        ...patterns.map(({ rule }) => rule),
        ...questions.flatMap(({ parts }) =>
          parts.flatMap(({ ways, story }) => [
            ...ways.flatMap(({ detail }) =>
              (detail?.formulas ?? []).map(([tex]) => tex),
            ),
            ...[story.control.min, story.control.max].flatMap((v) =>
              (story.spec?.scene(v).lines ?? []).map(({ tex = "" }) => tex),
            ),
          ]),
        ),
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
          for (const { at } of ways.flatMap((way) => [
            ...way.steps,
            ...(way.detail?.steps ?? []),
          ]))
            if (at !== undefined)
              assert.ok(at >= min && at <= max, `${place}: ${at}`);
          assert.ok(story.scene ?? story.plain, `${place} has a 2D frame`);
          assert.ok(!solid || solid.model, `${place} has a 3D model`);
          for (let i = 0; i <= 10; i++) {
            const v = min + ((max - min) * i) / 10;
            assert.doesNotMatch(
              JSON.stringify(story.readouts(v)),
              /NaN|Infinity|∞/,
              place,
            );
            const html = renderToStaticMarkup(
              story.plain
                ? React.createElement(story.plain, {
                    v,
                    full: false,
                    onMove: () => undefined,
                  })
                : React.createElement(
                    "svg",
                    null,
                    React.createElement(story.scene!, { v }),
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
    it("lets nothing touch in the pictures of lines", () => {
      for (const { at: place, parts } of questions)
        for (const { story, label = "" } of parts) {
          const { spec, layouts, control } = story;
          if (!spec || !layouts) continue;
          for (const device of ["desktop", "phone"] as const)
            for (let i = 0; i <= 40; i++) {
              const v = control.min + ((control.max - control.min) * i) / 40;
              const faults = touching(spec.scene(v), layouts[device], device);
              assert.deepEqual(faults, [], `${place}${label}, ${device}, ${v}`);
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
    it("shows only true equations in the pictures", () => {
      for (const { at: place, parts } of questions)
        for (const { story, label = "" } of parts) {
          if (!story.facts) continue;
          const [from, to] = story.facts.range;
          for (const [name, a, b] of story.facts.pairs)
            for (let i = 1; i < 40; i++) {
              const v = from + ((to - from) * (i + 0.137)) / 40;
              const [p, q] = [a(v), b(v)];
              assert.ok(
                Math.abs(p - q) <= 1e-3 * Math.max(1, Math.abs(p)),
                `${place}${label}, ${name}: ${p} is not ${q} at ${v}`,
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
    assert.equal(modulesFor("physics").length, 7);
    const geometry = modulesFor(
      "mathematics",
      "three-dimensional-geometry",
    ).map((m) => m.slug);
    assert.ok(geometry.includes("core-patterns"));
    assert.ok(!geometry.includes("flash-cards"));
  });
});
