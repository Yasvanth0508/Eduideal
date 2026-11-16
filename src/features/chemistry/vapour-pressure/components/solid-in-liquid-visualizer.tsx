"use client";

import React, { useState, useId } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { FlaskConical } from "lucide-react";

export function SolidInLiquidVisualizer() {
  const [soluteFraction, setSoluteFraction] = useState<number>(0.2); // x2 = 0.20
  const solventFraction = Number((1 - soluteFraction).toFixed(2)); // x1 = 0.80
  const pureVp = 100; // Reference pure solvent VP = 100 kPa
  const solutionVp = Number((solventFraction * pureVp).toFixed(1));
  const vpLowering = Number((pureVp - solutionVp).toFixed(1));

  // Surface sites: 10 surface particles in a row
  const totalSurfaceSites = 10;
  const soluteSitesCount = Math.round(soluteFraction * totalSurfaceSites);

  // Preset selector
  const applyPreset = (presetFraction: number) => {
    setSoluteFraction(presetFraction);
  };

  const clipId = useId();

  return (
    <div className="space-y-6">
      {/* ========================================================
          INTERACTIVE NCERT FIG 1.4: BEAKER SIMULATION
          ======================================================== */}
      <div className="border border-slate-200 rounded-2xl p-5 sm:p-6 bg-white space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
          <div>
            <span className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <FlaskConical className="w-4 h-4 text-[#C0222E]" />
              Interactive NCERT Fig 1.4: Molecular Surface Displacement Simulation
            </span>
            <p className="text-[11px] text-slate-500">
              Drag the solute slider to observe non-volatile particles occupying surface sites and reducing the solvent escaping rate.
            </p>
          </div>

          {/* Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase font-bold text-slate-500">Presets:</span>
            <button
              type="button"
              onClick={() => applyPreset(0)}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all border ${
                soluteFraction === 0
                  ? "bg-[#C0222E] text-white border-[#C0222E]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              Pure Solvent (<MathFormula expression="x_2=0" display={false} />)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(0.2)}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all border ${
                soluteFraction === 0.2
                  ? "bg-[#C0222E] text-white border-[#C0222E]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              Dilute (<MathFormula expression="x_2=0.2" display={false} />)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(0.4)}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all border ${
                soluteFraction === 0.4
                  ? "bg-[#C0222E] text-white border-[#C0222E]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              Concentrated (<MathFormula expression="x_2=0.4" display={false} />)
            </button>
          </div>
        </div>

        {/* Slider Control */}
        <div className="space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">
              Solute Mole Fraction (<MathFormula expression="x_2" display={false} />): <strong className="text-emerald-700">{soluteFraction.toFixed(2)}</strong>
            </span>
            <span className="font-semibold text-slate-700">
              Solvent Mole Fraction (<MathFormula expression="x_1 = 1 - x_2" display={false} />): <strong className="text-teal-700">{solventFraction.toFixed(2)}</strong>
            </span>
          </div>
          <input
            type="range"
            min="0.0"
            max="0.5"
            step="0.05"
            value={soluteFraction}
            onChange={(e) => setSoluteFraction(parseFloat(e.target.value))}
            className="w-full accent-[#C0222E] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>0.00 (Pure Solvent)</span>
            <span>0.25 (Dilute Solution)</span>
            <span>0.50 (Concentrated Solution)</span>
          </div>
        </div>

        {/* Side-by-side Beaker Illustration: (a) Pure Solvent vs (b) Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Beaker A: Pure Solvent */}
          <div className="bg-slate-50/60 border border-slate-200 rounded-xl p-4 flex flex-col items-center space-y-3 shadow-2xs">
            <div className="flex items-center justify-between w-full border-b border-slate-200 pb-2">
              <span className="font-bold text-xs text-slate-800">
                (a) Pure Solvent (<MathFormula expression="p_1^0 = 100\text{ kPa}" display={false} />)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                100% Surface Solvent
              </span>
            </div>

            {/* Beaker Graphics */}
            <div className="relative w-48 h-48 border-2 border-slate-700 rounded-b-2xl border-t-0 bg-gradient-to-b from-sky-50/20 via-sky-50/40 to-teal-50/60 overflow-hidden flex flex-col justify-end">
              {/* Vapour molecules (10 particles floating) */}
              <div className="absolute inset-x-0 top-2 h-24 flex flex-wrap gap-2 justify-center items-center p-2">
                {[...Array(10)].map((_, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full bg-teal-500 shadow-xs animate-bounce"
                    style={{ animationDuration: `${1.2 + (i % 4) * 0.3}s` }}
                    title="Volatile Solvent Vapour Molecule"
                  />
                ))}
              </div>

              {/* Surface Meniscus Line */}
              <div className="w-full h-1 bg-teal-400" />

              {/* Surface Layer: 10 Solvent molecules (100% blue) */}
              <div className="w-full bg-teal-600/20 py-1.5 px-1 flex justify-around items-center border-b border-teal-500/30">
                {[...Array(10)].map((_, i) => (
                  <span
                    key={i}
                    className="w-3.5 h-3.5 rounded-full bg-teal-600 border border-white shadow-xs"
                    title="Solvent molecule on surface"
                  />
                ))}
              </div>

              {/* Bulk Liquid */}
              <div className="h-16 w-full bg-teal-500/20 flex items-center justify-center">
                <span className="text-[11px] font-bold text-teal-900">Pure Solvent</span>
              </div>
            </div>

            {/* Gauge metric */}
            <div className="w-full bg-white p-2 rounded-lg border border-slate-200 text-center text-xs shadow-2xs">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Vapour Pressure</span>
              <strong className="text-teal-700 font-mono text-sm">100.0 kPa</strong> (Maximum)
            </div>
          </div>

          {/* Beaker B: Solution with Non-Volatile Solute */}
          <div className="bg-slate-50/60 border border-slate-200 rounded-xl p-4 flex flex-col items-center space-y-3 shadow-2xs">
            <div className="flex items-center justify-between w-full border-b border-slate-200 pb-2">
              <span className="font-bold text-xs text-slate-800">
                (b) Solution (<MathFormula expression={`x_2 = ${soluteFraction.toFixed(2)}`} display={false} />)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                {(solventFraction * 100).toFixed(0)}% Surface Solvent
              </span>
            </div>

            {/* Beaker Graphics */}
            <div className="relative w-48 h-48 border-2 border-slate-700 rounded-b-2xl border-t-0 bg-gradient-to-b from-slate-50/20 via-slate-50/40 to-slate-100/60 overflow-hidden flex flex-col justify-end">
              {/* Vapour molecules (scaled proportionally to solventFraction) */}
              <div className="absolute inset-x-0 top-2 h-24 flex flex-wrap gap-2 justify-center items-center p-2">
                {[...Array(Math.max(1, Math.round(10 * solventFraction)))].map((_, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full bg-teal-500 shadow-xs animate-bounce"
                    style={{ animationDuration: `${1.4 + (i % 3) * 0.4}s` }}
                    title="Escaped Solvent Vapour Molecule"
                  />
                ))}
              </div>

              {/* Surface Meniscus Line */}
              <div className="w-full h-1 bg-slate-400" />

              {/* Surface Layer: Mixture of Solvent (blue) and Solute (green) */}
              <div className="w-full bg-slate-200 py-1.5 px-1 flex justify-around items-center border-b border-slate-300">
                {[...Array(totalSurfaceSites)].map((_, i) => {
                  const isSolute = i < soluteSitesCount;
                  return (
                    <span
                      key={i}
                      className={`w-3.5 h-3.5 rounded-full border border-white shadow-xs transition-colors duration-300 ${
                        isSolute ? "bg-emerald-600 ring-1 ring-emerald-400" : "bg-teal-600"
                      }`}
                      title={isSolute ? "Non-volatile Solute particle (Green)" : "Volatile Solvent molecule (Blue)"}
                    />
                  );
                })}
              </div>

              {/* Bulk Liquid */}
              <div className="h-16 w-full bg-slate-300/30 flex items-center justify-center flex-col">
                <span className="text-[11px] font-bold text-slate-800">Liquid Solution</span>
                <span className="text-[9px] text-slate-500">Solvent + Non-Volatile Solute</span>
              </div>
            </div>

            {/* Gauge metric */}
            <div className="w-full bg-white p-2 rounded-lg border border-slate-200 text-center text-xs shadow-2xs">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Vapour Pressure of Solution (<MathFormula expression="p_1 = x_1 p_1^0" display={false} />)</span>
              <div className="flex items-center justify-center gap-2">
                <strong className="text-emerald-800 font-mono text-sm">{solutionVp} kPa</strong>
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                  (-{vpLowering} kPa lowering)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Particle Legend */}
        <div className="flex items-center justify-center gap-6 text-xs text-slate-600 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-teal-600 inline-block border border-slate-300" />
            <span>Volatile Solvent Molecules (Can evaporate)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block border border-slate-300" />
            <span>Non-Volatile Solute Particles (Cannot evaporate)</span>
          </div>
        </div>
      </div>

      {/* ========================================================
          INTERACTIVE NCERT FIG 1.5: LINEAR GRAPH
          ======================================================== */}
      <div className="border border-slate-200 rounded-2xl p-5 sm:p-6 bg-white space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <span className="font-bold text-xs uppercase tracking-wider text-slate-900">
              NCERT Figure 1.5: Vapour Pressure vs Mole Fraction of Solvent
            </span>
            <p className="text-[11px] text-slate-500">
              Linear variation of vapour pressure from zero to the vapour pressure of pure solvent (<MathFormula expression="p_1^0" display={false} />)
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            <MathFormula expression={`p_1 = ${solutionVp}\\text{ kPa}`} display={false} />
          </span>
        </div>

        {/* SVG Graph for Fig 1.5 */}
        <div className="w-full flex justify-center py-2">
          <svg
            viewBox="0 0 500 320"
            className="w-full max-w-lg h-auto overflow-visible select-none font-sans"
            role="img"
            aria-label="NCERT Fig 1.5: Linear plot of vapour pressure against mole fraction of solvent"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="70" y="30" width="360" height="230" />
              </clipPath>
            </defs>

            {/* Graph Box Background */}
            <rect x="70" y="30" width="360" height="230" fill="#FEFDF0" stroke="#475569" strokeWidth="2" />

            {/* Grid Lines */}
            <line x1="70" y1="87.5" x2="430" y2="87.5" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="70" y1="145" x2="430" y2="145" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="70" y1="202.5" x2="430" y2="202.5" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="160" y1="30" x2="160" y2="260" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="250" y1="30" x2="250" y2="260" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="340" y1="30" x2="340" y2="260" stroke="#CBD5E1" strokeDasharray="3 3" />

            {/* Green Straight Line: (70, 260) to (430, 50) */}
            <line
              x1="70"
              y1="260"
              x2="430"
              y2="50"
              stroke="#16A34A"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Current operating point from slider: x1 */}
            {(() => {
              const cx = 70 + solventFraction * 360;
              const cy = 260 - solventFraction * 210;
              return (
                <g>
                  {/* Droplines */}
                  <line x1={cx} y1={cy} x2={cx} y2="260" stroke="#C0222E" strokeWidth="1.5" strokeDasharray="4 3" />
                  <line x1="70" y1={cy} x2={cx} y2={cy} stroke="#C0222E" strokeWidth="1.5" strokeDasharray="4 3" />

                  {/* Point Circle */}
                  <circle cx={cx} cy={cy} r="6" fill="#C0222E" stroke="#FFFFFF" strokeWidth="2" />

                  {/* Tooltip Label */}
                  <rect x={Math.min(330, Math.max(80, cx - 55))} y={cy - 30} width="110" height="22" rx="4" fill="#0F172A" />
                  <text
                    x={Math.min(330, Math.max(80, cx - 55)) + 55}
                    y={cy - 15}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {`p₁ = ${solutionVp} kPa (x₁=${solventFraction})`}
                  </text>
                </g>
              );
            })()}

            {/* Axis Annotations & Endpoints */}
            <text x="60" y="265" textAnchor="end" fontSize="12" fontWeight="bold" fill="#0F172A">
              0
            </text>
            <text x="430" y="280" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0F172A">
              1
            </text>
            <text x="70" y="280" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0F172A">
              0
            </text>

            {/* X-Axis Label */}
            <text x="250" y="300" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">
              Mole fraction of solvent x₁ →
            </text>

            {/* Y-Axis Label (Rotated) */}
            <text
              x="-145"
              y="35"
              transform="rotate(-90)"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#334155"
            >
              Vapour pressure →
            </text>

            {/* Top-Right Pure Solvent Callout Arrow (NCERT Fig 1.5 label) */}
            <path d="M 370 20 L 425 45" stroke="#0F172A" strokeWidth="1.5" />
            <text x="360" y="15" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
              Vapour pressure of pure solvent (p₁⁰)
            </text>
          </svg>
        </div>

        <p className="text-xs text-slate-600 text-center italic">
          Fig. 1.5: If a solution obeys Raoult&apos;s law for all concentrations, its vapour pressure would vary linearly from zero to the vapour pressure of the pure solvent.
        </p>
      </div>
    </div>
  );
}
