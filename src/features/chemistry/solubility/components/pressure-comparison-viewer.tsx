"use client";

import React, { useState } from "react";
import { Gauge, RotateCcw, AlertCircle, Info, ArrowDown } from "lucide-react";

export function PressureComparisonViewer() {
  const [pressureAtm, setPressureAtm] = useState<number>(1); // 1 atm to 100 atm

  // Solid solubility practically does NOT change with pressure because solids and liquids are highly incompressible
  const baseSolubility = 36.0; // g/100g H2O
  // Minuscule change in reality (< 0.1% over 100 atm)
  const effectiveSolubility = (baseSolubility + (pressureAtm - 1) * 0.0005).toFixed(2);
  const volumeCompressionPct = ((pressureAtm - 1) * 0.004).toFixed(2);

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Pressure Invariance Demonstration
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Effect of Pressure on Solid Solubility in Liquids
          </h3>
          <p className="text-xs text-slate-600">
            Why high pressure produces no significant change on solid-liquid dissolution equilibria.
          </p>
        </div>

        <button
          onClick={() => setPressureAtm(1)}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset to 1 atm</span>
        </button>
      </div>

      {/* Main Grid: Visual Cylinder with Piston (50%) + Pressure Slider & Physics Explanation (50%) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Visual Compression Cylinder */}
        <div className="bg-[#FAFAFA] border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between items-center">
          <div className="flex items-center justify-between w-full text-xs pb-2 border-b border-slate-200">
            <span className="font-semibold text-slate-700">
              Closed Cylinder with Piston
            </span>
            <span className="font-mono text-xs font-bold text-[#C0222E]">
              P = {pressureAtm} atm
            </span>
          </div>

          {/* Graphical Piston Container */}
          <div className="relative w-44 h-56 flex flex-col items-center justify-end my-2">
            {/* Piston Rod & Weights */}
            <div
              className="absolute left-1/2 -translate-x-1/2 transition-all duration-300 ease-out flex flex-col items-center z-20"
              style={{
                top: `${20 + (pressureAtm / 100) * 15}px`,
              }}
            >
              {/* Force Arrows */}
              <div className="flex items-center gap-2 text-[#C0222E] mb-1 animate-bounce">
                <ArrowDown className="w-4 h-4 stroke-[3]" />
                <span className="text-[10px] font-mono font-bold">Pressure Load</span>
                <ArrowDown className="w-4 h-4 stroke-[3]" />
              </div>

              {/* Steel Piston Head */}
              <div className="w-36 h-6 bg-slate-600 border border-slate-700 rounded-sm shadow-md flex items-center justify-center">
                <span className="text-[9px] font-mono uppercase text-slate-200 font-bold">
                  Compressible Piston
                </span>
              </div>
            </div>

            {/* Glass Cylinder Walls */}
            <div className="w-36 h-44 border-2 border-slate-400 border-t-0 rounded-b-lg relative overflow-hidden bg-white shadow-inner flex flex-col justify-end">
              {/* Liquid Solution Column */}
              <div
                className="w-full bg-sky-200/50 border-t border-sky-400 transition-all duration-300 relative flex items-center justify-center"
                style={{
                  height: `${130 - (pressureAtm / 100) * 2}px`, // Extremely tiny compression (solids/liquids incompressible)
                }}
              >
                {/* Dissolved Particles */}
                {Array.from({ length: 22 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-80"
                    style={{
                      left: `${15 + (i * 23) % 110}px`,
                      bottom: `${12 + (i * 19) % 80}px`,
                    }}
                  />
                ))}

                {/* Undissolved Solid Crystal Bed at Bottom */}
                <div className="absolute bottom-0 w-full h-4 bg-indigo-300/80 border-t border-indigo-400 flex items-center justify-center">
                  <span className="text-[8px] font-mono text-indigo-950 font-bold">
                    Solid Crystal Bed
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full p-2 bg-white border border-slate-200 rounded-lg text-center text-xs">
            <span className="text-slate-500 text-[11px]">Observed Liquid Volume Change: </span>
            <strong className="font-mono text-slate-800">-{volumeCompressionPct}%</strong>
            <span className="text-slate-400 text-[10px] block">(Practically zero due to incompressibility)</span>
          </div>
        </div>

        {/* Right Panel: Pressure Control Slider & NCERT Explanation */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            {/* Slider */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-[#C0222E]" />
                  <span>Applied External Pressure:</span>
                </span>
                <span className="font-mono text-sm font-bold text-[#C0222E]">
                  {pressureAtm} atm
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={pressureAtm}
                onChange={(e) => setPressureAtm(parseInt(e.target.value, 10))}
                className="w-full accent-[#C0222E] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 atm (Standard)</span>
                <span>50 atm</span>
                <span>100 atm (Ultra-High)</span>
              </div>
            </div>

            {/* Readout of Solid Solubility */}
            <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  Solid Solubility at {pressureAtm} atm
                </span>
                <span className="font-mono text-base font-bold text-slate-900">
                  {effectiveSolubility} g / 100 g H₂O
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase font-mono">
                  Invariant (No Change)
                </span>
              </div>
            </div>

            {/* NCERT Reason Card */}
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1 text-xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Scientific Reason (NCERT 1.3.1):
              </span>
              <p className="text-[11px] text-slate-700 leading-relaxed">
                <strong>Solids and liquids are highly incompressible.</strong> Since the volume of the system changes negligibly during solid dissolution, the $P\Delta V$ work term is practically zero. Therefore, pressure has no meaningful effect on solid-in-liquid solubility equilibria.
              </p>
            </div>
          </div>

          {/* Important Distinction Note */}
          <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <span className="text-[11px] leading-tight">
              <strong>Crucial Distinction:</strong> While pressure has negligible effect on <em>solids in liquids</em>, pressure has a profound, direct effect on <em>gases in liquids</em> (governed by Henry&apos;s Law in Section 1.3.2).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
