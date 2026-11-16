"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Award, Check } from "lucide-react";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: QuizQuestion[] = [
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

export function TypesOfSolutionsQuiz() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    if (selectedAnswers[questionIndex] !== undefined) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const score = Object.entries(selectedAnswers).reduce(
    (acc, [qIndex, optIndex]) => {
      const q = quizQuestions[Number(qIndex)];
      return q && optIndex === q.correctAnswer ? acc + 1 : acc;
    },
    0
  );
  const isComplete = answeredCount === quizQuestions.length;

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl">
        <div>
          <span className="text-[11px] font-bold text-[#C0222E] uppercase tracking-wider block">
            Practice Assessment · 10 Questions
          </span>
          <h3 className="text-base sm:text-lg font-bold text-black">
            One-Mark Assessment – Multiple Choice Questions
          </h3>
          <p className="text-xs text-[#555555] mt-0.5">
            Select an option for each question to instantly verify your answer and read the detailed explanation.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="px-3.5 py-1.5 bg-white border border-[#E5E5E5] rounded-xl text-xs font-semibold text-black shadow-2xs">
            Score:{" "}
            <span className="font-bold text-[#C0222E]">
              {score} / {quizQuestions.length}
            </span>
          </div>

          {answeredCount > 0 && (
            <button
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#555555] bg-white border border-[#E5E5E5] hover:text-black hover:border-slate-300 transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#EEEEEE] h-2 rounded-full overflow-hidden">
        <div
          className="bg-[#C0222E] h-full transition-all duration-300"
          style={{ width: `${(answeredCount / quizQuestions.length) * 100}%` }}
        />
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {quizQuestions.map((q, qIndex) => {
          const selectedOption = selectedAnswers[qIndex];
          const isAnswered = selectedOption !== undefined;
          const isCorrect = isAnswered && selectedOption === q.correctAnswer;

          return (
            <div
              key={q.id}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-4 transition-all"
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-bold text-[#C0222E] uppercase tracking-wider">
                  Question {q.id}
                </span>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isCorrect
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-[#C0222E] border border-red-200"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h4 className="text-sm sm:text-base font-semibold text-[#111111] leading-relaxed">
                {q.question}
              </h4>

              {/* Options */}
              <div className="space-y-2">
                {q.options.map((option, optIndex) => {
                  const isSelected = selectedOption === optIndex;
                  const isThisCorrect = optIndex === q.correctAnswer;

                  let optionStyle =
                    "bg-[#FAFAFA] border-[#E5E5E5] text-[#222222] hover:bg-slate-50 hover:border-slate-300";

                  if (isAnswered) {
                    if (isSelected && isCorrect) {
                      optionStyle =
                        "bg-emerald-50/70 border-emerald-400 text-emerald-900 font-semibold";
                    } else if (isSelected && !isCorrect) {
                      optionStyle =
                        "bg-red-50/70 border-red-400 text-[#C0222E] font-semibold";
                    } else if (isThisCorrect) {
                      optionStyle =
                        "bg-emerald-50/50 border-emerald-300 text-emerald-800 font-semibold";
                    } else {
                      optionStyle =
                        "bg-[#FAFAFA] border-[#E5E5E5] text-slate-400 opacity-60";
                    }
                  }

                  const optionLabel = String.fromCharCode(65 + optIndex);

                  return (
                    <button
                      key={optIndex}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(qIndex, optIndex)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${optionStyle} ${
                        !isAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                            isSelected
                              ? isCorrect
                                ? "bg-emerald-600 text-white"
                                : "bg-[#C0222E] text-white"
                              : isAnswered && isThisCorrect
                              ? "bg-emerald-600 text-white"
                              : "bg-white border border-[#E0E0E0] text-[#555555]"
                          }`}
                        >
                          {optionLabel}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isAnswered && (
                        <div>
                          {isThisCorrect && (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-[#C0222E] shrink-0" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation Card */}
              {isAnswered && (
                <div
                  className={`p-4 rounded-xl border text-xs sm:text-sm space-y-1.5 transition-all animate-fadeIn ${
                    isCorrect
                      ? "bg-emerald-50/50 border-emerald-100 text-emerald-950"
                      : "bg-red-50/50 border-red-100 text-slate-800"
                  }`}
                >
                  <div className="font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <span>
                      {isCorrect ? "Correct!" : "Incorrect!"}
                    </span>
                    <span className="text-[#555555] font-normal normal-case">
                      — Correct Answer:{" "}
                      <strong>
                        {String.fromCharCode(65 + q.correctAnswer)}. {q.options[q.correctAnswer]}
                      </strong>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion Card */}
      {isComplete && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E5E5] text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-50 text-[#C0222E] flex items-center justify-center mx-auto">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-black">
              Assessment Completed!
            </h4>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              You scored{" "}
              <strong className="text-[#C0222E] font-bold text-base">
                {score}
              </strong>{" "}
              out of <strong>{quizQuestions.length}</strong> (
              {Math.round((score / quizQuestions.length) * 100)}%)
            </p>
          </div>
          <button
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Assessment</span>
          </button>
        </div>
      )}
    </div>
  );
}
