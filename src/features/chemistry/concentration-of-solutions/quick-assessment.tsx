"use client";

import React, { useState } from "react";
import { ASSESSMENT_QUIZ } from "./data/concentration-data";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";
import { CheckCircle2, AlertCircle, ArrowRight, RotateCcw, Trophy, Award } from "lucide-react";

export function QuickAssessment() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const question = ASSESSMENT_QUIZ[currentIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleConfirm = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < ASSESSMENT_QUIZ.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
        <div className="text-xs font-semibold text-slate-700">
          Question {currentIdx + 1} of {ASSESSMENT_QUIZ.length}
        </div>

        {!quizFinished && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-700">
              Score: {score} / {currentIdx + (isAnswered ? 1 : 0)}
            </span>
          </div>
        )}
      </div>

      {!quizFinished ? (
        <div className="space-y-5">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono text-slate-500">
              <span>Question {currentIdx + 1} of {ASSESSMENT_QUIZ.length}</span>
              <span>{Math.round(((currentIdx + 1) / ASSESSMENT_QUIZ.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
              <div
                className="bg-[#C0222E] h-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / ASSESSMENT_QUIZ.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-5 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
              Category: {question.category}
            </span>
            <p className="text-sm font-semibold text-slate-900 leading-relaxed">
              {question.question}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {question.options.map((opt, i) => {
              const isSelected = selectedOption === i;
              let style = "border-slate-200 hover:border-slate-300 bg-white";

              if (isAnswered) {
                if (i === question.correctIndex) {
                  style = "border-emerald-500 bg-emerald-50/60 font-semibold text-emerald-900";
                } else if (isSelected && i !== question.correctIndex) {
                  style = "border-red-400 bg-red-50/60 text-red-900";
                }
              } else if (isSelected) {
                style = "border-[#C0222E] bg-red-50/20 shadow-2xs";
              }

              return (
                <div
                  key={i}
                  onClick={() => handleSelect(i)}
                  className={`p-3.5 rounded-xl border transition-all text-xs cursor-pointer flex items-center justify-between gap-3 ${style}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold text-[11px] shrink-0 ${
                        isSelected
                          ? "border-[#C0222E] bg-[#C0222E] text-white"
                          : "border-slate-300 text-slate-500"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </div>

                  {isAnswered && i === question.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isSelected && i !== question.correctIndex && (
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div
              className={`p-4 rounded-xl border space-y-1.5 text-xs animate-in fade-in duration-200 ${
                selectedOption === question.correctIndex
                  ? "bg-emerald-50/50 border-emerald-200 text-emerald-900"
                  : "bg-red-50/40 border-red-200 text-red-900"
              }`}
            >
              <span className="font-bold uppercase tracking-wider text-[11px] block">
                {selectedOption === question.correctIndex ? "Correct Explanation:" : "Concept Clarification:"}
              </span>
              <p className="leading-relaxed text-slate-700">{question.explanation}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end pt-2">
            {!isAnswered ? (
              <button
                onClick={handleConfirm}
                disabled={selectedOption === null}
                className="px-5 py-2.5 bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-2xs"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-black hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-2xs"
              >
                <span>{currentIdx < ASSESSMENT_QUIZ.length - 1 ? "Next Question" : "View Final Score"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Completed Results Screen */
        <div className="p-8 text-center space-y-5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl">
          <div className="w-14 h-14 bg-red-50 text-[#C0222E] rounded-full flex items-center justify-center mx-auto border border-red-200 shadow-2xs">
            <Trophy className="w-7 h-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">Assessment Complete!</h3>
            <p className="text-xs text-slate-600 mt-1">
              You scored <strong className="text-[#C0222E] text-base">{score}</strong> out of{" "}
              <strong>{ASSESSMENT_QUIZ.length}</strong> (
              {Math.round((score / ASSESSMENT_QUIZ.length) * 100)}%)
            </p>
          </div>

          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            {score >= 8
              ? "Outstanding mastery of Class 12 concentration concepts! You demonstrate strong comprehension of temperature effects, mole fraction laws, and volumetric metrics."
              : "Good effort! Review the temperature invariance table and the Universal Calculator presets to reinforce subtle distinctions between Molarity and Molality."}
          </p>

          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C0222E] hover:bg-[#a61a24] text-white rounded-xl text-xs font-bold transition-all shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Assessment</span>
          </button>
        </div>
      )}
    </div>
  );
}
