"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  TrendingUp,
  RotateCcw,
  Sliders,
  Sparkles,
  Info,
  CheckCircle2,
} from "lucide-react";

export function HenrysLawGraph() {
  // Henry's constant in torr (Default ~41,000 torr = 41.0 kbar, matching Fig 1.2 slope of ~820 torr at x = 0.020)
  const [khTorr, setKhTorr] = useState<number>(41000);
  const [activeMoleFraction, setActiveMoleFraction] = useState<number>(0.015);

  // Derived calculated pressure for the movable point
  const currentPressureTorr = activeMoleFraction * khTorr;

  // Static textbook experimental points for HCl in cyclohexane at 293 K
  const experimentalPoints = [
    { x: 0.005, p: 205 },
    { x: 0.008, p: 328 },
    { x: 0.010, p: 410 },
    { x: 0.014, p: 574 },
    { x: 0.017, p: 697 },
    { x: 0.020, p: 820 },
  ];

  // Canvas bounds: x from 0 to 0.025, y from 0 to 1000 torr
  const maxX = 0.025;
  const maxY = 1000;

  const svgWidth = 560;
  const svgHeight = 360;
  const margin = { top: 30, right: 35, bottom: 55, left: 65 };

  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Scale functions
  const scaleX = (x: number) => margin.left + (x / maxX) * plotWidth;
  const scaleY = (p: number) => margin.top + plotHeight - (p / maxY) * plotHeight;

  // Line end coordinate at x = 0.024
  const lineEndX = 0.024;
  const lineEndP = lineEndX * khTorr;
  const clampedLineEndP = Math.min(maxY, lineEndP);
  const clampedLineEndX = clampedLineEndP / khTorr;

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              NCERT Figure 1.2 • Interactive Isotherm
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Solubility of HCl Gas in Cyclohexane at 293 K
          </h3>
          <p className="text-xs text-slate-600">
            A plot of partial pressure (p) versus mole fraction (x) produces a linear slope representing Henry&apos;s constant (KH).
          </p>
        </div>

        <button
          onClick={() => {
            setKhTorr(41000);
            setActiveMoleFraction(0.015);
          }}
          className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset Graph"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Graph Canvas */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[500px] flex justify-center">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full max-w-[620px] bg-slate-50/70 rounded-xl border border-slate-200"
          >
            {/* Grid Lines */}
            {[0, 200, 400, 600, 800, 1000].map((pVal) => (
              <g key={`grid-y-${pVal}`}>
                <line
                  x1={margin.left}
                  y1={scaleY(pVal)}
                  x2={margin.left + plotWidth}
                  y2={scaleY(pVal)}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={margin.left - 10}
                  y={scaleY(pVal) + 4}
                  textAnchor="end"
                  className="text-[10px] fill-slate-500 font-mono"
                >
                  {pVal}
                </text>
              </g>
            ))}

            {[0, 0.005, 0.01, 0.015, 0.02, 0.025].map((xVal) => (
              <g key={`grid-x-${xVal}`}>
                <line
                  x1={scaleX(xVal)}
                  y1={margin.top}
                  x2={scaleX(xVal)}
                  y2={margin.top + plotHeight}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={scaleX(xVal)}
                  y={margin.top + plotHeight + 16}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-500 font-mono"
                >
                  {xVal.toFixed(3)}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line
              x1={margin.left}
              y1={margin.top + plotHeight}
              x2={margin.left + plotWidth}
              y2={margin.top + plotHeight}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <line
              x1={margin.left}
              y1={margin.top}
              x2={margin.left}
              y2={margin.top + plotHeight}
              stroke="#64748B"
              strokeWidth="1.5"
            />

            {/* Axis Labels */}
            <text
              x={margin.left + plotWidth / 2}
              y={svgHeight - 12}
              textAnchor="middle"
              className="text-xs fill-slate-800 font-semibold"
            >
              Mole fraction of HCl in its solution in cyclohexane (x)
            </text>

            <text
              transform={`rotate(-90) translate(${-(margin.top + plotHeight / 2)}, 18)`}
              textAnchor="middle"
              className="text-xs fill-slate-800 font-semibold"
            >
              Partial pressure of HCl / torr (p)
            </text>

            {/* Henry's Law Linear Fit Line: p = KH * x */}
            <line
              x1={scaleX(0)}
              y1={scaleY(0)}
              x2={scaleX(clampedLineEndX)}
              y2={scaleY(clampedLineEndP)}
              stroke="#10B981"
              strokeWidth="2.5"
            />

            {/* Experimental Data Points (halo green dots from NCERT) */}
            {experimentalPoints.map((pt, i) => (
              <g key={i}>
                <circle
                  cx={scaleX(pt.x)}
                  cy={scaleY(pt.p)}
                  r="6"
                  fill="#A7F3D0"
                  opacity="0.8"
                />
                <circle
                  cx={scaleX(pt.x)}
                  cy={scaleY(pt.p)}
                  r="3.5"
                  fill="#047857"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Interactive Movable Point */}
            <g
              transform={`translate(${scaleX(activeMoleFraction)}, ${scaleY(currentPressureTorr)})`}
              className="cursor-pointer"
            >
              {/* Target Droplines */}
              <line
                x1="0"
                y1="0"
                x2="0"
                y2={scaleY(0) - scaleY(currentPressureTorr)}
                stroke="#C0222E"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="0"
                x2={scaleX(0) - scaleX(activeMoleFraction)}
                y2="0"
                stroke="#C0222E"
                strokeDasharray="2 2"
                strokeWidth="1"
              />

              {/* Ping Ring */}
              <circle r="9" fill="#C0222E" opacity="0.25" className="animate-pulse" />
              <circle r="5" fill="#C0222E" stroke="#FFFFFF" strokeWidth="1.5" />

              {/* Tooltip Badge */}
              <g transform="translate(10, -18)">
                <rect
                  x="0"
                  y="0"
                  width="110"
                  height="26"
                  rx="5"
                  fill="#0F172A"
                  opacity="0.9"
                />
                <text x="6" y="17" fill="#FFFFFF" className="text-[10px] font-mono font-bold">
                  ({activeMoleFraction.toFixed(4)}, {Math.round(currentPressureTorr)} torr)
                </text>
              </g>
            </g>

            {/* Slope equation badge on graph */}
            <g transform={`translate(${margin.left + 20}, ${margin.top + 20})`}>
              <rect
                x="0"
                y="0"
                width="160"
                height="32"
                rx="6"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text x="10" y="20" className="text-[11px] font-bold fill-slate-800 font-mono">
                Slope = KH = {khTorr.toLocaleString()} torr
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Interactive Controls for Mole Fraction & Slope (KH) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
        {/* Mole Fraction Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">
              Drag Point on Line (Mole Fraction x):
            </span>
            <span className="font-mono font-bold text-[#C0222E]">
              {activeMoleFraction.toFixed(4)}
            </span>
          </div>
          <input
            type="range"
            min="0.001"
            max="0.022"
            step="0.0005"
            value={activeMoleFraction}
            onChange={(e) => setActiveMoleFraction(parseFloat(e.target.value))}
            className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>x = 0.001</span>
            <span>x = 0.010</span>
            <span>x = 0.022</span>
          </div>
        </div>

        {/* Slope (KH) Adjuster */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">
              Adjust Slope (Henry&apos;s Constant KH):
            </span>
            <span className="font-mono font-bold text-emerald-700">
              {khTorr.toLocaleString()} torr ({(khTorr / 750).toFixed(1)} bar)
            </span>
          </div>
          <input
            type="range"
            min="20000"
            max="60000"
            step="1000"
            value={khTorr}
            onChange={(e) => setKhTorr(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Low Slope (High Solubility)</span>
            <span>Steep Slope (Low Solubility)</span>
          </div>
        </div>
      </div>

      {/* Scientific Explanation & Takeaway */}
      <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs">
        <span className="font-bold uppercase tracking-wider text-[11px] text-[#C0222E] block">
          NCERT Scientific Takeaway:
        </span>
        <p className="text-slate-700 leading-relaxed">
          The linear graph passing through the origin demonstrates that partial pressure of gas is strictly proportional to its mole fraction in solution at constant temperature (293 K).
          The slope of the line equals the Henry&apos;s law constant:
        </p>
        <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-center">
          <MathFormula expression="\text{Slope} = \frac{\Delta p}{\Delta x} = K_{\text{H}} \approx 41{,}000\text{ torr} \quad (54.7\text{ bar})" display={false} />
        </div>
      </div>
    </div>
  );
}
