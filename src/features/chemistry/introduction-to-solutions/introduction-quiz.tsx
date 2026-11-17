"use client";

import React from "react";
import { TopicQuizLayout, TopicQuizQuestion } from "@/components/quiz";

export interface MCQItem {
  id: number;
  question: string;
  options: {
    label: string; // 'A' | 'B' | 'C'
    text: string;
  }[];
  correctLabel: string; // 'A' | 'B' | 'C'
  explanation: string;
}

export const INTRODUCTION_MCQS: MCQItem[] = [
  {
    id: 1,
    question: "What is a solution?",
    options: [
      { label: "A", text: "A heterogeneous mixture" },
      { label: "B", text: "A homogeneous mixture of two or more substances" },
      { label: "C", text: "A pure substance" },
    ],
    correctLabel: "B",
    explanation:
      "A solution is a homogeneous mixture because the solute particles are uniformly distributed throughout the solvent at the molecular or ionic level.",
  },
  {
    id: 2,
    question: "Which of the following is a homogeneous mixture?",
    options: [
      { label: "A", text: "Oil and water" },
      { label: "B", text: "Sand and water" },
      { label: "C", text: "Salt dissolved in water" },
    ],
    correctLabel: "C",
    explanation:
      "Salt dissolves completely in water and forms a uniform mixture. Every portion of the solution has the same composition.",
  },
  {
    id: 3,
    question: "Which of the following is a heterogeneous mixture?",
    options: [
      { label: "A", text: "Sugar solution" },
      { label: "B", text: "Oil and water" },
      { label: "C", text: "Air" },
    ],
    correctLabel: "B",
    explanation:
      "Oil and water do not mix uniformly. They form separate layers, so the composition is not uniform throughout the mixture.",
  },
  {
    id: 4,
    question: "What is the substance that gets dissolved in a solution called?",
    options: [
      { label: "A", text: "Solvent" },
      { label: "B", text: "Solute" },
      { label: "C", text: "Mixture" },
    ],
    correctLabel: "B",
    explanation:
      "The solute is the substance that dissolves in a solvent to form a solution. For example, sugar is the solute in sugar water.",
  },
  {
    id: 5,
    question: "Which component determines the physical state of a solution?",
    options: [
      { label: "A", text: "Solute" },
      { label: "B", text: "Solvent" },
      { label: "C", text: "Concentration" },
    ],
    correctLabel: "B",
    explanation:
      "The solvent determines the physical state of the solution. For example, when water acts as the solvent, the resulting solution is liquid.",
  },
  {
    id: 6,
    question: "In a sugar-water solution, what is the solvent?",
    options: [
      { label: "A", text: "Sugar" },
      { label: "B", text: "Water" },
      { label: "C", text: "Both sugar and water" },
    ],
    correctLabel: "B",
    explanation:
      "Water dissolves the sugar and acts as the medium in which sugar particles are distributed. Therefore, water is the solvent.",
  },
  {
    id: 7,
    question: "Which statement about a solution is correct?",
    options: [
      { label: "A", text: "It can contain only one solute" },
      { label: "B", text: "It must contain only solid substances" },
      { label: "C", text: "It can contain more than one solute" },
    ],
    correctLabel: "C",
    explanation:
      "A solution may contain multiple solutes dissolved in the same solvent. For example, both sugar and salt can dissolve in water.",
  },
  {
    id: 8,
    question: "What is meant by the concentration of a solution?",
    options: [
      { label: "A", text: "Amount of solvent present" },
      { label: "B", text: "Amount of solute present in a given amount of solution" },
      { label: "C", text: "Temperature of the solution" },
    ],
    correctLabel: "B",
    explanation:
      "Concentration describes how much solute is present in a given amount of solution. A greater amount of solute in the same amount of solution indicates a higher concentration.",
  },
  {
    id: 9,
    question: "Which of the following is a volume-related concentration term?",
    options: [
      { label: "A", text: "Molality" },
      { label: "B", text: "Mole fraction" },
      { label: "C", text: "Molarity" },
    ],
    correctLabel: "C",
    explanation:
      "Molarity is the number of moles of solute present per litre of solution. Since it depends on the volume of the solution, it can change with temperature.",
  },
  {
    id: 10,
    question: "Which of the following is a mass-related concentration term?",
    options: [
      { label: "A", text: "Normality" },
      { label: "B", text: "Molality" },
      { label: "C", text: "Molarity" },
    ],
    correctLabel: "B",
    explanation:
      "Molality is the number of moles of solute present per kilogram of solvent. Since mass does not change with temperature, molality is temperature independent.",
  },
];

const LABEL_TO_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

const ADAPTED_QUESTIONS: TopicQuizQuestion[] = INTRODUCTION_MCQS.map((q) => ({
  id: q.id,
  question: q.question,
  options: q.options.map((o) => ({ label: o.label, text: o.text })),
  correctIndex: LABEL_TO_INDEX[q.correctLabel] ?? 0,
  explanation: q.explanation,
  badge: "NCERT Class 12",
}));

export function IntroductionQuiz() {
  return (
    <TopicQuizLayout
      title="Topic 1 Practice: Introduction to Solutions"
      subtitle="10 multiple-choice questions testing definitions of solutions, components, mixtures, and concentration concepts."
      questions={ADAPTED_QUESTIONS}
    />
  );
}
