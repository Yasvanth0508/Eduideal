"use client";

import React, { useState } from "react";
import { KNOWLEDGE_CHECK_QUESTIONS, QuestionData } from "./data/solubility-data";
import { CheckCircle2, XCircle, RotateCcw, Award, ChevronRight, HelpCircle } from "lucide-react";

export function QuickAssessment() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [showScore, setShowScore] = useState<boolean>(false);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submittedQuestions[questionId]) return; // lock once checked
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleCheckQuestion = (questionId: string) => {
    if (selectedAnswers[questionId] === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setShowScore(false);
  };

  const totalQuestions = KNOWLEDGE_CHECK_QUESTIONS.length;
  const answeredCount = Object.keys(submittedQuestions).length;
  const correctCount = KNOWLEDGE_CHECK_QUESTIONS.filter(
    (q) => submittedQuestions[q.id] && selectedAnswers[q.id] === q.correctAnswerIndex
  ).length;

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Section 1.3 Knowledge Check
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Solubility & Equilibrium Revision Assessment
          </h3>
          <p className="text-xs text-slate-600">
            Verify your mastery of solubility definitions, &apos;like dissolves like&apos;, dynamic equilibrium, saturation, and temperature-pressure effects.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-mono font-bold text-slate-700 border border-slate-200">
            {answeredCount} / {totalQuestions} Answered
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset Quiz"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress & Summary Bar */}
      {answeredCount === totalQuestions && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-950 animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-emerald-600" />
            <div>
              <span className="font-bold block">
                Assessment Completed: You scored {correctCount} out of {totalQuestions} (
                {Math.round((correctCount / totalQuestions) * 100)}%)
              </span>
              <span className="text-[11px] text-emerald-800">
                {correctCount >= 8
                  ? "Outstanding grasp of Section 1.3 Solubility principles!"
                  : "Good effort. Review the explanations below to solidify your understanding."}
              </span>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 bg-white text-emerald-900 border border-emerald-300 font-semibold rounded-lg text-xs hover:bg-emerald-100 transition-colors cursor-pointer shrink-0"
          >
            Retake Quiz
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {KNOWLEDGE_CHECK_QUESTIONS.map((q, idx) => {
          const selected = selectedAnswers[q.id];
          const isSubmitted = submittedQuestions[q.id];
          const isCorrect = isSubmitted && selected === q.correctAnswerIndex;

          return (
            <div
              key={q.id}
              className={`p-4 rounded-xl border transition-all ${
                isSubmitted
                  ? isCorrect
                    ? "bg-emerald-50/40 border-emerald-200"
                    : "bg-red-50/40 border-red-200"
                  : "bg-slate-50/60 border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-xs font-bold text-slate-900 leading-snug">
                  <span className="font-mono text-[#C0222E] mr-1.5">{idx + 1}.</span>
                  {q.question}
                </span>
                {isSubmitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isCorrect
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-800"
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

              {/* Options */}
              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctAnswerIndex;

                  let optionStyle = "bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80";

                  if (isSubmitted) {
                    if (isThisCorrect) {
                      optionStyle = "bg-emerald-100/90 border-emerald-300 font-semibold text-emerald-950";
                    } else if (isThisSelected && !isThisCorrect) {
                      optionStyle = "bg-red-100/90 border-red-300 text-red-950 line-through";
                    } else {
                      optionStyle = "bg-white/50 border-slate-200 text-slate-400";
                    }
                  } else if (isThisSelected) {
                    optionStyle = "bg-white border-[#C0222E] text-slate-900 font-semibold shadow-2xs";
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer disabled:cursor-default ${optionStyle}`}
                    >
                      <span className="leading-snug">{opt}</span>
                      <span className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center shrink-0 ml-2">
                        {isThisSelected && <span className="w-2 h-2 rounded-full bg-[#C0222E]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Submit or Explanation Area */}
              {!isSubmitted ? (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    disabled={selected === undefined}
                    onClick={() => handleCheckQuestion(q.id)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-2xs"
                  >
                    Check Answer
                  </button>
                </div>
              ) : (
                <div className="mt-3 p-2.5 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    NCERT Solution & Explanation:
                  </span>
                  <p className="text-[11px] text-slate-700 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
