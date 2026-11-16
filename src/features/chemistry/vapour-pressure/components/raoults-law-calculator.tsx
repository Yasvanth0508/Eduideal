"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { RotateCcw, ChevronDown, ChevronUp, Sparkles, HelpCircle } from "lucide-react";

interface RaoultsLawCalculatorProps {
  p1Pure: number;
  setP1Pure: (val: number) => void;
  p2Pure: number;
  setP2Pure: (val: number) => void;
  x1: number;
  setX1: (val: number) => void;
  x2: number;
  setX2: (val: number) => void;
  unit: string;
  setUnit: (u: string) => void;
}

export function RaoultsLawCalculator({
  p1Pure,
  setP1Pure,
  p2Pure,
  setP2Pure,
  x1,
  setX1,
  x2,
  setX2,
  unit,
  setUnit,
}: RaoultsLawCalculatorProps) {
  const [showVapourComposition, setShowVapourComposition] = useState<boolean>(true);

  // Partial vapour pressures
  const p1 = Math.round(p1Pure * x1 * 100) / 100;
  const p2 = Math.round(p2Pure * x2 * 100) / 100;
  const pTotal = Math.round((p1 + p2) * 100) / 100;

  // Vapour-phase mole fractions (Dalton's Law: y_i = p_i / p_total)
  const y1 = pTotal > 0 ? Math.round((p1 / pTotal) * 1000) / 1000 : 0;
  const y2 = pTotal > 0 ? Math.round((p2 / pTotal) * 1000) / 1000 : 0;

  // Handlers for mole fraction inputs (ensuring x1 + x2 = 1)
  const handleX1Change = (valStr: string) => {
    const val = parseFloat(valStr);
    if (isNaN(val)) return;
    const clamped = Math.max(0, Math.min(1, Math.round(val * 1000) / 1000));
    setX1(clamped);
    setX2(Math.round((1 - clamped) * 1000) / 1000);
  };

  const handleX2Change = (valStr: string) => {
    const val = parseFloat(valStr);
    if (isNaN(val)) return;
    const clamped = Math.max(0, Math.min(1, Math.round(val * 1000) / 1000));
    setX2(clamped);
    setX1(Math.round((1 - clamped) * 1000) / 1000);
  };

  const handleReset = () => {
    setP1Pure(100);
    setP2Pure(150);
    setX1(0.4);
    setX2(0.6);
    setUnit("kPa");
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-5">
      {/* Widget Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Interactive Widget 1 • Step-by-Step Numerical Engine
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Raoult&apos;s Law Calculator
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Enter pure component vapour pressures and mole fractions to observe how Raoult&apos;s and Dalton&apos;s laws govern total vapour pressure and vapour-phase composition.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Pressure Unit Selector */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setUnit("kPa")}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                unit === "kPa"
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              kPa
            </button>
            <button
              onClick={() => setUnit("mmHg")}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                unit === "mmHg"
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              mmHg
            </button>
          </div>

          <button
            onClick={handleReset}
            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reset to default demonstration values (p°1 = 100, p°2 = 150)"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="px-5 sm:px-6 space-y-5">
        {/* Three Visual Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* ========================================================
              SECTION A: INPUT PANEL (4 cols)
              ======================================================== */}
          <div className="lg:col-span-4 bg-slate-50/70 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                A. Input Panel
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Editable Fields</span>
            </div>

            {/* Pure Vapour Pressure Component 1 */}
            <div className="space-y-1.5">
              <label htmlFor="p1PureInput" className="flex items-center justify-between text-xs font-semibold text-teal-900">
                <span>Pure Vapour Pressure <MathFormula expression="p_1^0" display={false} />:</span>
                <span className="text-[11px] text-slate-500 font-mono">({unit})</span>
              </label>
              <div className="relative">
                <input
                  id="p1PureInput"
                  type="number"
                  min="0"
                  step="1"
                  value={p1Pure}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    if (!isNaN(v) && v >= 0) setP1Pure(v);
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all shadow-2xs"
                  placeholder="e.g. 100"
                />
              </div>
            </div>

            {/* Pure Vapour Pressure Component 2 */}
            <div className="space-y-1.5">
              <label htmlFor="p2PureInput" className="flex items-center justify-between text-xs font-semibold text-indigo-900">
                <span>Pure Vapour Pressure <MathFormula expression="p_2^0" display={false} />:</span>
                <span className="text-[11px] text-slate-500 font-mono">({unit})</span>
              </label>
              <div className="relative">
                <input
                  id="p2PureInput"
                  type="number"
                  min="0"
                  step="1"
                  value={p2Pure}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    if (!isNaN(v) && v >= 0) setP2Pure(v);
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all shadow-2xs"
                  placeholder="e.g. 150"
                />
              </div>
            </div>

            {/* Mole Fraction Component 1 (x1) */}
            <div className="space-y-1.5 pt-1 border-t border-slate-200">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="x1Input" className="font-semibold text-slate-800">
                  Mole Fraction <MathFormula expression="x_1" display={false} /> (Liquid):
                </label>
                <span className="font-mono font-bold text-teal-700">{x1.toFixed(3)}</span>
              </div>
              <input
                id="x1Input"
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={x1}
                onChange={(e) => handleX1Change(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20 focus:border-[#C0222E] transition-all shadow-2xs"
              />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={x1}
                onChange={(e) => handleX1Change(e.target.value)}
                className="w-full accent-teal-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            {/* Mole Fraction Component 2 (x2) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="x2Input" className="font-semibold text-slate-800">
                  Mole Fraction <MathFormula expression="x_2" display={false} /> (Liquid):
                </label>
                <span className="font-mono font-bold text-indigo-700">{x2.toFixed(3)}</span>
              </div>
              <input
                id="x2Input"
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={x2}
                onChange={(e) => handleX2Change(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20 focus:border-[#C0222E] transition-all shadow-2xs"
              />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={x2}
                onChange={(e) => handleX2Change(e.target.value)}
                className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            {/* Validation Constraint Indicator */}
            <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-600">
              <span>Constraint:</span>
              <span className="font-bold text-emerald-700">
                x1 + x2 = {x1.toFixed(3)} + {x2.toFixed(3)} = 1.000
              </span>
            </div>
          </div>

          {/* ========================================================
              SECTION B: LIVE CALCULATION PANEL (5 cols)
              ======================================================== */}
          <div className="lg:col-span-5 bg-slate-50/70 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                B. Live Calculation Panel
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Progressive Steps</span>
            </div>

            {/* Step 1: Component 1 Partial Pressure */}
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-teal-900">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center text-[10px]">1</span>
                  <span>Step 1: Component 1 Partial Pressure (<MathFormula expression="p_1" display={false} />)</span>
                </span>
                <span className="text-[11px] font-mono font-normal text-slate-500">Raoult&apos;s Law</span>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg font-mono text-xs text-slate-700 text-center">
                <MathFormula
                  expression={`p_1 = p_1^0 \\times x_1 = ${p1Pure} \\times ${x1.toFixed(3)} = ${p1} \\text{ ${unit}}`}
                  display={false}
                />
              </div>
            </div>

            {/* Step 2: Component 2 Partial Pressure */}
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-800 flex items-center justify-center text-[10px]">2</span>
                  <span>Step 2: Component 2 Partial Pressure (<MathFormula expression="p_2" display={false} />)</span>
                </span>
                <span className="text-[11px] font-mono font-normal text-slate-500">Raoult&apos;s Law</span>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg font-mono text-xs text-slate-700 text-center">
                <MathFormula
                  expression={`p_2 = p_2^0 \\times x_2 = ${p2Pure} \\times ${x2.toFixed(3)} = ${p2} \\text{ ${unit}}`}
                  display={false}
                />
              </div>
            </div>

            {/* Step 3: Total Vapour Pressure via Dalton's Law */}
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-950">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-emerald-200 text-emerald-900 flex items-center justify-center text-[10px]">3</span>
                  <span>Step 3: Total Vapour Pressure (<MathFormula expression="p_{\\text{total}}" display={false} />)</span>
                </span>
                <span className="text-[11px] font-mono font-normal text-emerald-700">Dalton&apos;s Law</span>
              </div>
              <div className="p-2 bg-white rounded-lg font-mono text-xs font-bold text-emerald-900 text-center border border-emerald-200">
                <MathFormula
                  expression={`p_{\\text{total}} = p_1 + p_2 = ${p1} + ${p2} = ${pTotal} \\text{ ${unit}}`}
                  display={false}
                />
              </div>
              <div className="text-[10px] text-emerald-800 font-mono text-center pt-0.5">
                Equivalent formulation: <MathFormula expression={`p_{\\text{total}} = p_1^0 + (p_2^0 - p_1^0)x_2`} display={false} />
              </div>
            </div>
          </div>

          {/* ========================================================
              SECTION C: RESULTS PANEL (3 cols)
              ======================================================== */}
          <div className="lg:col-span-3 bg-slate-50/70 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  C. Results Panel
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Live Summary</span>
              </div>

              {/* Total Vapour Pressure Card (Highlighted Primary Result) */}
              <div className="p-4 bg-[#C0222E]/5 border-2 border-[#C0222E] rounded-xl text-center space-y-1 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C0222E] block">
                  Total Vapour Pressure p(total)
                </span>
                <div className="text-2xl font-black font-mono text-slate-900">
                  {pTotal} <span className="text-sm font-semibold text-slate-600">{unit}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono block">
                  Primary Equilibrium Pressure
                </span>
              </div>

              {/* Component Results Grid */}
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="p-2.5 bg-white rounded-xl border border-teal-200 text-center">
                  <span className="text-[10px] font-bold text-teal-800 uppercase block">
                    Component 1 (p1)
                  </span>
                  <span className="text-sm font-mono font-bold text-teal-700 block mt-0.5">
                    {p1} {unit}
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono block">
                    {pTotal > 0 ? ((p1 / pTotal) * 100).toFixed(1) : 0}% of total
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-indigo-200 text-center">
                  <span className="text-[10px] font-bold text-indigo-800 uppercase block">
                    Component 2 (p2)
                  </span>
                  <span className="text-sm font-mono font-bold text-indigo-700 block mt-0.5">
                    {p2} {unit}
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono block">
                    {pTotal > 0 ? ((p2 / pTotal) * 100).toFixed(1) : 0}% of total
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Status Note */}
            <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-[11px] text-slate-600 leading-snug">
              {p1Pure > p2Pure ? (
                <span>Component 1 is more volatile (<MathFormula expression="p_1^0 > p_2^0" display={false} />).</span>
              ) : p2Pure > p1Pure ? (
                <span>Component 2 is more volatile (<MathFormula expression="p_2^0 > p_1^0" display={false} />).</span>
              ) : (
                <span>Both components have identical pure vapour pressures.</span>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================
            ADDITIONAL INTERACTIVE FUNCTIONALITY: VAPOUR COMPOSITION
            ======================================================== */}
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C0222E]" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Vapour-Phase Composition (Dalton&apos;s Law Analysis)
              </span>
            </div>

            <button
              onClick={() => setShowVapourComposition((prev) => !prev)}
              className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{showVapourComposition ? "Hide Vapour Composition" : "Show Vapour Composition"}</span>
              {showVapourComposition ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showVapourComposition && (
            <div className="space-y-4 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* y1 calculation */}
                <div className="p-3 bg-white rounded-xl border border-teal-200 space-y-1">
                  <span className="font-bold text-teal-800 text-[11px] uppercase block">
                    Mole Fraction y1 (in Vapour):
                  </span>
                  <div className="font-mono text-sm font-bold text-teal-700">
                    y1 = p1 / p(total) = {p1} / {pTotal} = {y1.toFixed(3)}
                  </div>
                  <span className="text-[10px] text-slate-500 block">
                    {Math.round(y1 * 100)}% of vapour molecules
                  </span>
                </div>

                {/* y2 calculation */}
                <div className="p-3 bg-white rounded-xl border border-indigo-200 space-y-1">
                  <span className="font-bold text-indigo-800 text-[11px] uppercase block">
                    Mole Fraction y2 (in Vapour):
                  </span>
                  <div className="font-mono text-sm font-bold text-indigo-700">
                    y2 = p2 / p(total) = {p2} / {pTotal} = {y2.toFixed(3)}
                  </div>
                  <span className="text-[10px] text-slate-500 block">
                    {Math.round(y2 * 100)}% of vapour molecules
                  </span>
                </div>

                {/* Unity check */}
                <div className="p-3 bg-white rounded-xl border border-emerald-200 space-y-1">
                  <span className="font-bold text-emerald-800 text-[11px] uppercase block">
                    Vapour Unity Condition:
                  </span>
                  <div className="font-mono text-sm font-bold text-emerald-700">
                    y1 + y2 = {y1.toFixed(3)} + {y2.toFixed(3)} = 1.000
                  </div>
                  <span className="text-[10px] text-slate-500 block">
                    Satisfies Dalton&apos;s Law perfectly
                  </span>
                </div>
              </div>

              {/* Proportional Composition Bar: Liquid vs Vapour Comparison */}
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                  Phase Composition Contrast (Liquid vs. Vapour):
                </span>

                {/* Liquid Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-teal-700 font-semibold">Liquid x1: {(x1 * 100).toFixed(1)}%</span>
                    <span className="text-indigo-700 font-semibold">Liquid x2: {(x2 * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-200">
                    <div className="bg-teal-600 transition-all duration-300" style={{ width: `${x1 * 100}%` }} />
                    <div className="bg-indigo-600 transition-all duration-300" style={{ width: `${x2 * 100}%` }} />
                  </div>
                </div>

                {/* Vapour Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-teal-700 font-semibold">Vapour y1: {(y1 * 100).toFixed(1)}%</span>
                    <span className="text-indigo-700 font-semibold">Vapour y2: {(y2 * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-200">
                    <div className="bg-teal-400 transition-all duration-300" style={{ width: `${y1 * 100}%` }} />
                    <div className="bg-indigo-400 transition-all duration-300" style={{ width: `${y2 * 100}%` }} />
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 italic pt-1">
                  Notice that the vapour phase is enriched in the more volatile component compared with the liquid phase (Konovalov&apos;s Rule).
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
