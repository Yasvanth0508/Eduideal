import "../helpers/css-modules.js";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getFlashCardPageComponent,
  getChapterFlashCardsComponent,
} from "../../src/class 12/flash-card-resolver.js";
import { electrochemistryDeck } from "../../src/class 12/chemistry/electrochemistry/flash-cards/deck.js";
import { solutionsDeck } from "../../src/class 12/chemistry/solutions/flash-cards/deck.js";
import {
  parseProgress,
  pick,
  rate,
} from "../../src/components/flash-cards/deck/progress.js";
import katex from "katex";
import { existsSync, readFileSync } from "node:fs";
import { FlashCardFlow } from "../../src/components/flash-cards/flash-card-flow.js";
import { FlashCardsView } from "../../src/features/flash-cards/index.js";

describe("Flash Cards Architecture & Flow Contract", () => {
  it("should export FlashCardFlow as a React function component", () => {
    assert.equal(typeof FlashCardFlow, "function");
  });

  it("should export FlashCardsView as a React function component", () => {
    assert.equal(typeof FlashCardsView, "function");
  });

  it("resolves both revision hubs", () => {
    const ChapterHub = getChapterFlashCardsComponent(
      "chemistry",
      "chemical-kinetics",
    );
    assert.ok(ChapterHub);
    assert.ok(getChapterFlashCardsComponent("chemistry", "solutions"));
  });

  it("should resolve the chapter-level flash card component for Aldehydes, Ketones and Carboxylic Acids", () => {
    const ChapterHub = getChapterFlashCardsComponent(
      "chemistry",
      "aldehydes-ketones-acids",
    );
    assert.ok(
      ChapterHub !== null,
      "Aldehydes & ketones chapter flash cards hub must exist",
    );

    const ChapterHubLongSlug = getChapterFlashCardsComponent(
      "chemistry",
      "aldehydes-ketones-and-carboxylic-acids",
    );
    assert.ok(
      ChapterHubLongSlug !== null,
      "Aldehydes & ketones long slug chapter hub must exist",
    );
  });

  it("should return null for unauthored chapter flash card components", () => {
    const unauthoredChapter = getChapterFlashCardsComponent(
      "chemistry",
      "coordination-compounds",
    );
    assert.equal(unauthoredChapter, null);

    const unknownSubject = getChapterFlashCardsComponent(
      "physics",
      "chemical-kinetics",
    );
    assert.equal(unknownSubject, null);
  });

  it("does not expose retired rate-of-reaction cards", () => {
    const Component = getFlashCardPageComponent(
      "chemistry",
      "chemical-kinetics",
      "rate-of-reaction",
    );

    assert.equal(Component, null);
  });

  it("should resolve the flash card component for Aldehydes & Ketones topics", () => {
    const Component = getFlashCardPageComponent(
      "chemistry",
      "aldehydes-ketones-acids",
      "introduction-nomenclature-and-structure-of-the-carbonyl-group",
    );

    assert.ok(
      Component !== null,
      "Introduction topic flash card component must exist for aldehydes-ketones-acids",
    );
  });

  it("should return null for unauthored topics, chapters, or subjects without mock fallbacks", () => {
    // Unauthored topic
    const unauthoredTopic = getFlashCardPageComponent(
      "chemistry",
      "chemical-kinetics",
      "non-existent-topic-slug",
    );
    assert.equal(unauthoredTopic, null);

    // Unknown chapter
    const unknownChapter = getFlashCardPageComponent(
      "chemistry",
      "solutions",
      "rate-of-reaction",
    );
    assert.equal(unknownChapter, null);

    // Unknown subject
    const unknownSubject = getFlashCardPageComponent(
      "physics",
      "chemical-kinetics",
      "rate-of-reaction",
    );
    assert.equal(unknownSubject, null);
  });
});

describe("Illustrated revision deck", () => {
  for (const [chapter, { cards }] of Object.entries({
    solutions: solutionsDeck,
    electrochemistry: electrochemistryDeck,
  })) {
    it(`has twenty different cards with complete notes: ${chapter}`, () => {
      assert.equal(cards.length, 20);
      for (const field of ["id", "question", "ground", "Art"] as const)
        assert.equal(new Set(cards.map((card) => card[field])).size, 20, field);
      for (const card of cards) {
        assert.ok(card.notes.length >= 2 && card.notes.length <= 3, card.id);
        assert.ok(card.answer && card.hint, card.id);
      }
    });

    it(`writes every formula correctly: ${chapter}`, () => {
      for (const { formula, answer, hint, notes } of cards) {
        const math = [answer, hint, ...notes.map(({ text }) => text)].flatMap(
          (text) => [...text.matchAll(/\$([^$]+)\$/g)].map(([, tex]) => tex),
        );
        for (const tex of [formula, ...math])
          assert.doesNotThrow(() => katex.renderToString(tex), tex);
      }
    });

    it(`links to modules that exist: ${chapter}`, () => {
      const folder = `src/class 12/chemistry/${chapter}`;
      const list = [`${folder}/formulas/index.ts`, `${folder}/formulas.ts`];
      const formulas = readFileSync(list.find(existsSync)!, "utf8");
      for (const { link } of cards) {
        const url = new URL(link.href, "http://x");
        const model = url.searchParams.get("model");
        assert.ok(url.pathname.startsWith(`/chemistry/${chapter}/`));
        if (model)
          assert.ok(existsSync(`${folder}/3d-models/${model}.tsx`), model);
        else
          assert.ok(
            formulas.includes(`"${url.searchParams.get("formula")}"`),
            link.href,
          );
      }
    });
  }

  it("brings unknown cards back and counts finished rounds", () => {
    let now = parseProgress(null, ["a", "b", "c"]);
    now = rate(now, "a", false);
    assert.deepEqual(now.queue, ["b", "c", "a"]);
    for (const id of now.queue) now = rate(now, id, true);
    assert.deepEqual(
      [now.queue.length, now.known.length, now.rounds],
      [0, 3, 1],
    );
    assert.deepEqual(pick(now, "b").queue, ["b"]);
    assert.equal(
      parseProgress('{"queue":["old"],"known":[]}', ["a"]).queue[0],
      "a",
    );
  });
});
