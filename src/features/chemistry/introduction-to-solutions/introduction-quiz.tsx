"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  HelpCircle,
  Sparkles,
} from "lucide-react";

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

export function IntroductionQuiz() {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});

  const totalQuestions = INTRODUCTION_MCQS.length;
  const answeredCount = Object.keys(userAnswers).length;
  const isAllAnswered = answeredCount === totalQuestions;

  const score = Object.entries(userAnswers).reduce((acc, [qIdStr, selectedLabel]) => {
    const qId = parseInt(qIdStr, 10);
    const q = INTRODUCTION_MCQS.find((item) => item.id === qId);
    if (q && q.correctLabel === selectedLabel) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const handleSelectOption = (questionId: number, label: string) => {
    // Prevent changing answer once selected
    if (userAnswers[questionId] !== undefined) return;

    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: label,
    }));
  };

  const handleRetry = () => {
    setUserAnswers({});
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-[#E5E5E5] shadow-xs overflow-hidden">
      {/* Quiz Header */}
      <div className="p-5 sm:p-6 border-b border-[#E5E5E5] bg-[#FAFAFA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-semibold px-2.5 py-0.5 rounded-md bg-red-50 text-[#C0222E] border border-red-200 text-xs flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Practice Questions</span>
            </span>
            <span className="text-xs text-[#666666]">
              {answeredCount} of {totalQuestions} Answered
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-black">
            Practice Questions – 10 One-Mark MCQs
          </h3>
          <p className="text-xs sm:text-sm text-[#555555] mt-1 max-w-2xl">
            Test your understanding of the foundational concepts of solutions. Select an option to check your answer and view the detailed explanation.
          </p>
        </div>

        {/* Live Score Counter Badge */}
        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-xl border border-[#E5E5E5] shadow-2xs shrink-0">
          <Trophy className="w-5 h-5 text-amber-500" />
          <div className="text-right">
            <div className="text-[10px] font-semibold text-[#555555] uppercase tracking-wider">
              Current Score
            </div>
            <div className="text-sm sm:text-base font-black text-black tabular-nums">
              {score} / {totalQuestions}
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="p-5 sm:p-7 space-y-8 divide-y divide-[#EAEAEA]">
        {INTRODUCTION_MCQS.map((q, idx) => {
          const selected = userAnswers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctLabel;

          return (
            <div key={q.id} className={idx > 0 ? "pt-7 space-y-4" : "space-y-4"}>
              {/* Question Label & Text */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#C0222E] uppercase tracking-wider">
                  Question {q.id}
                </div>
                <h4 className="text-sm sm:text-base font-semibold text-black leading-snug">
                  {q.question}
                </h4>
              </div>

              {/* Options A, B, C */}
              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt) => {
                  const isOptionSelected = selected === opt.label;
                  const isThisCorrectOption = opt.label === q.correctLabel;

                  let optionClasses =
                    "p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer text-xs sm:text-sm";

                  if (!hasAnswered) {
                    optionClasses +=
                      " bg-white border-[#E5E5E5] hover:border-[#C0222E] hover:bg-slate-50";
                  } else {
                    if (isOptionSelected) {
                      if (isCorrect) {
                        optionClasses +=
                          " bg-emerald-50 border-emerald-500 text-emerald-950 font-medium ring-1 ring-emerald-500";
                      } else {
                        optionClasses +=
                          " bg-rose-50 border-rose-500 text-rose-950 font-medium ring-1 ring-rose-500";
                      }
                    } else if (isThisCorrectOption) {
                      // Highlight correct answer if student got it wrong
                      optionClasses +=
                        " bg-emerald-50/70 border-emerald-400 text-emerald-900 border-dashed";
                    } else {
                      optionClasses +=
                        " bg-slate-50/50 border-[#E5E5E5] text-[#777777] opacity-60 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelectOption(q.id, opt.label)}
                      disabled={hasAnswered}
                      className={optionClasses}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 border ${
                          !hasAnswered
                            ? "bg-slate-100 text-[#555555] border-slate-200"
                            : isOptionSelected && isCorrect
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : isOptionSelected && !isCorrect
                            ? "bg-rose-600 text-white border-rose-600"
                            : isThisCorrectOption
                            ? "bg-emerald-100 text-emerald-800 border-emerald-300 font-bold"
                            : "bg-slate-100 text-slate-400 border-slate-200"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="flex-1 pt-0.5">{opt.text}</span>

                      {/* Icon status on answered */}
                      {hasAnswered && isOptionSelected && (
                        <span className="shrink-0 mt-0.5">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600" />
                          )}
                        </span>
                      )}
                      {hasAnswered && !isOptionSelected && isThisCorrectOption && (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                          Correct Option
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback and Explanation (Immediately revealed after selection) */}
              {hasAnswered && (
                <div
                  className={`p-4 rounded-xl border space-y-2 animate-fadeIn text-xs sm:text-sm ${
                    isCorrect
                      ? "bg-emerald-50/60 border-emerald-200 text-emerald-950"
                      : "bg-rose-50/60 border-rose-200 text-rose-950"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-emerald-700">Correct Answer!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span className="text-rose-700">Incorrect Answer!</span>
                      </>
                    )}
                  </div>

                  {!isCorrect && (
                    <div className="text-xs text-[#333333] font-semibold">
                      Correct Answer:{" "}
                      <span className="text-emerald-700">
                        Option {q.correctLabel}.{" "}
                        {q.options.find((o) => o.label === q.correctLabel)?.text}
                      </span>
                    </div>
                  )}

                  <div className="pt-1.5 border-t border-black/5 text-xs text-[#444444] leading-relaxed flex items-start gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#C0222E] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-black">Explanation: </strong>
                      {q.explanation}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion Banner */}
      {isAllAnswered && (
        <div className="p-6 sm:p-8 bg-[#FAFAFA] border-t border-[#E5E5E5] text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-black">
              Quiz Completed!
            </h4>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              You scored <strong className="text-black">{score} out of {totalQuestions}</strong> ({Math.round((score / totalQuestions) * 100)}%).
            </p>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Quiz</span>
          </button>
        </div>
      )}
    </div>
  );
}
