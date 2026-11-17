"use client";

import React from "react";
import { KNOWLEDGE_CHECK_QUESTIONS } from "./data/solubility-data";
import { TopicQuizLayout, TopicQuizQuestion } from "@/components/quiz";

const ADAPTED_QUESTIONS: TopicQuizQuestion[] = KNOWLEDGE_CHECK_QUESTIONS.map((q) => ({
  id: q.id,
  question: q.question,
  options: q.options,
  correctIndex: q.correctAnswerIndex,
  explanation: q.explanation,
  badge: q.type === "true-false" ? "True / False" : "NCERT Class 12",
}));

export function QuickAssessment() {
  return (
    <TopicQuizLayout
      title="Topic 4 Practice: Solubility of Solids & Liquids"
      subtitle="10 multiple-choice questions on dissolution, crystallisation, dynamic equilibrium, Le Chatelier's principle, and temperature dependence."
      questions={ADAPTED_QUESTIONS}
    />
  );
}
