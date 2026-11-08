"use client";

import React, { useState } from "react";
import { Thermometer, TrendingUp, TrendingDown, Info, RotateCcw } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

export function TemperatureSolubilityExplorer() {
  const [mode, setMode] = useState<"endothermic" | "exothermic">("endothermic");
  const [temperature, setTemperature] = useState<number>(35); // 0°C to 100°C

  // Conceptual Solubility curves:
  // Endothermic: S(T) rises from ~20 g at 0°C to ~90 g at 100°C (e.g. KNO3-like curve)
  // Exothermic: S(T) drops from ~60 g at 0°C to ~15 g at 100°C (e.g. Cerium sulfate-like curve)
  const currentSolubility =
    mode === "endothermic"
      ? Math.round(18 + 0.3 * temperature + 0.0042 * temperature * temperature)
      : Math.round(62 - 0.5 * temperature + 0.0005 * temperature * temperature);

  // SVG coordinate mapper for graph (width 480, height 240)
  // X: 50 (0°C) to 450 (100°C)
  // Y: 210 (0 g) to 30 (100 g)
  const getX = (t: number) => 50 + (t / 100) * 400;
  const getY = (s: number) => 210 - (s / 100) * 180;

  // Generate SVG path points
  const endothermicPath = Array.from({ length: 101 })
    .map((_, t) => {
      const s = 18 + 0.3 * t + 0.0042 * t * t;
      return `${getX(t)},${getY(s)}`;
    })
    .join(" ");

  const exothermicPath = Array.from({ length: 101 })
    .map((_, t) => {
      const s = 62 - 0.5 * t + 0.0005 * t * t;
      return `${getX(t)},${getY(s)}`;
    })
    .join(" ");

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Thermodynamic Explorer
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Effect of Temperature: Le Chatelier's Principle
          </h3>
          <p className="text-xs text-slate-600">
            Investigate how heat of solution (Δ_sol H) determines whether solubility increases or decreases with temperature.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200">
          <button
            onClick={() => setMode("endothermic")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mode === "endothermic"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Endothermic (Δ_sol H &gt; 0)
          </button>
          <button
            onClick={() => setMode("exothermic")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mode === "exothermic"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Exothermic (Δ_sol H &lt; 0)
          </button>
        </div>
      </div>

      {/* Main Graph & Slider Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[64fr_36fr] gap-4 items-stretch">
        {/* Interactive SVG Solubility vs Temperature Curve */}
        <div className="bg-[#FAFAFA] border border-slate-200/90 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs px-2 mb-1">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-800 text-[11px]">
                {mode === "endothermic" ? "Endothermic Dissolution Curve" : "Exothermic Dissolution Curve"}
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                (T = {temperature}°C ⟶ S ≈ {currentSolubility} g/100g)
              </span>
            </div>
            <span
              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                mode === "endothermic"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {mode === "endothermic" ? "Solubility Rises with T" : "Solubility Falls with T"}
            </span>
          </div>

          {/* SVG Viewport */}
          <div className="w-full aspect-[2/1] max-h-[260px]">
            <svg viewBox="0 0 480 240" className="w-full h-full select-none">
              {/* Grid Lines */}
              <line x1="50" y1="30" x2="450" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="50" y1="120" x2="450" y2="120" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="50" y1="210" x2="450" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="50" y1="20" x2="50" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Endothermic Curve */}
              <polyline
                fill="none"
                stroke={mode === "endothermic" ? "#C0222E" : "#cbd5e1"}
                strokeWidth={mode === "endothermic" ? "3" : "1.5"}
                strokeDasharray={mode === "endothermic" ? "none" : "3 3"}
                points={endothermicPath}
              />

              {/* Exothermic Curve */}
              <polyline
                fill="none"
                stroke={mode === "exothermic" ? "#0284C7" : "#cbd5e1"}
                strokeWidth={mode === "exothermic" ? "3" : "1.5"}
                strokeDasharray={mode === "exothermic" ? "none" : "3 3"}
                points={exothermicPath}
              />

              {/* Marker at current Temperature and Solubility */}
              <g>
                {/* Horizontal reference dash to Y axis */}
                <line
                  x1="50"
                  y1={getY(currentSolubility)}
                  x2={getX(temperature)}
                  y2={getY(currentSolubility)}
                  stroke="#94a3b8"
                  strokeDasharray="2 2"
                />
                {/* Vertical reference dash to X axis */}
                <line
                  x1={getX(temperature)}
                  y1={getY(currentSolubility)}
                  x2={getX(temperature)}
                  y2="210"
                  stroke="#94a3b8"
                  strokeDasharray="2 2"
                />
                {/* Central Target Circle */}
                <circle
                  cx={getX(temperature)}
                  cy={getY(currentSolubility)}
                  r="6"
                  fill={mode === "endothermic" ? "#C0222E" : "#0284C7"}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  className="shadow-sm"
                />
              </g>

              {/* Axes Labels */}
              <text x="250" y="232" fill="#64748b" fontSize="10" textAnchor="middle" fontFamily="sans-serif">
                Temperature (°C) ⟶
              </text>
              <text
                x="16"
                y="120"
                fill="#64748b"
                fontSize="10"
                textAnchor="middle"
                fontFamily="sans-serif"
                transform="rotate(-90 16 120)"
              >
                Solubility (g/100g) ⟶
              </text>
              <text x="42" y="34" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                100
              </text>
              <text x="42" y="124" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                50
              </text>
              <text x="42" y="214" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                0
              </text>
              <text x="50" y="224" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                0°C
              </text>
              <text x="250" y="224" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                50°C
              </text>
              <text x="450" y="224" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                100°C
              </text>
            </svg>
          </div>

          <span className="text-[10px] text-slate-400 font-mono px-2 pt-1 text-center block">
            * Conceptual Le Chatelier solubility trends. Actual curves vary by solute species.
          </span>
        </div>

        {/* Right Panel: Temperature Slider & Le Chatelier Explanation */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            {/* Slider Widget */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-[#C0222E]" />
                  <span>Adjust Temperature:</span>
                </span>
                <span className="font-mono font-bold text-sm text-[#C0222E] bg-red-50 px-2 py-0.5 rounded border border-red-100">
                  {temperature}°C
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value, 10))}
                className="w-full accent-[#C0222E] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0°C (Ice)</span>
                <span>50°C</span>
                <span>100°C (Boiling)</span>
              </div>
            </div>

            {/* Calculated Values Readout */}
            <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  Corresponding Solubility
                </span>
                <span className="font-mono text-base font-bold text-slate-900">
                  {currentSolubility} g
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  per 100 g solvent
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  Trend at {temperature}°C
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-bold text-xs ${
                    mode === "endothermic" ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  {mode === "endothermic" ? (
                    <>
                      <TrendingUp className="w-4 h-4" />
                      <span>Favorable (Higher)</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4" />
                      <span>Unfavorable (Lower)</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Le Chatelier Directional Reaction Analysis */}
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Le Chatelier Equilibrium Logic:
              </span>
              <div className="p-2 bg-slate-50 rounded font-mono text-[11px] text-slate-900 text-center">
                {mode === "endothermic" ? (
                  <MathFormula expression="\text{Solute} + \text{Solvent} + \text{Heat} \rightleftharpoons \text{Solution}" display={false} />
                ) : (
                  <MathFormula expression="\text{Solute} + \text{Solvent} \rightleftharpoons \text{Solution} + \text{Heat}" display={false} />
                )}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {mode === "endothermic"
                  ? "Since dissolution is endothermic (Δ_sol H > 0), the system absorbs thermal energy. Supplying heat shifts the equilibrium forward to consume heat, dissolving more solid."
                  : "Since dissolution is exothermic (Δ_sol H < 0), heat is released as a product. Supplying heat shifts the equilibrium in reverse to consume heat, precipitating solute."}
              </p>
            </div>
          </div>

          <div className="p-2 bg-slate-100 rounded-lg text-[10px] font-mono text-slate-600 text-center">
            Examples: Endothermic (KNO₃, NaCl) • Exothermic (Ce₂(SO₄)₃)
          </div>
        </div>
      </div>
    </div>
  );
}
