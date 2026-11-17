"use client";

import React from "react";
import { TopicQuizLayout, TopicQuizQuestion } from "@/components/quiz";

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "How many possible combinations of solute and solvent are there based on their physical states?",
    options: ["3", "6", "9"],
    correctAnswer: 2,
    explanation:
      "There are three physical states of solute (solid, liquid and gas) and three physical states of solvent (solid, liquid and gas). Therefore, 3 × 3 = 9 possible combinations.",
  },
  {
    id: 2,
    question: "Which of the following is an example of gas dissolved in a solid?",
    options: [
      "Oxygen in water",
      "Hydrogen in palladium",
      "Ethanol in water",
    ],
    correctAnswer: 1,
    explanation:
      "Hydrogen is a gas and palladium is a solid. Therefore, hydrogen dissolved in palladium represents gas in solid.",
  },
  {
    id: 3,
    question: "Which of the following is an example of solid dissolved in liquid?",
    options: [
      "Glucose in water",
      "Oxygen in water",
      "Hydrogen in palladium",
    ],
    correctAnswer: 0,
    explanation:
      "Glucose is a solid and water is a liquid. Therefore, glucose dissolved in water is an example of solid in liquid.",
  },
  {
    id: 4,
    question: "Oxygen dissolved in water is an example of:",
    options: [
      "Solid in liquid",
      "Gas in liquid",
      "Liquid in liquid",
    ],
    correctAnswer: 1,
    explanation:
      "Oxygen is a gas and water is a liquid. When oxygen dissolves in water, it forms a gas-in-liquid solution.",
  },
  {
    id: 5,
    question: "Which of the following is an example of liquid dissolved in liquid?",
    options: [
      "Hydrogen in palladium",
      "Ethanol in water",
      "Glucose in water",
    ],
    correctAnswer: 1,
    explanation:
      "Both ethanol and water are liquids. Therefore, ethanol dissolved in water is an example of liquid in liquid.",
  },
  {
    id: 6,
    question:
      "Which metal is used as a solvent when hydrogen is dissolved in it?",
    options: ["Copper", "Sodium", "Palladium"],
    correctAnswer: 2,
    explanation:
      "Hydrogen dissolves in solid palladium. Here, hydrogen acts as the gaseous solute and palladium acts as the solid solvent.",
  },
  {
    id: 7,
    question:
      "What is the solute in an amalgam of mercury with sodium?",
    options: ["Sodium", "Mercury", "Water"],
    correctAnswer: 1,
    explanation:
      "In an amalgam of mercury with sodium, mercury is the liquid solute and sodium is the solid solvent.",
  },
  {
    id: 8,
    question: "Which of the following is an example of gas dissolved in gas?",
    options: [
      "Oxygen mixed with nitrogen",
      "Sugar dissolved in water",
      "Oxygen dissolved in water",
    ],
    correctAnswer: 0,
    explanation:
      "Both oxygen and nitrogen are gases. Therefore, their mixture is an example of gas in gas.",
  },
  {
    id: 9,
    question: "A solution containing only two components is called:",
    options: [
      "Saturated solution",
      "Binary solution",
      "Concentrated solution",
    ],
    correctAnswer: 1,
    explanation:
      "A binary solution contains exactly two components: one solute and one solvent. For example, sugar dissolved in water contains sugar and water.",
  },
  {
    id: 10,
    question: "Which of the following is an example of solid dissolved in solid?",
    options: [
      "Copper in gold",
      "Oxygen in water",
      "Ethanol in water",
    ],
    correctAnswer: 0,
    explanation:
      "Copper and gold are both solids. Therefore, copper dissolved in gold is an example of solid in solid.",
  },
];

const ADAPTED_QUESTIONS: TopicQuizQuestion[] = quizQuestions.map((q) => ({
  id: q.id,
  question: q.question,
  options: q.options,
  correctIndex: q.correctAnswer,
  explanation: q.explanation,
  badge: "NCERT Class 12",
}));

export function TypesOfSolutionsQuiz() {
  return (
    <TopicQuizLayout
      title="Topic 2 Practice: Types of Solutions"
      subtitle="10 multiple-choice questions on solid, liquid, and gaseous solutions, 9 types matrix, and amalgams."
      questions={ADAPTED_QUESTIONS}
    />
  );
}
