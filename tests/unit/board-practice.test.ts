import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { colligativeQuestions } from "../../src/class 12/chemistry/solutions/practice-arena/colligative-properties.js";
import { BOARD_SECTIONS } from "../../src/features/practice-arena/board-types.js";

const inSection = (marks: number) => colligativeQuestions.filter((item) => item.marks === marks);

test("each section holds at most ten questions with unique ids", () => {
  assert.equal(new Set(colligativeQuestions.map((item) => item.id)).size, colligativeQuestions.length);
  assert.deepEqual(
    BOARD_SECTIONS.map((section) => inSection(section.marks).length),
    [10, 10, 10, 2, 6]
  );
});

test("sections with enough questions follow the 40/30/30 year split", () => {
  for (const marks of [1, 3]) {
    const byYear = [2026, 2025, 2024].map(
      (year) => inSection(marks).filter((item) => item.year === year).length
    );
    assert.deepEqual(byYear, [4, 3, 3]);
  }
});

test("only MCQs carry options, and each has a valid key", () => {
  for (const item of colligativeQuestions) {
    assert.equal(Boolean(item.options), item.marks === 1, item.id);
    if (item.options) {
      assert.equal(item.options.length, 4, item.id);
      assert.match(item.correct ?? "", /^[A-D]$/, item.id);
    }
    assert.ok(item.asked.length > 0 && item.answer.length > 0, item.id);
  }
});

test("all maths renders in KaTeX", () => {
  for (const item of colligativeQuestions) {
    for (const line of [...item.question, ...(item.options ?? []), ...item.answer]) {
      const formulas = line.startsWith("$$")
        ? [line.slice(2)]
        : [...line.matchAll(/\$([^$]+)\$/g)].map((match) => match[1]);
      if (!line.startsWith("$$")) {
        assert.equal((line.match(/\$/g) ?? []).length % 2, 0, `${item.id}: ${line}`);
      }
      for (const formula of formulas) {
        assert.doesNotThrow(
          () => katex.renderToString(formula, { throwOnError: true, strict: false }),
          `${item.id}: ${formula}`
        );
      }
    }
  }
});
