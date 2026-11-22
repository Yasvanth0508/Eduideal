import { describe, it } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { ChapterTopicsSidebar } from "../../src/components/common/chapter-topics-sidebar.js";

describe("ChapterTopicsSidebar Common Component Contract", () => {
  it("should export ChapterTopicsSidebar as a valid React component function", () => {
    assert.equal(typeof ChapterTopicsSidebar, "function");
  });

  it("should create a valid React element with required props", () => {
    const mockTopics = [
      { slug: "rate-of-reaction", name: "Rate of Reaction", description: "Speed of reactions" },
      { slug: "rate-law", name: "Rate Law", description: "Order and rate constant" },
    ];

    const element = React.createElement(ChapterTopicsSidebar, {
      chapterName: "Chemical Kinetics",
      subjectName: "Class 12 Chemistry",
      chapterOrder: 3,
      topics: mockTopics,
      activeTopicSlug: "rate-of-reaction",
      onSelectTopic: () => {},
    });

    assert.ok(React.isValidElement(element));
    assert.equal(element.type, ChapterTopicsSidebar);
    assert.equal(element.props.chapterName, "Chemical Kinetics");
    assert.equal(element.props.topics.length, 2);
  });
});
