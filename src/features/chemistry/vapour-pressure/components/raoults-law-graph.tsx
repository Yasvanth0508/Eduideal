"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { RotateCcw, Eye, EyeOff, Sliders, Info } from "lucide-react";

interface RaoultsLawGraphProps {
  p1Pure: number;
  setP1Pure: (val: number) => void;
  p2Pure: number;
  setP2Pure: (val: number) => void;
  x1: number;
  setX1: (val: number) => void;
  x2: number;
  setX2: (val: number) => void;
  unit: string;
  setUnit?: (u: string) => void;
}

export function RaoultsLawGraph({
  p1Pure,
  setP1Pure,
  p2Pure,
  setP2Pure,
  x1,
  setX1,
  x2,
  setX2,
  unit,
}: RaoultsLawGraphProps) {
  // Line visibility toggles
  const [showLine1, setShowLine1] = useState<boolean>(true); // p1
  const [showLine2, setShowLine2] = useState<boolean>(true); // p2
  const [showLineTotal, setShowLineTotal] = useState<boolean>(true); // ptotal

  // SVG Chart Dimensions
  const svgWidth = 640;
  const svgHeight = 380;
  const padding = { top: 35, right: 65, bottom: 65, left: 65 };
  const graphWidth = svgWidth - padding.left - padding.right;
  const graphHeight = svgHeight - padding.top - padding.bottom;

  // Maximum scale for Y-axis (with 15% headroom above max(p1°, p2°))
  const maxPressure = Math.max(p1Pure, p2Pure) * 1.15 || 200;

  // Coordinate mapping functions
  // x2 ranges from 0 (left) to 1 (right)
  const getSvgX = (x2Val: number) => padding.left + x2Val * graphWidth;
  const getSvgY = (pVal: number) => padding.top + graphHeight - (pVal / maxPressure) * graphHeight;

  // Calculations
  const p1 = Math.round(p1Pure * x1 * 100) / 100;
  const p2 = Math.round(p2Pure * x2 * 100) / 100;
  const pTotal = Math.round((p1 + p2) * 100) / 100;

  // Key Line Coordinates
  // Line I (p1): starts at (x2=0, p1=p1Pure) and ends at (x2=1, p1=0)
  const line1Start = { x: getSvgX(0), y: getSvgY(p1Pure) };
  const line1End = { x: getSvgX(1), y: getSvgY(0) };

  // Line II (p2): starts at (x2=0, p2=0) and ends at (x2=1, p2=p2Pure)
  const line2Start = { x: getSvgX(0), y: getSvgY(0) };
  const line2End = { x: getSvgX(1), y: getSvgY(p2Pure) };

  // Line III (ptotal): starts at (x2=0, ptotal=p1Pure) and ends at (x2=1, ptotal=p2Pure)
  const lineTotalStart = { x: getSvgX(0), y: getSvgY(p1Pure) };
  const lineTotalEnd = { x: getSvgX(1), y: getSvgY(p2Pure) };

  // Active Marker Coordinates
  const markerX = getSvgX(x2);
  const markerY1 = getSvgY(p1);
  const markerY2 = getSvgY(p2);
  const markerYTotal = getSvgY(pTotal);

  // Drag interaction on SVG
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const updateFromPointer = (clientX: number, target: SVGSVGElement) => {
    const rect = target.getBoundingClientRect();
    const localX = clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, (localX - padding.left) / graphWidth));
    const newX2 = Math.round(ratio * 1000) / 1000;
    setX2(newX2);
    setX1(Math.round((1 - newX2) * 1000) / 1000);
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true);
    updateFromPointer(e.clientX, e.currentTarget);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isDragging) {
      updateFromPointer(e.clientX, e.currentTarget);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleReset = () => {
    setP1Pure(100);
    setP2Pure(150);
    setX1(0.4);
    setX2(0.6);
    setShowLine1(true);
    setShowLine2(true);
    setShowLineTotal(true);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Interactive Graph • NCERT Figure 1.3
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Variation of Vapour Pressure with Mole Fraction
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Real-time mathematical plotting of Line I (<MathFormula expression="p_1" display={false} />), Line II (<MathFormula expression="p_2" display={false} />), and Line III (<MathFormula expression="p_{\text{total}}" display={false} />) for an ideal binary solution.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset to default values (100 kPa & 150 kPa)"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset to Default Values</span>
        </button>
      </div>

      <div className="px-5 sm:px-6 space-y-4">
        {/* Graph Legend & Line Visibility Toggles */}
        <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-slate-200 text-xs">
          <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wider">
            Toggle Graph Lines:
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Line 1 Toggle */}
            <button
              onClick={() => setShowLine1((prev) => !prev)}
              className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                showLine1
                  ? "bg-teal-50 border-teal-500 text-teal-800"
                  : "bg-white border-slate-200 text-slate-400 opacity-60"
              }`}
            >
              <span className="w-3 h-0.5 bg-teal-600 border-dashed" />
              <span>Line I: p1 = p°1 × x1</span>
              {showLine1 ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </button>

            {/* Line 2 Toggle */}
            <button
              onClick={() => setShowLine2((prev) => !prev)}
              className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                showLine2
                  ? "bg-indigo-50 border-indigo-500 text-indigo-800"
                  : "bg-white border-slate-200 text-slate-400 opacity-60"
              }`}
            >
              <span className="w-3 h-0.5 bg-indigo-600 border-dashed" />
              <span>Line II: p2 = p°2 × x2</span>
              {showLine2 ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </button>

            {/* Line 3 Toggle */}
            <button
              onClick={() => setShowLineTotal((prev) => !prev)}
              className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                showLineTotal
                  ? "bg-emerald-50 border-emerald-600 text-emerald-800"
                  : "bg-white border-slate-200 text-slate-400 opacity-60"
              }`}
            >
              <span className="w-3.5 h-1 bg-emerald-600 rounded" />
              <span>Line III: p(total) = p1 + p2</span>
              {showLineTotal ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Main Graph & Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main SVG Graph Container */}
          <div className="lg:col-span-8 bg-slate-50/70 border border-slate-200 rounded-2xl p-3 sm:p-4 flex flex-col justify-between">
            <div className="w-full overflow-x-auto py-1">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto select-none cursor-ew-resize min-w-[500px]"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                {/* Yellow background matching NCERT Figure 1.3 */}
                <rect
                  x={padding.left}
                  y={padding.top}
                  width={graphWidth}
                  height={graphHeight}
                  fill="#FEFCE8"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />

                {/* Grid Lines */}
                {[0.25, 0.5, 0.75].map((gRatio) => (
                  <g key={gRatio}>
                    <line
                      x1={getSvgX(gRatio)}
                      y1={padding.top}
                      x2={getSvgX(gRatio)}
                      y2={padding.top + graphHeight}
                      stroke="#E2E8F0"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1={padding.left}
                      y1={padding.top + graphHeight * gRatio}
                      x2={padding.left + graphWidth}
                      y2={padding.top + graphHeight * gRatio}
                      stroke="#E2E8F0"
                      strokeDasharray="4 4"
                    />
                  </g>
                ))}

                {/* Left Y-Axis Tick: Pure p°1 */}
                <text
                  x={padding.left - 8}
                  y={getSvgY(p1Pure) + 4}
                  textAnchor="end"
                  className="font-mono text-[11px] font-bold fill-teal-700"
                >
                  p°1 ({p1Pure})
                </text>
                <circle cx={padding.left} cy={getSvgY(p1Pure)} r="4" fill="#0D9488" />

                {/* Right Y-Axis Tick: Pure p°2 */}
                <text
                  x={padding.left + graphWidth + 8}
                  y={getSvgY(p2Pure) + 4}
                  textAnchor="start"
                  className="font-mono text-[11px] font-bold fill-indigo-700"
                >
                  p°2 ({p2Pure})
                </text>
                <circle cx={padding.left + graphWidth} cy={getSvgY(p2Pure)} r="4" fill="#6366F1" />

                {/* Left Y-Axis Title */}
                <text
                  x={-svgHeight / 2}
                  y={18}
                  transform="rotate(-90)"
                  textAnchor="middle"
                  className="font-sans text-[11px] font-bold fill-slate-700 tracking-wider"
                >
                  Vapour Pressure ({unit}) →
                </text>

                {/* Right Y-Axis Title */}
                <text
                  x={-svgHeight / 2}
                  y={svgWidth - 6}
                  transform="rotate(-90)"
                  textAnchor="middle"
                  className="font-sans text-[11px] font-bold fill-slate-700 tracking-wider"
                >
                  Vapour Pressure ({unit}) →
                </text>

                {/* 1. LINE I: Component 1 Partial Pressure (Dashed Teal) */}
                {showLine1 && (
                  <g>
                    <line
                      x1={line1Start.x}
                      y1={line1Start.y}
                      x2={line1End.x}
                      y2={line1End.y}
                      stroke="#0D9488"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={getSvgX(0.24)}
                      y={getSvgY(p1Pure * 0.76) - 8}
                      className="font-mono text-[11px] font-extrabold fill-teal-800"
                    >
                      Line I: p1 = p°1 × x1
                    </text>
                  </g>
                )}

                {/* 2. LINE II: Component 2 Partial Pressure (Dashed Indigo) */}
                {showLine2 && (
                  <g>
                    <line
                      x1={line2Start.x}
                      y1={line2Start.y}
                      x2={line2End.x}
                      y2={line2End.y}
                      stroke="#6366F1"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={getSvgX(0.76)}
                      y={getSvgY(p2Pure * 0.76) - 8}
                      className="font-mono text-[11px] font-extrabold fill-indigo-800"
                    >
                      Line II: p2 = p°2 × x2
                    </text>
                  </g>
                )}

                {/* 3. LINE III: Total Vapour Pressure (Solid Green) */}
                {showLineTotal && (
                  <g>
                    <line
                      x1={lineTotalStart.x}
                      y1={lineTotalStart.y}
                      x2={lineTotalEnd.x}
                      y2={lineTotalEnd.y}
                      stroke="#10B981"
                      strokeWidth="3.2"
                    />
                    <text
                      x={getSvgX(0.5)}
                      y={getSvgY((p1Pure + p2Pure) / 2) - 10}
                      textAnchor="middle"
                      className="font-mono text-[11px] font-extrabold fill-emerald-800"
                    >
                      Line III: p(total) = p1 + p2
                    </text>
                  </g>
                )}

                {/* Vertical Composition Indicator Guideline */}
                <line
                  x1={markerX}
                  y1={padding.top}
                  x2={markerX}
                  y2={padding.top + graphHeight}
                  stroke="#C0222E"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                {/* Highlighted Points on the 3 Lines */}
                {showLine1 && (
                  <circle
                    cx={markerX}
                    cy={markerY1}
                    r="5.5"
                    fill="#0D9488"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                )}
                {showLine2 && (
                  <circle
                    cx={markerX}
                    cy={markerY2}
                    r="5.5"
                    fill="#6366F1"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                )}
                {showLineTotal && (
                  <circle
                    cx={markerX}
                    cy={markerYTotal}
                    r="6.5"
                    fill="#C0222E"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                )}

                {/* X-Axis Dual Endpoints exactly as NCERT Figure 1.3 */}
                {/* Left Endpoint */}
                <text
                  x={padding.left}
                  y={padding.top + graphHeight + 16}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold fill-slate-900"
                >
                  x1 = 1
                </text>
                <text
                  x={padding.left}
                  y={padding.top + graphHeight + 30}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold fill-slate-600"
                >
                  x2 = 0
                </text>

                {/* Center Title */}
                <text
                  x={padding.left + graphWidth / 2}
                  y={padding.top + graphHeight + 22}
                  textAnchor="middle"
                  className="font-sans text-[11px] font-bold fill-slate-900"
                >
                  Mole fraction of Component 2 (x2 →)
                </text>
                <text
                  x={padding.left + graphWidth / 2}
                  y={padding.top + graphHeight + 38}
                  textAnchor="middle"
                  className="font-mono text-[10px] fill-slate-500"
                >
                  (Click or drag anywhere across the graph)
                </text>

                {/* Right Endpoint */}
                <text
                  x={padding.left + graphWidth}
                  y={padding.top + graphHeight + 16}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold fill-slate-600"
                >
                  x1 = 0
                </text>
                <text
                  x={padding.left + graphWidth}
                  y={padding.top + graphHeight + 30}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold fill-slate-900"
                >
                  x2 = 1
                </text>
              </svg>
            </div>
          </div>

          {/* Right Info & Input Controls Panel */}
          <div className="lg:col-span-4 space-y-3.5 flex flex-col justify-between">
            {/* Live Information Box / Tooltip Panel */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block border-b border-slate-200 pb-1.5 flex items-center justify-between">
                <span>Current State Tooltip:</span>
                <span className="font-mono text-[#C0222E]">x2 = {x2.toFixed(3)}</span>
              </span>

              {/* Total Vapour Pressure Highlight */}
              <div className="p-3 bg-white rounded-xl border border-emerald-300 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Total Vapour Pressure p(total):</span>
                  <span className="font-mono text-base font-extrabold text-emerald-700">
                    {pTotal} {unit}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                  p(total) = p1 + p2 = {p1} + {p2} = {pTotal} {unit}
                </div>
              </div>

              {/* Partial Pressures & Mole Fractions */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-teal-200">
                  <span className="text-[10px] font-bold uppercase text-teal-800 block">
                    Component 1
                  </span>
                  <span className="font-mono text-sm font-bold text-teal-700 block mt-0.5">
                    {p1} {unit}
                  </span>
                  <span className="text-[10px] text-slate-500 block font-mono">
                    x1 = {x1.toFixed(3)}
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-indigo-200">
                  <span className="text-[10px] font-bold uppercase text-indigo-800 block">
                    Component 2
                  </span>
                  <span className="font-mono text-sm font-bold text-indigo-700 block mt-0.5">
                    {p2} {unit}
                  </span>
                  <span className="text-[10px] text-slate-500 block font-mono">
                    x2 = {x2.toFixed(3)}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Graph Controls */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <span className="font-bold text-[11px] uppercase tracking-wider text-slate-700 block border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#C0222E]" />
                <span>Interactive Controls:</span>
              </span>

              {/* Mole Fraction Slider (x2) */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label htmlFor="graphX2Slider" className="font-bold text-slate-800">
                    Mole Fraction x2 (Component 2):
                  </label>
                  <span className="font-mono font-bold text-[#C0222E]">{x2.toFixed(3)}</span>
                </div>
                <input
                  id="graphX2Slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={x2}
                  onChange={(e) => {
                    const newX2 = Number(e.target.value);
                    setX2(newX2);
                    setX1(Math.round((1 - newX2) * 1000) / 1000);
                  }}
                  className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>Pure 1 (x2=0)</span>
                  <span>Equimolar (0.5)</span>
                  <span>Pure 2 (x2=1)</span>
                </div>
              </div>

              {/* Pure Pressure p°1 */}
              <div className="space-y-1 pt-1.5 border-t border-slate-200">
                <div className="flex justify-between items-center">
                  <label htmlFor="graphP1Input" className="font-bold text-teal-800">
                    Pure Vapour Pressure p°1 ({unit}):
                  </label>
                  <input
                    id="graphP1Input"
                    type="number"
                    min="1"
                    max="600"
                    step="1"
                    value={p1Pure}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      if (!isNaN(v) && v > 0) setP1Pure(v);
                    }}
                    className="w-16 px-2 py-0.5 text-right font-mono font-bold text-xs bg-white border border-slate-300 rounded text-teal-700"
                  />
                </div>
                <input
                  type="range"
                  min="10"
                  max="400"
                  step="5"
                  value={p1Pure}
                  onChange={(e) => setP1Pure(Number(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>

              {/* Pure Pressure p°2 */}
              <div className="space-y-1 pt-1.5 border-t border-slate-200">
                <div className="flex justify-between items-center">
                  <label htmlFor="graphP2Input" className="font-bold text-indigo-800">
                    Pure Vapour Pressure p°2 ({unit}):
                  </label>
                  <input
                    id="graphP2Input"
                    type="number"
                    min="1"
                    max="600"
                    step="1"
                    value={p2Pure}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      if (!isNaN(v) && v > 0) setP2Pure(v);
                    }}
                    className="w-16 px-2 py-0.5 text-right font-mono font-bold text-xs bg-white border border-slate-300 rounded text-indigo-700"
                  />
                </div>
                <input
                  type="range"
                  min="10"
                  max="400"
                  step="5"
                  value={p2Pure}
                  onChange={(e) => setP2Pure(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Graph Explanations Below the Graph */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#C0222E] shrink-0" />
            <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
              Key Graph Observations (NCERT Figure 1.3):
            </span>
          </div>
          <ol className="list-decimal pl-5 space-y-1 text-slate-700">
            <li>
              <strong>Component 1 partial pressure (<MathFormula expression="p_1" display={false} />)</strong> decreases as its mole fraction decreases from <MathFormula expression="x_1 = 1" display={false} /> to <MathFormula expression="x_1 = 0" display={false} /> (Line I).
            </li>
            <li>
              <strong>Component 2 partial pressure (<MathFormula expression="p_2" display={false} />)</strong> increases as its mole fraction increases from <MathFormula expression="x_2 = 0" display={false} /> to <MathFormula expression="x_2 = 1" display={false} /> (Line II).
            </li>
            <li>
              <strong>Total vapour pressure (<MathFormula expression="p_{\text{total}}" display={false} />)</strong> is the sum of both partial vapour pressures (<MathFormula expression="p_{\text{total}} = p_1 + p_2" display={false} />). It varies strictly linearly with the mole fraction of Component 2 (Line III).
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
