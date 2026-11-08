"use client";

import React, { useState } from "react";
import { Plus, RotateCcw, Thermometer, Sparkles, Check, AlertCircle, Info } from "lucide-react";

export function SaturationComparisonSimulator() {
  const [temperature, setTemperature] = useState<number>(25); // 20°C to 80°C
  const [addedMass, setAddedMass] = useState<number>(20); // grams added to 100g water

  // Saturation solubility limit as function of temperature for NaCl in 100g H2O:
  // At 20°C: ~36.0 g. At 80°C: ~38.0 g (or for generic endothermic solid: 25g at 20°C up to 55g at 80°C)
  // Let's use a standard educational model: Solubilty = 25 + (temperature - 20) * 0.5 g per 100g water
  const saturationLimit = Math.round((25 + (temperature - 20) * 0.5) * 10) / 10;

  const dissolvedMass = Math.min(addedMass, saturationLimit);
  const undissolvedMass = Math.max(0, Math.round((addedMass - dissolvedMass) * 10) / 10);
  const isSaturated = addedMass >= saturationLimit;

  const handleAddSolute = (amount: number) => {
    setAddedMass((prev) => Math.min(80, Math.round((prev + amount) * 10) / 10));
  };

  const handleReset = () => {
    setAddedMass(20);
    setTemperature(25);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Interactive Comparative Beakers
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Saturated vs Unsaturated Solution Simulator
          </h3>
          <p className="text-xs text-slate-600">
            Experiment with solute additions and temperature changes to discover the boundary between unsaturated and saturated states.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset Beakers</span>
        </button>
      </div>

      {/* Main Interactive Controls Row */}
      <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Solute Addition Buttons */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
            Add Solid Solute to 100 g Water:
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAddSolute(1)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>+1 g</span>
            </button>
            <button
              onClick={() => handleAddSolute(2)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>+2 g</span>
            </button>
            <button
              onClick={() => handleAddSolute(5)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>+5 g</span>
            </button>
          </div>
        </div>

        {/* Temperature Slider */}
        <div className="space-y-1.5 flex-1 max-w-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Solution Temperature:</span>
            </span>
            <span className="font-mono text-[#C0222E] font-bold">{temperature}°C</span>
          </div>
          <input
            type="range"
            min="20"
            max="80"
            step="1"
            value={temperature}
            onChange={(e) => setTemperature(parseInt(e.target.value, 10))}
            className="w-full accent-[#C0222E] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>20°C (Room)</span>
            <span>50°C</span>
            <span>80°C (Hot)</span>
          </div>
        </div>

        {/* Saturation Threshold Badge */}
        <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-right shrink-0">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">
            Solubility Limit at {temperature}°C
          </span>
          <span className="font-mono text-sm font-bold text-slate-900">
            {saturationLimit} g / 100 g H₂O
          </span>
        </div>
      </div>

      {/* Side-by-Side Beakers Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Left Beaker: Your Interactive Solution */}
        <div className="bg-[#FAFAFA] border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-slate-900 block">
                Current Experimental Solution
              </span>
              <span className="text-[11px] text-slate-500">
                Total Solute Added: <strong className="font-mono text-slate-900">{addedMass} g</strong>
              </span>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                isSaturated
                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                  : "bg-emerald-100 text-emerald-900 border border-emerald-300"
              }`}
            >
              {isSaturated ? "Saturated Solution" : "Unsaturated Solution"}
            </span>
          </div>

          {/* Graphical Beaker Container */}
          <div className="relative w-full h-56 flex items-center justify-center">
            <svg viewBox="0 0 200 240" className="w-48 h-full max-h-[220px]">
              {/* Beaker Body */}
              <rect x="40" y="70" width="120" height="150" fill="#0284C7" opacity={0.15 + (dissolvedMass / 60) * 0.4} />
              <path
                d="M 30 30 Q 35 35 40 40 L 40 220 Q 40 230 50 230 L 150 230 Q 160 230 160 220 L 160 40 Q 165 35 170 30"
                fill="none"
                stroke="#64748b"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Liquid Meniscus */}
              <ellipse cx="100" cy="70" rx="60" ry="7" fill="#0284C7" opacity={0.3 + (dissolvedMass / 60) * 0.4} />

              {/* Measurement Ticks */}
              <line x1="42" y1="180" x2="60" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="42" y1="140" x2="55" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="42" y1="100" x2="60" y2="100" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Dissolved Solute Floating Ions/Molecules */}
              {Array.from({ length: Math.min(30, Math.round(dissolvedMass * 0.6)) }).map((_, i) => {
                const px = 55 + (i * 29) % 90;
                const py = 85 + (i * 37) % 120;
                return (
                  <circle
                    key={i}
                    cx={px}
                    cy={py}
                    r="2.5"
                    fill={i % 2 === 0 ? "#6366f1" : "#10b981"}
                    opacity="0.85"
                  />
                );
              })}

              {/* Undissolved Solid Crystal Bed at Bottom (if saturated) */}
              {undissolvedMass > 0 && (
                <g>
                  <ellipse
                    cx="100"
                    cy="222"
                    rx={Math.min(50, 15 + undissolvedMass * 2)}
                    ry={Math.min(8, 3 + undissolvedMass * 0.25)}
                    fill="#6366f1"
                    opacity="0.9"
                  />
                  {Array.from({ length: Math.min(20, Math.round(undissolvedMass * 2)) }).map((_, i) => (
                    <circle
                      key={i}
                      cx={65 + (i * 13) % 70}
                      cy={218 + (i * 7) % 6}
                      r="2"
                      fill="#ffffff"
                      opacity="0.9"
                    />
                  ))}
                </g>
              )}
            </svg>

            {/* Central Badge */}
            <div className="absolute top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-lg border border-slate-200 text-center shadow-2xs pointer-events-none">
              <span className="font-mono text-xs font-bold text-slate-800 block">
                {dissolvedMass} g dissolved
              </span>
              {undissolvedMass > 0 && (
                <span className="font-mono text-[10px] font-semibold text-amber-700 block">
                  +{undissolvedMass} g undissolved bed
                </span>
              )}
            </div>
          </div>

          {/* Status Explanation */}
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              {isSaturated ? (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Saturation Limit Reached</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Unsaturated — More solute can dissolve!</span>
                </>
              )}
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              {isSaturated
                ? `At ${temperature}°C, 100 g of water can hold a maximum of ${saturationLimit} g. The excess ${undissolvedMass} g cannot dissolve and forms crystals at the bottom in dynamic equilibrium.`
                : `Only ${addedMass} g added so far. You can add another ${(saturationLimit - addedMass).toFixed(1)} g before saturation is reached.`}
            </p>
          </div>
        </div>

        {/* Right Beaker: Real-World Reference & Formal Comparison */}
        <div className="bg-[#FAFAFA] border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-900">
              NCERT Scientific Classification
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              Table 1.3 Reference
            </span>
          </div>

          {/* Comparative Concept Comparison Cards */}
          <div className="space-y-3">
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-emerald-800">
                  Unsaturated Solution:
                </span>
                <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  Capacity &gt; Solute
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                A solution in which <strong>more solute can be dissolved</strong> at the same temperature and pressure. No undissolved sediment is present at the base.
              </p>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-amber-800">
                  Saturated Solution:
                </span>
                <span className="text-[10px] font-mono bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200 font-bold">
                  Dynamic Equilibrium
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                A solution in which <strong>no more solute can be dissolved</strong> at the same temperature and pressure. It contains the maximum capacity of solute in dynamic equilibrium with undissolved solid.
              </p>
            </div>

            <div className="p-3 bg-slate-900 text-white rounded-xl text-xs space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Effect of Heating:
              </span>
              <p className="text-[11px] text-slate-200 leading-relaxed">
                Notice what happens when you slide temperature from 20°C to 80°C above: the saturation limit expands from 25 g to 55 g, dissolving the undissolved crystal sediment!
              </p>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 font-mono text-center">
            Solute concentration in a saturated solution = its Solubility.
          </div>
        </div>
      </div>
    </div>
  );
}
