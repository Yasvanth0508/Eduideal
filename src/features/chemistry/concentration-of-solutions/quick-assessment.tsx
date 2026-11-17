"use client";

import React from "react";
import { ASSESSMENT_QUIZ } from "./data/concentration-data";
import { TopicQuizLayout, TopicQuizQuestion } from "@/components/quiz";

const ADAPTED_QUESTIONS: TopicQuizQuestion[] = ASSESSMENT_QUIZ.map((q) => ({
  id: q.id,
  question: q.question,
  options: q.options,
  correctIndex: q.correctIndex,
  explanation: q.explanation,
  badge: q.category || "NCERT Class 12",
}));

export function QuickAssessment() {
  return (
    <TopicQuizLayout
      title="Topic 3 Practice: Expressing Concentration of Solutions"
      subtitle="10 multiple-choice questions testing qualitative definitions, percentage formulas, ppm, mole fraction, molarity, molality, and temperature dependence."
      questions={ADAPTED_QUESTIONS}
    />
  );
}
