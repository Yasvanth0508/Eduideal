"use client";

import React, { useState } from "react";
import { HENRY_PRACTICE_PROBLEMS, PracticeProblem } from "../data/henrys-law-data";
import { MathFormula } from "@/components/ui/math-formula";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";

export function NumericalPractice() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [studentInput, setStudentInput] = useState<string>("");
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const problem: PracticeProblem = HENRY_PRACTICE_PROBLEMS[currentIdx];

  const handleCheck = () => {
    const val = parseFloat(studentInput);
    if (isNaN(val)) return;

    const diff = Math.abs(val - problem.expectedAnswer);
    const correct = diff <= problem.tolerance;

    setIsCorrect(correct);
    setIsAnswerChecked(true);
    if (!correct) {
      setShowSolution(true);
    }
  };

  const handleNextProblem = () => {
    if (currentIdx < HENRY_PRACTICE_PROBLEMS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setStudentInput("");
      setIsAnswerChecked(false);
      setIsCorrect(false);
      setShowSolution(false);
    }
  };

  const handlePrevProblem = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setStudentInput("");
      setIsAnswerChecked(false);
      setIsCorrect(false);
      setShowSolution(false);
    }
  };

  const handleResetCurrent = () => {
    setStudentInput("");
    setIsAnswerChecked(false);
    setIsCorrect(false);
    setShowSolution(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Section 1.3.2 Numerical Exercises
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Henry&apos;s Law Numerical Problem Practice
          </h3>
          <p className="text-xs text-slate-600">
            Work through CBSE examination problems on Henry&apos;s law calculations, unit conversions, and solubility comparisons.
          </p>
        </div>

        {/* Problem Indicator Tabs */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
          {HENRY_PRACTICE_PROBLEMS.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setCurrentIdx(idx);
                setStudentInput("");
                setIsAnswerChecked(false);
                setShowSolution(false);
              }}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                idx === currentIdx
                  ? "bg-[#C0222E] text-white border-[#C0222E] shadow-2xs"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
              title={`Jump to ${p.title}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Problem Card */}
      <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-200 space-y-4">
        {/* Title & Difficulty Badge */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-900 font-mono">
            Problem {currentIdx + 1} of {HENRY_PRACTICE_PROBLEMS.length}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-red-50 text-[#C0222E] border border-red-200">
            {problem.difficulty}
          </span>
        </div>

        {/* Problem Statement */}
        <p className="text-sm font-semibold text-slate-900 leading-relaxed">
          {problem.statement}
        </p>

        {/* Given Parameters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {problem.given.map((g, idx) => (
            <div
              key={idx}
              className="p-2.5 bg-white rounded-lg border border-slate-200 text-xs space-y-0.5"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {g.label}
              </span>
              <span className="font-mono font-bold text-slate-800">{g.value}</span>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="pt-2 border-t border-slate-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 space-y-1">
              <label className="text-xs font-bold text-slate-800 block">
                Enter Your Calculated Answer ({problem.unit}):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="any"
                  value={studentInput}
                  onChange={(e) => setStudentInput(e.target.value)}
                  placeholder={`Value in ${problem.unit}`}
                  disabled={isAnswerChecked && isCorrect}
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-[#C0222E]"
                />
                <button
                  type="button"
                  onClick={handleCheck}
                  disabled={!studentInput || (isAnswerChecked && isCorrect)}
                  className="px-5 py-2 bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-40 text-white rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  Check
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSolution(!showSolution)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg bg-white transition-colors cursor-pointer self-start sm:self-end mt-1 sm:mt-0"
            >
              {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-slate-500" />}
              <span>{showSolution ? "Hide Solution" : "Show Full Solution"}</span>
            </button>
          </div>

          {/* Validation Feedback */}
          {isAnswerChecked && (
            <div
              className={`p-3 rounded-lg border text-xs flex items-center justify-between gap-2 animate-fadeIn ${
                isCorrect
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-red-50 border-red-300 text-red-900"
              }`}
            >
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      <strong>Correct!</strong> Your value of {studentInput} {problem.unit} matches the expected answer ({problem.expectedAnswer} {problem.unit}).
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>
                      <strong>Incorrect or imprecise:</strong> Expected ~{problem.expectedAnswer} {problem.unit}. Inspect the step-by-step solution below.
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={handleResetCurrent}
                className="text-[11px] underline font-semibold hover:text-black shrink-0"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Step-by-Step KaTeX Worked Solution */}
        {showSolution && (
          <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-3 animate-fadeIn text-xs">
            <span className="font-bold uppercase tracking-wider text-[11px] text-[#C0222E] block">
              Step-by-Step CBSE Solution:
            </span>
            <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200/80">
              {problem.stepByStepSolution.map((st, i) => (
                <div key={i} className="text-slate-800 leading-relaxed">
                  <MathFormula expression={st} display={false} />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50/50 p-2.5 rounded border border-slate-200">
              <span className="font-bold text-slate-800">Scientific Takeaway: </span>
              {problem.scientificTakeaway}
            </p>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={handlePrevProblem}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Problem</span>
          </button>

          <span className="text-[11px] text-slate-500 font-mono">
            Problem {currentIdx + 1} of {HENRY_PRACTICE_PROBLEMS.length}
          </span>

          <button
            type="button"
            disabled={currentIdx === HENRY_PRACTICE_PROBLEMS.length - 1}
            onClick={handleNextProblem}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Next Problem</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
