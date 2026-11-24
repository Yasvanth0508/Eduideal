import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getFlashCardPageComponent,
  getChapterFlashCardsComponent,
} from "../../src/class 12/flash-card-resolver.js";
import { FlashCardFlow } from "../../src/components/flash-cards/flash-card-flow.js";
import { FlashCardsView } from "../../src/features/flash-cards/index.js";

describe("Flash Cards Architecture & Flow Contract", () => {
  it("should export FlashCardFlow as a React function component", () => {
    assert.equal(typeof FlashCardFlow, "function");
  });

  it("should export FlashCardsView as a React function component", () => {
    assert.equal(typeof FlashCardsView, "function");
  });

  it("should resolve the chapter-level flash card component for Chemical Kinetics", () => {
    const ChapterHub = getChapterFlashCardsComponent("chemistry", "chemical-kinetics");
    assert.ok(ChapterHub !== null, "Chemical kinetics chapter flash cards hub must exist");
  });

  it("should resolve the chapter-level flash card component for Aldehydes, Ketones and Carboxylic Acids", () => {
    const ChapterHub = getChapterFlashCardsComponent("chemistry", "aldehydes-ketones-acids");
    assert.ok(ChapterHub !== null, "Aldehydes & ketones chapter flash cards hub must exist");

    const ChapterHubLongSlug = getChapterFlashCardsComponent(
      "chemistry",
      "aldehydes-ketones-and-carboxylic-acids"
    );
    assert.ok(ChapterHubLongSlug !== null, "Aldehydes & ketones long slug chapter hub must exist");
  });

  it("should return null for unauthored chapter flash card components", () => {
    const unauthoredChapter = getChapterFlashCardsComponent("chemistry", "solutions");
    assert.equal(unauthoredChapter, null);

    const unknownSubject = getChapterFlashCardsComponent("physics", "chemical-kinetics");
    assert.equal(unknownSubject, null);
  });

  it("should resolve the flash card component for Chemical Kinetics rate-of-reaction", () => {
    const Component = getFlashCardPageComponent(
      "chemistry",
      "chemical-kinetics",
      "rate-of-reaction"
    );

    assert.ok(Component !== null, "Rate of reaction flash card component must exist");
  });

  it("should resolve the flash card component for Aldehydes & Ketones topics", () => {
    const Component = getFlashCardPageComponent(
      "chemistry",
      "aldehydes-ketones-acids",
      "introduction-nomenclature-and-structure-of-the-carbonyl-group"
    );

    assert.ok(
      Component !== null,
      "Introduction topic flash card component must exist for aldehydes-ketones-acids"
    );
  });

  it("should return null for unauthored topics, chapters, or subjects without mock fallbacks", () => {
    // Unauthored topic
    const unauthoredTopic = getFlashCardPageComponent(
      "chemistry",
      "chemical-kinetics",
      "non-existent-topic-slug"
    );
    assert.equal(unauthoredTopic, null);

    // Unknown chapter
    const unknownChapter = getFlashCardPageComponent(
      "chemistry",
      "solutions",
      "rate-of-reaction"
    );
    assert.equal(unknownChapter, null);

    // Unknown subject
    const unknownSubject = getFlashCardPageComponent(
      "physics",
      "chemical-kinetics",
      "rate-of-reaction"
    );
    assert.equal(unknownSubject, null);
  });
});
