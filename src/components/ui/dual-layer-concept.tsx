"use client";

import React from "react";
import { BookOpen, Lightbulb, HelpCircle, Calculator, CheckCircle2 } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

export interface TerminologyItem {
  term: string;
  meaning: string;
}

export interface VariableItem {
  symbol: string;
  name: string;
  description: string;
}

export interface FormulaBreakdownData {
  equation: string;
  equationNumber?: string;
  variables: VariableItem[];
  physicalMeaning: string;
  numericalExample?: {
    title: string;
    givens: string;
    steps: { label: string; formula: string; result: string }[];
    finalAnswer: string;
  };
}

export interface DualLayerConceptProps {
  id?: string;
  title?: string;
  ncertReference?: string; // e.g. "NCERT Class 12 • Section 1.4.1 • Page 9"
  originalContent: React.ReactNode;
  simpleExplanation: React.ReactNode;
  keyTakeaway?: string;
  terminology?: TerminologyItem[];
  formulaBreakdown?: FormulaBreakdownData;
  className?: string;
}

export function DualLayerConcept({
  id,
  title,
  ncertReference,
  originalContent,
  simpleExplanation,
  keyTakeaway,
  terminology,
  formulaBreakdown,
  className = "",
}: DualLayerConceptProps) {
  return (
    <article
      id={id}
      className={`bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all space-y-0 ${className}`}
    >
      {/* Optional Concept Header Banner */}
      {title && (
        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 tracking-tight">
            {title}
          </h3>
          {ncertReference && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-200/80 text-slate-700">
              <BookOpen className="w-3 h-3 text-[#C0222E]" />
              {ncertReference}
            </span>
          )}
        </div>
      )}

      {/* ========================================================
          LAYER 1: ORIGINAL NCERT TEXTBOOK CONTENT
          ======================================================== */}
      <div className="p-5 sm:p-6 bg-[#FCFDFD] border-b border-slate-200">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-200/80 shadow-2xs">
            <span className="text-base leading-none">📖</span>
            Original NCERT Content
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            (Exact verbatim textbook wording &amp; laws)
          </span>
        </div>

        {/* NCERT Content Body */}
        <div className="text-slate-900 text-sm sm:text-[15px] leading-relaxed font-serif pl-3 sm:pl-4 border-l-3 border-amber-500/80 italic space-y-2.5">
          {originalContent}
        </div>
      </div>

      {/* ========================================================
          LAYER 2: SIMPLE ENGLISH EXPLANATION
          ======================================================== */}
      <div className="p-5 sm:p-6 bg-white space-y-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-900 border border-emerald-200/80 shadow-2xs">
            <span className="text-base leading-none">💡</span>
            Understand It Simply
          </span>
          <span className="text-[11px] text-slate-500 font-medium">
            (Beginner-friendly breakdown, analogies &amp; intuition)
          </span>
        </div>

        {/* Simple Explanation Body */}
        <div className="text-slate-700 text-sm leading-relaxed space-y-3 font-sans">
          {simpleExplanation}
        </div>

        {/* Difficult Terminology Glossary */}
        {terminology && terminology.length > 0 && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800">
              <HelpCircle className="w-3.5 h-3.5 text-teal-600" />
              <span>Scientific Vocabulary for Beginners</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {terminology.map((t, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                  <span className="font-bold text-teal-800 block mb-0.5">{t.term}</span>
                  <span className="text-slate-600 text-[11px] leading-normal">{t.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formula Explanation Rule */}
        {formulaBreakdown && (
          <div className="mt-4 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                <Calculator className="w-4 h-4 text-[#C0222E]" />
                <span>Formula Breakdown &amp; Physical Meaning</span>
              </div>
              {formulaBreakdown.equationNumber && (
                <span className="text-[11px] font-mono font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {formulaBreakdown.equationNumber}
                </span>
              )}
            </div>

            {/* Step 1: Original Formula Display */}
            <div className="p-3 bg-white rounded-xl border border-slate-200 text-center shadow-2xs">
              <MathFormula expression={formulaBreakdown.equation} display={true} />
            </div>

            {/* Step 2: Individual Variable Breakdown */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                Individual Variable Breakdown:
              </span>
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs bg-white">
                  <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-2 w-20">Symbol</th>
                      <th className="p-2 w-44">Name</th>
                      <th className="p-2">Physical Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {formulaBreakdown.variables.map((v, idx) => (
                      <tr key={idx}>
                        <td className="p-2 font-mono font-bold text-teal-700">
                          <MathFormula expression={v.symbol} display={false} />
                        </td>
                        <td className="p-2 font-semibold text-slate-900">{v.name}</td>
                        <td className="p-2 text-slate-600 text-[11px]">{v.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step 3: Physical Meaning */}
            <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-200 text-xs text-indigo-950 space-y-1">
              <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-900 block">
                Physical Meaning:
              </span>
              <p className="leading-relaxed">{formulaBreakdown.physicalMeaning}</p>
            </div>

            {/* Step 4-6: Numerical Calculation Example */}
            {formulaBreakdown.numericalExample && (
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2.5 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block">
                  Numerical Step-by-Step Demonstration: {formulaBreakdown.numericalExample.title}
                </span>
                <p className="text-xs text-slate-600">
                  <strong>Given values:</strong> {formulaBreakdown.numericalExample.givens}
                </p>

                <div className="space-y-1.5 pt-1">
                  {formulaBreakdown.numericalExample.steps.map((s, stepIdx) => (
                    <div
                      key={stepIdx}
                      className="p-2 bg-slate-50 rounded-lg border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <span className="font-semibold text-slate-700">{s.label}:</span>
                      <span className="font-mono text-slate-900">
                        {s.formula} = <strong className="text-teal-700">{s.result}</strong>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-950 font-bold">
                  <span>Final Calculated Answer:</span>
                  <span className="font-mono text-emerald-800 text-sm">
                    {formulaBreakdown.numericalExample.finalAnswer}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Key Intuitive Takeaway */}
        {keyTakeaway && (
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl flex items-start gap-2.5 text-xs text-amber-950">
            <CheckCircle2 className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="block uppercase tracking-wider text-[10px] text-amber-900">Key Takeaway:</strong>
              <p className="font-semibold text-amber-950 mt-0.5">{keyTakeaway}</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
