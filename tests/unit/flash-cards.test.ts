import "../helpers/css-modules.js";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getFlashCardPageComponent,
  getChapterFlashCardsComponent,
  getRevisionDeck,
} from "../../src/class 12/flash-card-resolver.js";
import {
  following,
  parseProgress,
  rate,
} from "../../src/components/flash-cards/deck/progress.js";
import { chemistryChapters } from "../../src/class 12/chemistry/chapters.js";
import { physicsChapters } from "../../src/class 12/physics/chapters.js";
import katex from "katex";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getChapterFormulas } from "../../src/class 12/formula-resolver.js";
import { getChapter3DModels } from "../../src/class 12/model-resolver.js";
import type { Deck } from "../../src/components/flash-cards/deck/types.js";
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
  it("keeps the order for Previous and Next and goes on to unknown cards", () => {
    const ids = ["a", "b", "c", "d"];
    let now = rate(parseProgress(null, ids), "b", true);
    assert.equal(following(now, "a"), "c");
    assert.equal(following(now, "d"), "a");
    now = rate(now, "a", false);
    assert.deepEqual(now.order, ids);
    for (const id of ["a", "c", "d"]) now = rate(now, id, true);
    assert.equal(following(now, "d"), null);
    // Saved before there was an order
    const old = '{"queue":["c","a"],"known":["b","d"],"rounds":2}';
    assert.deepEqual(parseProgress(old, ids).order, ids);
  });

  const chapters = ["chemistry", "physics"].flatMap((subject) =>
    readdirSync(`src/class 12/${subject}`)
      .filter((slug) =>
        existsSync(`src/class 12/${subject}/${slug}/flash-cards/deck.ts`),
      )
      .map((chapter) => ({ subject, chapter })),
  );
  for (const { subject, chapter } of chapters) {
    it(`has short cards to read for every topic: ${chapter}`, async () => {
      const file = path.resolve(
        "src/class 12",
        subject,
        chapter,
        "flash-cards/deck.ts",
      );
      const { cards } = Object.values(
        await import(pathToFileURL(file).href),
      )[0] as Deck;
      assert.ok(getRevisionDeck(subject, chapter), "is not in the resolver");

      // One or two cards for each of the topics, in order, and not over 20.
      assert.ok(cards.length <= 20);
      const topics = cards.map(({ topic }) =>
        Number(/^Topic (\d+)/.exec(topic)![1]),
      );
      assert.deepEqual(topics, [...topics].sort((a, b) => a - b));
      const all = subject === "physics" ? physicsChapters : chemistryChapters;
      const count = all.find(({ slug }) => slug === chapter)!.topics!.length;
      for (let topic = 1; topic <= count; topic++) {
        const found = topics.filter((one) => one === topic).length;
        assert.ok(found === 1 || found === 2, `topic ${topic}: ${found}`);
      }
      for (const field of ["id", "question", "ground", "Art"] as const)
        assert.equal(
          new Set(cards.map((card) => card[field])).size,
          cards.length,
          field,
        );

      const formulas = getChapterFormulas(subject, chapter);
      const models = getChapter3DModels(subject, chapter);
      for (const { id, question, answer, notes, hint, formula, link } of cards) {
        assert.ok(notes.length >= 2 && notes.length <= 5, id);
        const lines = [answer, ...notes.map(({ text }) => text), ...[hint].flat()];
        assert.ok(lines.length > notes.length + 1, id);
        for (const line of [question, ...lines]) {
          assert.ok(!line.includes("?"), line);
          assert.ok(line.length <= 125, line);
        }
        const math = lines.flatMap((line) =>
          [...line.matchAll(/\$([^$]+)\$/g)].map(([, tex]) => tex),
        );
        for (const tex of [
          formula,
          ...math,
          ...notes.flatMap((note) => note.formula ?? []),
        ])
          assert.doesNotThrow(() => katex.renderToString(tex), tex);
        const url = new URL(link.href, "http://x");
        assert.ok(url.pathname.startsWith(`/${subject}/${chapter}/`), id);
        const model = url.searchParams.get("model");
        const slug = model ?? url.searchParams.get("formula");
        assert.ok(
          (model ? models : formulas).some((item) => item.slug === slug),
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
    assert.deepEqual(now.order, ["a", "b", "c"]);
    assert.equal(
      parseProgress('{"queue":["old"],"known":[]}', ["a"]).queue[0],
      "a",
    );
  });
});
