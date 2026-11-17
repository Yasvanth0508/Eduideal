"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  ArrowRight,
  ArrowLeft,
  Check,
  HelpCircle,
  AlertCircle,
  Eye,
} from "lucide-react";

export interface TopicQuizOption {
  label?: string; // Optional: 'A', 'B', 'C', 'D'
  text: string;
}

export interface TopicQuizQuestion {
  id: string | number;
  question: string;
  options: (string | TopicQuizOption)[];
  correctIndex: number; // 0-based index
  explanation: string;
  badge?: string;
  difficulty?: "easy" | "medium" | "hard";
}

export interface TopicQuizLayoutProps {
  title?: string;
  subtitle?: string;
  questions: TopicQuizQuestion[];
  onComplete?: (score: number, total: number) => void;
  className?: string;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export function TopicQuizLayout({
  title = "Practice Questions & Knowledge Check",
  subtitle = "Test your understanding with instant evaluation, full answers, and detailed NCERT-aligned explanations.",
  questions,
  onComplete,
  className = "",
}: TopicQuizLayoutProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string | number, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string | number, boolean>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  if (!questions || questions.length === 0) {
    return null;
  }

  const currentQ = questions[currentIdx] || questions[0];
  const qId = currentQ.id;

  const selectedOptionIdx = selectedAnswers[qId];
  const isSubmitted = !!submittedQuestions[qId];
  const isCorrect = isSubmitted && selectedOptionIdx === currentQ.correctIndex;

  // Normalized options
  const normalizedOptions = currentQ.options.map((opt, i) => {
    if (typeof opt === "string") {
      return {
        label: OPTION_LETTERS[i] || `${i + 1}`,
        text: opt,
      };
    }
    return {
      label: opt.label || OPTION_LETTERS[i] || `${i + 1}`,
      text: opt.text,
    };
  });

  // Calculate score
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(submittedQuestions).length;
  const correctCount = questions.filter(
    (q) => submittedQuestions[q.id] && selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qId]: idx,
    }));
  };

  const handleCheckAnswer = () => {
    if (selectedOptionIdx === undefined) return;
    const newSubmitted = {
      ...submittedQuestions,
      [qId]: true,
    };
    setSubmittedQuestions(newSubmitted);

    // If this was the last question submitted, notify onComplete if needed
    if (Object.keys(newSubmitted).length === totalQuestions && onComplete) {
      const finalScore = questions.filter(
        (q) => newSubmitted[q.id] && selectedAnswers[q.id] === q.correctIndex
      ).length;
      onComplete(finalScore, totalQuestions);
    }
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

  const handleJumpTo = (idx: number) => {
    setCurrentIdx(idx);
    setShowSummary(false);
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  // --------------------------------------------------------------------------
  // Summary View
  // --------------------------------------------------------------------------
  if (showSummary) {
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    return (
      <div className={`w-full bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs ${className}`}>
        {/* Header */}
        <div className="text-center space-y-3 pb-6 border-b border-[#E5E5E5]">
          <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mx-auto text-[#C0222E]">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-black tracking-tight">
              Topic Practice Completed!
            </h3>
            <p className="text-xs sm:text-sm text-black mt-1">
              You scored{" "}
              <strong className="text-black font-bold">
                {correctCount} / {totalQuestions}
              </strong>{" "}
              ({percentage}%)
            </p>
          </div>
        </div>

        {/* Breakdown List */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-black">
            Question Summary
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {questions.map((q, idx) => {
              const answered = !!submittedQuestions[q.id];
              const wasCorrect = answered && selectedAnswers[q.id] === q.correctIndex;

              return (
                <button
                  key={q.id}
                  onClick={() => handleJumpTo(idx)}
                  className="flex items-center justify-between p-3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] hover:bg-slate-100 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span className="w-6 h-6 rounded-md bg-white border border-[#E0E0E0] text-xs font-bold flex items-center justify-center text-black shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-medium text-black truncate">
                      {q.question}
                    </span>
                  </div>
                  <div>
                    {wasCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        <Check className="w-3 h-3" /> Correct
                      </span>
                    ) : answered ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C0222E] bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                        <XCircle className="w-3 h-3" /> Incorrect
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-black">
                        Skipped
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleRestart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#E5E5E5] bg-white hover:bg-slate-50 text-xs font-semibold text-black transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Quiz</span>
          </button>

          <button
            onClick={() => handleJumpTo(0)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#C0222E] hover:bg-[#a61a24] text-xs font-bold text-white transition-all cursor-pointer shadow-2xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Review All Explanations</span>
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // Main Interactive Quiz View
  // --------------------------------------------------------------------------
  const correctLetter = OPTION_LETTERS[currentQ.correctIndex] || `${currentQ.correctIndex + 1}`;
  const correctOptionText =
    typeof currentQ.options[currentQ.correctIndex] === "string"
      ? (currentQ.options[currentQ.correctIndex] as string)
      : (currentQ.options[currentQ.correctIndex] as TopicQuizOption)?.text;

  return (
    <div className={`w-full bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs ${className}`}>
      {/* Quiz Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md">
              Knowledge Check
            </span>
            {currentQ.badge && (
              <span className="text-[11px] font-medium text-black bg-slate-100 px-2 py-0.5 rounded-md">
                {currentQ.badge}
              </span>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight mt-1.5">
            {title}
          </h3>
          <p className="text-xs text-black mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <span className="text-xs text-black block font-medium">Score</span>
            <span className="text-sm font-bold text-black">
              {correctCount} / {answeredCount}
            </span>
          </div>
          <button
            onClick={handleRestart}
            title="Reset Quiz"
            className="p-2 rounded-lg border border-[#E5E5E5] text-black hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Question Number Pills Navigation */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {questions.map((q, idx) => {
          const isActive = idx === currentIdx;
          const isQSubmitted = !!submittedQuestions[q.id];
          const isQCorrect = isQSubmitted && selectedAnswers[q.id] === q.correctIndex;

          let pillStyle = "border-[#E5E5E5] bg-[#FAFAFA] text-black hover:border-slate-400";
          if (isActive) {
            pillStyle = "border-black bg-black text-white font-bold shadow-xs";
          } else if (isQSubmitted && isQCorrect) {
            pillStyle = "border-emerald-300 bg-emerald-50 text-emerald-700 font-semibold";
          } else if (isQSubmitted && !isQCorrect) {
            pillStyle = "border-rose-200 bg-rose-50 text-[#C0222E] font-semibold";
          } else if (selectedAnswers[q.id] !== undefined) {
            pillStyle = "border-slate-400 bg-slate-100 text-black";
          }

          return (
            <button
              key={q.id}
              onClick={() => handleJumpTo(idx)}
              className={`w-8 h-8 rounded-lg text-xs border flex items-center justify-center transition-all cursor-pointer ${pillStyle}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="space-y-4">
        {/* Question Prompt */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#C0222E] uppercase tracking-wide">
            Question {currentIdx + 1} of {totalQuestions}
          </span>
          <h4 className="text-base sm:text-lg font-semibold text-black leading-snug">
            {currentQ.question}
          </h4>
        </div>

        {/* Options List */}
        <div className="space-y-2.5">
          {normalizedOptions.map((opt, i) => {
            const isSelected = selectedOptionIdx === i;
            const isThisOptionCorrect = i === currentQ.correctIndex;

            let cardStyle = "border-[#E5E5E5] bg-white hover:border-slate-400 hover:bg-[#FAFAFA] text-black";
            let letterStyle = "bg-slate-100 text-black border-slate-200";

            if (isSubmitted) {
              if (isThisOptionCorrect) {
                cardStyle = "border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium";
                letterStyle = "bg-emerald-600 text-white border-emerald-600";
              } else if (isSelected && !isThisOptionCorrect) {
                cardStyle = "border-[#C0222E] bg-rose-50/70 text-rose-950 font-medium";
                letterStyle = "bg-[#C0222E] text-white border-[#C0222E]";
              } else {
                cardStyle = "border-[#EAEAEA] bg-white text-black/40 opacity-60";
                letterStyle = "bg-slate-100 text-black/40 border-slate-200";
              }
            } else if (isSelected) {
              cardStyle = "border-black bg-slate-50 text-black shadow-xs font-medium";
              letterStyle = "bg-black text-white border-black";
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelectOption(i)}
                disabled={isSubmitted}
                className={`w-full p-3.5 sm:p-4 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${cardStyle} ${
                  isSubmitted ? "cursor-default" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${letterStyle}`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed">
                    {opt.text}
                  </span>
                </div>

                {isSubmitted && isThisOptionCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {isSubmitted && isSelected && !isThisOptionCorrect && (
                  <XCircle className="w-4 h-4 text-[#C0222E] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Answer & Explanation Card (Rendered Once Answer is Checked) */}
      {isSubmitted && (
        <div
          className={`p-4 sm:p-5 rounded-xl border space-y-2 transition-all ${
            isCorrect
              ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
              : "bg-rose-50/50 border-rose-200 text-rose-950"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">Correct Answer!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-[#C0222E]" />
                  <span className="text-[#C0222E]">
                    Incorrect • Correct Answer is Option ({correctLetter})
                  </span>
                </>
              )}
            </div>
            {!isCorrect && (
              <span className="text-[11px] font-semibold text-black bg-white/80 px-2 py-0.5 rounded border border-rose-200">
                {correctLetter}: {correctOptionText}
              </span>
            )}
          </div>

          <div className="text-xs sm:text-sm text-black leading-relaxed pt-1 border-t border-black/5">
            <strong className="text-black block font-semibold mb-0.5">
              Explanation:
            </strong>
            {currentQ.explanation}
          </div>
        </div>
      )}

      {/* Action Footer Navigation */}
      <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          {currentIdx > 0 && (
            <button
              onClick={handlePrevious}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E5E5] bg-white hover:bg-slate-50 text-xs font-semibold text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          {!isSubmitted ? (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedOptionIdx === undefined}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white transition-all cursor-pointer shadow-2xs"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Check Answer</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#C0222E] hover:bg-[#a61a24] text-xs font-bold text-white transition-all cursor-pointer shadow-2xs"
            >
              <span>
                {currentIdx < totalQuestions - 1 ? "Next Question" : "View Results"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
