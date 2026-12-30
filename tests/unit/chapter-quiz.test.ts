import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { solutionsQuizPool as pool } from "../../src/class 12/chemistry/solutions/quiz/questions.js";
import { pickRound, QUIZ_LENGTH, scoreRound } from "../../src/features/quiz/quiz-round.js";

test("the pool has unique ids, four options and valid maths", () => {
  assert.equal(new Set(pool.map((item) => item.id)).size, pool.length);
  for (const item of pool) {
    assert.equal(item.options.length, 4, item.id);
    assert.ok(item.reason, item.id);
    for (const line of [...item.question, ...item.options, item.reason]) {
      assert.equal((line.match(/\$/g) ?? []).length % 2, 0, `${item.id}: ${line}`);
      for (const [, formula] of line.matchAll(/\$([^$]+)\$/g)) {
        assert.doesNotThrow(
          () => katex.renderToString(formula, { throwOnError: true, strict: false }),
          `${item.id}: ${formula}`
        );
      }
    }
  }
});

test("every round has 10 different concepts and no question from the last round", () => {
  let previous: string[] = [];
  const orders = new Set<string>();
  for (let turn = 0; turn < 300; turn++) {
    const round = pickRound(pool, previous);
    const ids = round.map((item) => item.id);
    assert.equal(round.length, QUIZ_LENGTH);
    assert.equal(new Set(round.map((item) => item.concept)).size, QUIZ_LENGTH);
    assert.ok(ids.every((id) => !previous.includes(id)));
    orders.add(ids.join());
    previous = ids;
  }
  assert.ok(orders.size > 295);
});

test("the score counts correct, wrong and unanswered questions", () => {
  const round = pickRound(pool);
  const wrongLabel = round[1].correct === "A" ? "B" : "A";
  assert.deepEqual(
    scoreRound(round, { [round[0].id]: round[0].correct, [round[1].id]: wrongLabel }),
    { correct: 1, wrong: 1, unanswered: 8 }
  );
});
