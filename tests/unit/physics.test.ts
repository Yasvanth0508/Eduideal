import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import katex from "katex";
import type { Experiment } from "../../src/class 12/chemistry/chemical-kinetics/formulas/index.js";
import type { Mode } from "../../src/class 12/chemistry/chemical-kinetics/formulas/solver.js";
import { physicsChapters } from "../../src/class 12/physics/chapters.js";
import { physicsFlashCards } from "../../src/class 12/physics/flashcards.js";
import { physicsStudyPlans } from "../../src/class 12/physics/study-plans.js";
import type { ModelLinks } from "../../src/class 12/physics/shared/lesson.js";
import { getTopicPageComponent } from "../../src/class 12/topic-resolver.js";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import {
  getChapterFlashCardsComponent,
  getFlashCardPageComponent,
} from "../../src/class 12/flash-card-resolver.js";

const root = "../../src/class 12/physics";
const typeset = (tex: string) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: true });

for (const { id, slug, topics } of physicsChapters) {
  describe(`Physics: ${slug}`, async () => {
    const { default: notes } = (await import(`${root}/${slug}/notes.js`)) as {
      default: string;
    };
    const { experiments, modes } = (await import(
      `${root}/${slug}/formulas.js`
    )) as { experiments: Experiment[]; modes: Record<string, Mode[]> };
    const { modelLinks } = (await import(
      `${root}/${slug}/3d-models/links.js`
    )) as { modelLinks: ModelLinks };
    const sections = new Set(
      [...notes.matchAll(/^### (\d+\.\d+) /gm)].map(([, name]) => name),
    );

    it("resolves every topic page and flash card deck by slug and id", () => {
      assert.equal(topics.length, 10);
      for (const key of [slug, id]) {
        assert.ok(getChapterFlashCardsComponent("physics", key));
        for (const topic of topics) {
          assert.ok(getTopicPageComponent("physics", key, topic.slug));
          assert.ok(getFlashCardPageComponent("physics", key, topic.slug));
        }
      }
      assert.equal(physicsStudyPlans[slug].length, 4);
    });

    it("typesets every formula in the lesson, calculators and cards", () => {
      const cards = physicsFlashCards.find((deck) => deck.slug === slug)!;
      assert.equal(cards.groups.length, 10);
      const texts = [notes, JSON.parse(JSON.stringify(cards.groups))]
        .map((part) =>
          typeof part === "string"
            ? part
            : (part as typeof cards.groups)
                .flatMap((group) => group.cards)
                .flatMap((card) => [
                  card.intro,
                  ...(card.points ?? []),
                  ...(card.remember ?? []),
                ])
                .map((entry) => (typeof entry === "string" ? entry : ""))
                .join("\n"),
        )
        .join("\n");
      for (const line of texts.split("\n")) {
        const block = /^(?:> ?)?\s*\$\$(.+)\$\$$/.exec(line);
        if (block) {
          typeset(block[1]);
          continue;
        }
        const parts = line.split("$");
        assert.equal(parts.length % 2, 1, `Unpaired $ in: ${line}`);
        parts.filter((_, i) => i % 2).forEach(typeset);
        assert.doesNotMatch(
          parts.filter((_, i) => i % 2 === 0).join(""),
          /\\[a-z]+|\[check\]|as written|unclear/i,
        );
      }
      for (const experiment of experiments) {
        typeset(experiment.formula);
        for (const { target } of modes[experiment.slug])
          typeset(target.equation!);
      }
    });

    it("solves every calculator forwards and backwards", () => {
      assert.equal(
        new Set(experiments.map((e) => e.slug)).size,
        experiments.length,
      );
      assert.equal(
        getChapterFormulas("physics", id).length,
        experiments.length,
      );
      for (const { slug: name, sections: linked } of experiments) {
        for (const section of linked)
          assert.ok(sections.has(section), `${name}: no section ${section}`);
        const [first, ...inverse] = modes[name];
        const values = Object.fromEntries(
          first.fields.map((entry) => [entry.name, entry.initial]),
        );
        assert.equal(Object.keys(values).length, first.fields.length, name);
        values[first.target.name] = first.target.compute!(values);
        for (const { target } of inverse) {
          const answer = target.compute!(values);
          const expected = values[target.name];
          assert.ok(
            Math.abs(answer - expected) <= 1e-6 * Math.abs(expected) + 1e-15,
            `${name}: ${target.name} = ${answer}, expected ${expected}`,
          );
        }
      }
    });

    it("opens a registered model and step mode from every lesson link", () => {
      const models = getChapter3DModels("physics", slug);
      const links = Object.entries(modelLinks);
      for (const [section, targets] of links) {
        assert.ok(sections.has(section), `No section ${section}`);
        for (const { slug: model, mode } of targets) {
          assert.ok(
            models.some((entry) => entry.slug === model),
            model,
          );
          if (!mode) continue;
          const file = `src/class 12/physics/${slug}/3d-models/${model}.tsx`;
          assert.ok(
            readFileSync(file, "utf8").includes(`"${mode}"`),
            `${model} has no mode ${mode}`,
          );
        }
      }
      const linked = new Set(
        links.flatMap(([, list]) => list.map((l) => l.slug)),
      );
      assert.deepEqual([...linked].sort(), models.map((m) => m.slug).sort());
      assert.ok(models.length <= 25);
      for (const { poster } of models)
        assert.ok(poster && existsSync(`public${poster}`), poster);
    });

    it("has two practice questions with one correct option per topic", () => {
      const bank = readFileSync("supabase/physics.sql", "utf8");
      for (const topic of topics) {
        const rows = bank
          .split("\n")
          .filter((line) => line.includes(`, '${slug}', '${topic.slug}', `));
        assert.equal(rows.length, 2, topic.slug);
        for (const row of rows) assert.match(row, /, '[A-D]'\),?$/);
      }
    });
  });
}
