"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { CONCENTRATION_FORMULAS } from "./data/concentration-data";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";
import { Copy, Check, Printer, FileText, CheckCircle2 } from "lucide-react";

export function FormulaRevisionSheet() {
  const [copiedAll, setCopiedAll] = useState<boolean>(false);

  const handleCopyAll = () => {
    const text = CONCENTRATION_FORMULAS.map(
      (f, i) => `${i + 1}. ${f.name} (${f.unit}):\n   ${f.formulaLatex}\n   Temp Dependent: ${f.temperatureDependent ? "Yes" : "No"}`
    ).join("\n\n");

    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs print:border-none print:shadow-none">
      {/* Action Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5] print:hidden">
        <span className="text-xs font-semibold text-slate-700">
          7 Core Concentration Formulas
        </span>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedAll ? "Copied All!" : "Copy Formula Sheet"}</span>
          </button>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E5E5] bg-white hover:bg-slate-50 text-slate-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Sheet</span>
          </button>
        </div>
      </div>

      {/* Grid of 7 Formula Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CONCENTRATION_FORMULAS.map((f, idx) => (
          <div
            key={f.key}
            className="p-4 bg-[#FAFAFA] border border-slate-200/80 rounded-xl space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-red-100 text-[#C0222E] flex items-center justify-center text-[10px] font-mono">
                    {idx + 1}
                  </span>
                  {f.name}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    f.temperatureDependent
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {f.temperatureDependent ? "Temp: Yes" : "Temp: No"}
                </span>
              </div>

              <div className="bg-white p-2.5 rounded-lg border border-slate-200/70 text-center font-mono text-xs overflow-x-auto scrollbar-none">
                <MathFormula expression={f.formulaLatex} display={true} className="text-xs" />
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">{f.definition}</p>
            </div>

            <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>Standard Unit: <strong>{f.unit}</strong></span>
              <span className="text-[#C0222E] font-semibold">{f.symbol}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
