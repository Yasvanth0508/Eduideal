"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { PRACTICE_QUESTIONS } from "./data/concentration-data";
import { ConcentrationUnitKey } from "./types";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";
import {
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  BookOpen,
} from "lucide-react";

export function NumericalPractice() {
  const [activeUnit, setActiveUnit] = useState<string>("all");
  const [activeDifficulty, setActiveDifficulty] = useState<string>("all");
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const [userAnswer, setUserAnswer] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  // Filter questions
  const filtered = PRACTICE_QUESTIONS.filter((q) => {
    const unitMatch = activeUnit === "all" || q.unitKey === activeUnit;
    const diffMatch = activeDifficulty === "all" || q.difficulty === activeDifficulty;
    return unitMatch && diffMatch;
  });

  const question = filtered[currentIdx] || filtered[0] || PRACTICE_QUESTIONS[0];

  const handleCheck = () => {
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx < filtered.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setCurrentIdx(0);
    }
    setUserAnswer("");
    setIsSubmitted(false);
    setShowHint(false);
    setShowSolution(false);
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
    setUserAnswer("");
    setIsSubmitted(false);
    setShowHint(false);
    setShowSolution(false);
  };

  const numVal = parseFloat(userAnswer);
  const isCorrect =
    !isNaN(numVal) &&
    Math.abs(numVal - question.expectedAnswer) <= question.tolerance;

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
      {/* Filters & Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
        <div className="text-xs font-semibold text-slate-700">
          Showing Question {currentIdx + 1} of {filtered.length}
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <select
            value={activeUnit}
            onChange={(e) => {
              setActiveUnit(e.target.value);
              setCurrentIdx(0);
              setIsSubmitted(false);
            }}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none"
          >
            <option value="all">All Concentration Units</option>
            <option value="mass-percent">Mass % (w/w)</option>
            <option value="volume-percent">Volume % (v/v)</option>
            <option value="mass-by-volume">Mass/Vol % (w/v)</option>
            <option value="ppm">Parts Per Million (ppm)</option>
            <option value="mole-fraction">Mole Fraction (x)</option>
            <option value="molarity">Molarity (M)</option>
            <option value="molality">Molality (m)</option>
          </select>

          <select
            value={activeDifficulty}
            onChange={(e) => {
              setActiveDifficulty(e.target.value);
              setCurrentIdx(0);
              setIsSubmitted(false);
            }}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-50 text-[#C0222E] border border-red-200 font-mono">
              {question.unitKey}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                question.difficulty === "easy"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : question.difficulty === "medium"
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "bg-purple-50 text-purple-700 border border-purple-200"
              }`}
            >
              {question.difficulty}
            </span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Question {currentIdx + 1} of {filtered.length}
          </span>
        </div>

        <p className="text-sm font-semibold text-slate-900 leading-relaxed">
          {question.question}
        </p>

        <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs text-slate-600 font-mono">
          <span className="font-bold text-slate-800">Given: </span>
          {question.given}
        </div>

        {/* Input & Check */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-700">Your Answer:</span>
            <div className="relative">
              <input
                type="number"
                step="any"
                value={userAnswer}
                onChange={(e) => {
                  setUserAnswer(e.target.value);
                  setIsSubmitted(false);
                }}
                placeholder="Enter value"
                className="w-32 px-3 py-1.5 bg-white border border-[#E5E5E5] rounded-lg text-sm font-mono focus:outline-none focus:ring-1 focus:ring-black text-right"
              />
              <span className="ml-2 text-xs font-mono font-bold text-slate-500">
                {question.unit}
              </span>
            </div>
            <button
              onClick={handleCheck}
              disabled={!userAnswer}
              className="px-4 py-1.5 bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all shadow-2xs"
            >
              Check Answer
            </button>
          </div>

          {/* Hint & Solution Toggles */}
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-amber-700 hover:text-amber-800 font-medium flex items-center gap-1"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? "Hide Hint" : "Hint"}</span>
            </button>
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="text-blue-700 hover:text-blue-800 font-medium flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{showSolution ? "Hide Solution" : "Full Solution"}</span>
            </button>
          </div>
        </div>

        {/* Hint Box */}
        {showHint && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{question.formulaHint}</span>
          </div>
        )}

        {/* Feedback on Check */}
        {isSubmitted && (
          <div
            className={`p-3.5 rounded-lg border flex items-center justify-between text-xs font-medium animate-in fade-in duration-200 ${
              isCorrect
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>
                    <strong>Excellent!</strong> Correct answer ({question.expectedAnswer} {question.unit}).
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span>
                    <strong>Incorrect:</strong> Try recalculating or inspect the formula hint. Expected ~{question.expectedAnswer} {question.unit}.
                  </span>
                </>
              )}
            </div>

            <button
              onClick={() => setShowSolution(true)}
              className="underline text-xs font-semibold"
            >
              View Solution Steps
            </button>
          </div>
        )}

        {/* Step-by-Step Worked Solution */}
        {showSolution && (
          <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs font-mono animate-in fade-in duration-200">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">
              Step-by-Step Worked Solution:
            </span>
            <div className="space-y-1.5 pt-1">
              {question.stepByStepSolution.map((st, i) => (
                <div key={i} className="p-2 bg-slate-50 rounded border border-slate-200/70">
                  <MathFormula expression={st} display={false} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Question</span>
        </button>

        <button
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-black hover:bg-slate-800 text-white transition-colors"
        >
          <span>Next Question</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
