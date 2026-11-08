"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Thermometer,
  RotateCcw,
  TrendingDown,
  Flame,
  Snowflake,
  Info,
  Fish,
  Waves,
} from "lucide-react";

export function TemperatureGasSolubilitySimulation() {
  const [tempC, setTempC] = useState<number>(20); // 0°C to 90°C

  // Dissolved O2 solubility in mg/L as a function of temperature:
  // At 0°C: ~14.6 mg/L
  // At 20°C: ~9.1 mg/L
  // At 50°C: ~5.5 mg/L
  // At 90°C: ~1.6 mg/L
  // Empirical fit: 14.62 / (1 + 0.032 * T + 0.00035 * T^2)
  const dissolvedO2_mgL =
    Math.round(
      (14.62 / (1 + 0.032 * tempC + 0.00035 * tempC * tempC)) * 10
    ) / 10;

  // Normalized particle count for visualization (10 to 45)
  const particleCount = Math.round(dissolvedO2_mgL * 3);
  const escapingBubblesCount = Math.max(0, Math.round((tempC - 10) * 0.4));

  // Temperature in Kelvin
  const tempK = tempC + 273;

  const handleReset = () => {
    setTempC(20);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Section 1.3.2 • Thermodynamic Principle
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Effect of Temperature on Gas Solubility: Exothermic Dissolution
          </h3>
          <p className="text-xs text-slate-600">
            Gas dissolution behaves like condensation, evolving heat (<MathFormula expression="\Delta_{\text{sol}} H < 0" display={false} />). By Le Chatelier&apos;s principle, warming the water expels dissolved gas.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset Temperature"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 sm:px-6 space-y-5">
        {/* Side-by-Side: Interactive Heating Tank + Decreasing Solubility Curve */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Tank Visualizer */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
              <span className="font-bold text-slate-800">
                Aqueous Dissolution Tank (1 L Water)
              </span>
              <span className="font-mono font-bold text-slate-700">
                T = {tempC}°C ({tempK} K)
              </span>
            </div>

            {/* Tank Glass Visual */}
            <div className="relative h-44 w-full bg-white rounded-lg border-2 border-slate-300 overflow-hidden flex flex-col justify-end p-2">
              {/* Escaping bubbles travelling to the atmosphere */}
              {escapingBubblesCount > 0 && (
                <div className="absolute top-2 inset-x-0 flex justify-center gap-3 animate-pulse">
                  {Array.from({ length: Math.min(8, escapingBubblesCount) }).map((_, i) => (
                    <span
                      key={i}
                      className="w-2.5 h-2.5 rounded-full bg-sky-300 border border-sky-400 opacity-70"
                    />
                  ))}
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Escaping gas
                  </span>
                </div>
              )}

              {/* Water Body */}
              <div
                className={`w-full rounded-b transition-colors duration-300 flex flex-wrap gap-1.5 items-center justify-center p-3 relative ${
                  tempC < 25
                    ? "bg-sky-200/70 h-32"
                    : tempC < 60
                    ? "bg-sky-100/70 h-32"
                    : "bg-amber-100/60 h-32"
                }`}
              >
                <div className="absolute top-1 left-2 text-[10px] font-bold text-slate-700">
                  Dissolved Oxygen ({dissolvedO2_mgL} mg/L)
                </div>

                {Array.from({ length: particleCount }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-[#0284C7] shadow-2xs"
                    title="Dissolved O2 molecule"
                  />
                ))}
              </div>

              {/* Heating Plate / Base Element */}
              <div
                className={`w-full h-3 rounded-b flex items-center justify-center transition-colors duration-300 ${
                  tempC > 40
                    ? "bg-gradient-to-r from-amber-500 via-red-500 to-amber-500"
                    : "bg-slate-300"
                }`}
              />
            </div>

            {/* Aquatic Life Metric */}
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between text-xs">
              <span className="text-slate-600 flex items-center gap-1.5">
                <Fish className="w-4 h-4 text-sky-600" />
                Aquatic Habitability Index:
              </span>
              <span
                className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                  dissolvedO2_mgL >= 8.5
                    ? "bg-emerald-100 text-emerald-800"
                    : dissolvedO2_mgL >= 5.0
                    ? "bg-amber-100 text-amber-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {dissolvedO2_mgL >= 8.5
                  ? "Optimal (Cold Water)"
                  : dissolvedO2_mgL >= 5.0
                  ? "Stressed"
                  : "Hypoxic / Lethal"}
              </span>
            </div>
          </div>

          {/* Interactive Temperature vs Solubility Graph */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
              <span className="font-bold text-slate-800">
                Solubility vs Temperature Isotherm
              </span>
              <span className="text-[11px] text-red-600 font-bold flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                Negative Temperature Coefficient
              </span>
            </div>

            {/* SVG Curve */}
            <div className="h-44 w-full bg-white rounded-lg border border-slate-200 flex items-center justify-center p-2">
              <svg viewBox="0 0 280 150" className="w-full h-full">
                {/* Axes */}
                <line x1="35" y1="130" x2="265" y2="130" stroke="#94A3B8" strokeWidth="1.2" />
                <line x1="35" y1="15" x2="35" y2="130" stroke="#94A3B8" strokeWidth="1.2" />

                {/* Y-axis Label */}
                <text x="10" y="70" transform="rotate(-90 10 70)" className="text-[8px] fill-slate-500 font-sans">
                  Solubility (mg/L)
                </text>
                {/* X-axis Label */}
                <text x="145" y="145" textAnchor="middle" className="text-[8px] fill-slate-500 font-sans">
                  Temperature (°C)
                </text>

                {/* Decreasing Curve for Gas Solubility */}
                <path
                  d="M 35 25 Q 90 65 150 95 T 265 125"
                  fill="none"
                  stroke="#C0222E"
                  strokeWidth="2.5"
                />

                {/* Current Temperature Point Marker */}
                {(() => {
                  const markerX = 35 + (tempC / 90) * 230;
                  // Calculate Y matching the curve
                  const tNorm = tempC / 90;
                  const markerY = 25 + tNorm * 100;
                  return (
                    <g transform={`translate(${markerX}, ${markerY})`}>
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2={130 - markerY}
                        stroke="#94A3B8"
                        strokeDasharray="2 2"
                      />
                      <circle r="5" fill="#C0222E" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x="0"
                        y="-8"
                        textAnchor="middle"
                        className="text-[9px] font-mono font-bold fill-slate-900"
                      >
                        {dissolvedO2_mgL} mg/L
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>

            <p className="text-[11px] text-slate-600 leading-relaxed">
              Unlike most solid solutes whose solubility rises with temperature, gas solubility strictly decreases with heat.
            </p>
          </div>
        </div>

        {/* Temperature Slider & Preset Buttons */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-[#C0222E]" />
                Adjust Water Temperature:
              </span>
              <span className="font-mono font-bold text-[#C0222E] text-sm">
                {tempC}°C ({tempK} K)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="1"
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0°C (Ice Cold • 14.6 mg/L)</span>
              <span>20°C (NCERT Reference • 9.1 mg/L)</span>
              <span>50°C (Warm)</span>
              <span>90°C (Near Boiling • 1.6 mg/L)</span>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-slate-200">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Scenarios:</span>
            <button
              onClick={() => setTempC(4)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                tempC === 4
                  ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Cold Freshwater Stream (4°C)
            </button>
            <button
              onClick={() => setTempC(20)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                tempC === 20
                  ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Room Temperature (20°C / 293 K)
            </button>
            <button
              onClick={() => setTempC(35)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                tempC === 35
                  ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Thermal Industrial Discharge (35°C)
            </button>
            <button
              onClick={() => setTempC(80)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                tempC === 80
                  ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Hot Water Degassing (80°C)
            </button>
          </div>
        </div>

        {/* NCERT Le Chatelier Principle Explanation */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700 leading-relaxed mb-6">
          <span className="font-bold uppercase tracking-wider text-[11px] text-[#C0222E] block">
            NCERT Thermodynamic Explanation &amp; Aquatic Ecology:
          </span>
          <p>
            When a gas dissolves in a liquid solvent, the free gaseous molecules transition into the condensed liquid phase:
          </p>
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-center font-mono text-xs">
            <MathFormula expression="\text{Gas (g)} + \text{Solvent (l)} \rightleftharpoons \text{Solution (l)} + \text{Heat} \quad (\Delta_{\text{sol}} H < 0)" display={false} />
          </div>
          <p>
            Because gas dissolution is an <strong>exothermic process</strong> (<MathFormula expression="\Delta_{\text{sol}} H < 0" display={false} />), applying heat introduces energy into the system. In accordance with <strong>Le Chatelier&apos;s principle</strong>, the dynamic equilibrium shifts in the reverse (backward) direction to consume the added heat.
          </p>
          <p>
            Consequently, dissolved gas molecules are driven out of solution into the vapour phase. This foundational chemistry explains the famous NCERT biological observation: <em>aquatic species (such as trout and salmon) are far more comfortable and active in cold waters rather than warm waters</em>, because cold water maintains a significantly higher dissolved oxygen payload.
          </p>
        </div>
      </div>
    </div>
  );
}
