"use client";

import React from "react";
import { HENRY_LAW_QUIZ_QUESTIONS } from "./data/henrys-law-data";
import { TopicQuizLayout, TopicQuizQuestion } from "@/components/quiz";

const ADAPTED_QUESTIONS: TopicQuizQuestion[] = HENRY_LAW_QUIZ_QUESTIONS.map((q) => ({
  id: q.id,
  question: q.question,
  options: q.options,
  correctIndex: q.correctAnswerIndex,
  explanation: q.explanation,
  badge: "NCERT Class 12",
}));

export function QuickAssessment() {
  return (
    <TopicQuizLayout
      title="Topic 5 Practice: Henry's Law & Gas Solubility"
      subtitle="8 multiple-choice questions on Henry's law equation, KH temperature dependence, soda bottle pressure, scuba diver bends, and altitude anoxia."
      questions={ADAPTED_QUESTIONS}
    />
  );
}
