"use client";

import React, { useState } from "react";
import { KNOWLEDGE_CHECK_QUESTIONS, QuestionData } from "./data/solubility-data";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Trophy,
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

export function QuickAssessment() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const totalQuestions = KNOWLEDGE_CHECK_QUESTIONS.length;
  const currentQuestion: QuestionData =
    KNOWLEDGE_CHECK_QUESTIONS[currentIdx] || KNOWLEDGE_CHECK_QUESTIONS[0];

  const selectedOption = selectedAnswers[currentQuestion.id];
  const isSubmitted = !!submittedQuestions[currentQuestion.id];
  const isCorrect = isSubmitted && selectedOption === currentQuestion.correctAnswerIndex;

  const answeredCount = Object.keys(submittedQuestions).length;
  const correctCount = KNOWLEDGE_CHECK_QUESTIONS.filter(
    (q) => submittedQuestions[q.id] && selectedAnswers[q.id] === q.correctAnswerIndex
  ).length;

  const handleSelectOption = (optionIdx: number) => {
    if (isSubmitted) return; // locked once checked
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  };

  const handleCheckAnswer = () => {
    if (selectedOption === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handlePrevious = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const handleJumpToQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setShowSummary(false);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
      {/* ================================================================ */}
      {/* WIDGET HEADER */}
      {/* ================================================================ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Section 1.3 Knowledge Check
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Solubility & Dynamic Equilibrium Assessment
          </h3>
          <p className="text-xs text-slate-600">
            Interactive single-question quiz testing NCERT definitions, intermolecular forces, saturation, and thermodynamic trends.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <div className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-mono font-bold text-slate-700 border border-slate-200">
            {answeredCount} / {totalQuestions} Answered
          </div>
          {answeredCount > 0 && !showSummary && (
            <button
              onClick={() => setShowSummary(true)}
              className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              Summary
            </button>
          )}
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset Quiz"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ================================================================ */}
      {/* QUESTION NUMBER NAVIGATION PILLS & PROGRESS */}
      {/* ================================================================ */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span className="font-semibold text-slate-800">
            {!showSummary
              ? `Question ${currentIdx + 1} of ${totalQuestions}`
              : "Assessment Complete"}
          </span>
          <span className="font-mono text-slate-500 text-[11px]">
            Score: <strong className="text-slate-900">{correctCount}</strong> / {answeredCount}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden border border-slate-200/80">
          <div
            className="bg-[#C0222E] h-full transition-all duration-300"
            style={{
              width: `${(answeredCount / totalQuestions) * 100}%`,
            }}
          />
        </div>

        {/* Question Selector Pills */}
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          {KNOWLEDGE_CHECK_QUESTIONS.map((q, idx) => {
            const isCur = idx === currentIdx && !showSummary;
            const isSub = !!submittedQuestions[q.id];
            const isCor = isSub && selectedAnswers[q.id] === q.correctAnswerIndex;

            let pillStyle =
              "bg-white border-slate-200 text-slate-700 hover:bg-slate-50";

            if (isCur) {
              pillStyle =
                "bg-[#C0222E] border-[#C0222E] text-white font-bold shadow-2xs ring-2 ring-[#C0222E]/25";
            } else if (isSub) {
              if (isCor) {
                pillStyle =
                  "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold";
              } else {
                pillStyle =
                  "bg-red-50 border-red-300 text-red-800 font-semibold";
              }
            } else if (selectedAnswers[q.id] !== undefined) {
              pillStyle = "bg-amber-50 border-amber-300 text-amber-800";
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => handleJumpToQuestion(idx)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border text-xs flex items-center justify-center transition-all cursor-pointer ${pillStyle}`}
                title={`Jump to Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================ */}
      {/* ACTIVE QUESTION OR SUMMARY SCREEN */}
      {/* ================================================================ */}
      {!showSummary ? (
        <div className="space-y-5">
          {/* Question Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#C0222E] bg-red-50 px-2 py-0.5 rounded border border-red-200">
                Question {currentIdx + 1} • {currentQuestion.type === "mcq" ? "Multiple Choice" : "True / False"}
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

            <h4 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug pt-1">
              {currentQuestion.question}
            </h4>
          </div>

          {/* Options List */}
          <div className="space-y-2">
            {currentQuestion.options.map((opt, optIdx) => {
              const isThisSelected = selectedOption === optIdx;
              const isThisCorrect = optIdx === currentQuestion.correctAnswerIndex;

              let optionStyle =
                "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50";

              if (isSubmitted) {
                if (isThisCorrect) {
                  optionStyle =
                    "bg-emerald-50/90 border-emerald-400 font-semibold text-emerald-950 ring-1 ring-emerald-400";
                } else if (isThisSelected && !isThisCorrect) {
                  optionStyle =
                    "bg-red-50/90 border-red-300 text-red-950 ring-1 ring-red-300";
                } else {
                  optionStyle =
                    "bg-slate-50/40 border-slate-200 text-slate-400 opacity-60";
                }
              } else if (isThisSelected) {
                optionStyle =
                  "bg-red-50/20 border-[#C0222E] text-slate-900 font-semibold ring-1 ring-[#C0222E]";
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-3 sm:p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-5 h-5 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        isSubmitted && isThisCorrect
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : isSubmitted && isThisSelected && !isThisCorrect
                          ? "bg-red-600 border-red-600 text-white"
                          : isThisSelected
                          ? "bg-[#C0222E] border-[#C0222E] text-white"
                          : "border-slate-300 text-slate-500 bg-white"
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </div>

                  <div className="shrink-0 mt-0.5">
                    {isSubmitted && isThisCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    )}
                    {isSubmitted && isThisSelected && !isThisCorrect && (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation Box (Visible once submitted) */}
          {isSubmitted && (
            <div className="p-3.5 sm:p-4 bg-white border border-slate-200 rounded-xl space-y-1 animate-fadeIn">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                NCERT Solution & Explanation:
              </span>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Navigation & Action Footer */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
            {/* Previous Button */}
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={handlePrevious}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {/* Right Buttons: Check Answer and Next */}
            <div className="flex items-center gap-2 justify-end">
              {!isSubmitted ? (
                <>
                  {currentIdx < totalQuestions - 1 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Skip
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={selectedOption === undefined}
                    onClick={handleCheckAnswer}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
                  >
                    <span>Check Answer</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-xs cursor-pointer"
                >
                  <span>
                    {currentIdx < totalQuestions - 1
                      ? "Next Question"
                      : "View Assessment Results"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ============================================================== */
        /* ASSESSMENT SUMMARY REPORT */
        /* ============================================================== */
        <div className="p-6 sm:p-8 space-y-6 bg-slate-50/70 border border-slate-200 rounded-xl">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 bg-red-50 text-[#C0222E] rounded-full flex items-center justify-center mx-auto border border-red-200 shadow-2xs">
              <Trophy className="w-7 h-7" />
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                Assessment Summary
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                You scored{" "}
                <strong className="text-[#C0222E] text-base font-mono">
                  {correctCount}
                </strong>{" "}
                out of <strong>{totalQuestions}</strong> (
                {Math.round((correctCount / totalQuestions) * 100)}%)
              </p>
            </div>

            <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
              {correctCount >= 8
                ? "Outstanding mastery of Section 1.3 Solubility! You have a rigorous understanding of saturation, dynamic equilibrium, Le Chatelier temperature dependence, and pressure invariance."
                : correctCount >= 5
                ? "Good comprehension of core principles. Review questions marked in red below to solidify your understanding of thermodynamic effects and equilibrium states."
                : "Needs revision. Review the pouring simulator and temperature dependency graphs above, then retake the assessment."}
            </p>
          </div>

          {/* Question Breakdown List */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Question-by-Question Breakdown:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {KNOWLEDGE_CHECK_QUESTIONS.map((q, idx) => {
                const isSub = !!submittedQuestions[q.id];
                const isCor = isSub && selectedAnswers[q.id] === q.correctAnswerIndex;

                return (
                  <div
                    key={q.id}
                    onClick={() => handleJumpToQuestion(idx)}
                    className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-2 hover:border-[#C0222E] transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="w-5 h-5 rounded font-mono text-[11px] font-bold bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs text-slate-700 truncate group-hover:text-slate-900">
                        {q.question}
                      </span>
                    </div>

                    <div className="shrink-0 flex items-center gap-1.5">
                      {isSub ? (
                        isCor ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            Correct
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                            <XCircle className="w-3 h-3" />
                            Incorrect
                          </span>
                        )
                      ) : (
                        <span className="text-[11px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">
                          Unanswered
                        </span>
                      )}
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#C0222E]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => handleJumpToQuestion(0)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              <span>Review Questions</span>
            </button>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C0222E] hover:bg-[#a61a24] text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
