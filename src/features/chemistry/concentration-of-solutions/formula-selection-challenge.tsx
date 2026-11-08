"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { SELECTION_CHALLENGES } from "./data/concentration-data";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";
import {
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export function FormulaSelectionChallenge() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const problem = SELECTION_CHALLENGES[currentIdx];
  const selectedOption = problem.options.find((o) => o.id === selectedOptionId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  const handleSelectOption = (optId: string) => {
    if (submitted) return;
    setSelectedOptionId(optId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    setSubmitted(true);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % SELECTION_CHALLENGES.length);
    setSelectedOptionId(null);
    setShowHint(false);
    setSubmitted(false);
  };

  const handleReset = () => {
    setSelectedOptionId(null);
    setShowHint(false);
    setSubmitted(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Problem {currentIdx + 1} of {SELECTION_CHALLENGES.length}
          </span>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E5E5] bg-white hover:bg-slate-50 text-[#333333] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Problem Scenario */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Problem Scenario:
          </span>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">
            {problem.scenario}
          </p>
        </div>

        {/* Given Data Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-slate-500">Given Data:</span>
          {problem.givenData.map((d, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700 shadow-2xs"
            >
              <strong>{d.label}:</strong> {d.value}
            </span>
          ))}
        </div>
      </div>

      {/* Target Question */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
          {problem.targetPrompt}
        </label>

        {/* Options List */}
        <div className="space-y-3">
          {problem.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let borderStyle = "border-slate-200 hover:border-slate-300 bg-white";
            if (submitted) {
              if (opt.isCorrect) borderStyle = "border-emerald-500 bg-emerald-50/50";
              else if (isSelected && !opt.isCorrect) borderStyle = "border-red-500 bg-red-50/50";
            } else if (isSelected) {
              borderStyle = "border-[#C0222E] bg-red-50/20 shadow-2xs";
            }

            return (
              <div
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${borderStyle}`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                        isSelected
                          ? "border-[#C0222E] bg-[#C0222E] text-white"
                          : "border-slate-300"
                      }`}
                    >
                      {isSelected ? "•" : ""}
                    </span>
                    <span className="font-bold text-slate-900 text-sm">{opt.unitName}</span>
                  </div>
                  <div className="font-mono text-slate-600 pl-6">
                    <MathFormula expression={opt.formulaLatex} display={false} />
                  </div>
                </div>

                {submitted && opt.isCorrect && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs shrink-0">
                    <CheckCircle2 className="w-4 h-4" /> Correct Formula
                  </span>
                )}
                {submitted && isSelected && !opt.isCorrect && (
                  <span className="inline-flex items-center gap-1 text-red-600 font-semibold text-xs shrink-0">
                    <AlertCircle className="w-4 h-4" /> Incorrect Selection
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hints & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          onClick={() => setShowHint(!showHint)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
        >
          <Lightbulb className="w-4 h-4" />
          <span>{showHint ? "Hide Hint" : "Need a Hint?"}</span>
        </button>

        <div className="flex items-center gap-2">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedOptionId}
              className="px-5 py-2.5 bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-2xs"
            >
              Verify Selection
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-black hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-2xs"
            >
              <span>Next Challenge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Hint Display */}
      {showHint && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{problem.hint}</span>
        </div>
      )}

      {/* Solution Display on Submission */}
      {submitted && (
        <div
          className={`p-5 rounded-xl border space-y-3 animate-in fade-in duration-200 ${
            isCorrect ? "bg-emerald-50/60 border-emerald-200" : "bg-red-50/50 border-red-200"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            {isCorrect ? (
              <span className="text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Correct Analysis!
              </span>
            ) : (
              <span className="text-red-700 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-red-600" />
                Review the Concept:
              </span>
            )}
          </div>

          <p className="text-xs text-slate-700">{selectedOption?.explanation}</p>

          <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-1.5 font-mono text-xs">
            {problem.solutionSteps.map((st, i) => (
              <div key={i}>
                <MathFormula expression={st} display={false} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
