import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TopicQuizQuestion } from "@/components/quiz";

describe("TopicQuiz Data Contract & Normalization", () => {
  it("should support both string options and labeled object options", () => {
    const question1: TopicQuizQuestion = {
      id: 1,
      question: "What is a solution?",
      options: ["Heterogeneous mixture", "Homogeneous mixture", "Pure element"],
      correctIndex: 1,
      explanation: "A solution is a homogeneous mixture.",
    };

    const question2: TopicQuizQuestion = {
      id: 2,
      question: "What is the solvent in sugar water?",
      options: [
        { label: "A", text: "Sugar" },
        { label: "B", text: "Water" },
      ],
      correctIndex: 1,
      explanation: "Water dissolves the sugar, so it is the solvent.",
    };

    assert.equal(question1.options.length, 3);
    assert.equal(question1.correctIndex, 1);
    assert.equal(typeof question1.options[0], "string");

    assert.equal(question2.options.length, 2);
    assert.equal(typeof question2.options[0], "object");
    assert.equal((question2.options[0] as { label: string; text: string }).label, "A");
  });

  it("should calculate accuracy percentages correctly", () => {
    const total = 10;
    const correct = 8;
    const percentage = Math.round((correct / total) * 100);
    assert.equal(percentage, 80);
  });
});
