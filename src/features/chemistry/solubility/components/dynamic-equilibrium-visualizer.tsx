"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, CheckCircle2, TrendingUp, Sparkles, Info } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

export function DynamicEquilibriumVisualizer() {
  const [timeStep, setTimeStep] = useState<number>(0); // 0 to 100
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showEquilibriumPoint, setShowEquilibriumPoint] = useState<boolean>(true);
  const [showValues, setShowValues] = useState<boolean>(true);

  // Time progress animation loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeStep((prev) => {
        if (prev >= 100) {
          setIsRunning(false);
          return 100;
        }
        return prev + 1;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Mathematical rate functions:
  // Dissolution rate starts at 100 and drops exponentially toward equilibrium value 50
  // Crystallisation rate starts at 0 and rises exponentially toward equilibrium value 50
  // Equilibrium is reached around time = 60
  const tNorm = Math.min(60, timeStep) / 60;
  const rateDissolution = Math.round(100 - 50 * (1 - Math.exp(-3 * tNorm)) / (1 - Math.exp(-3)));
  const rateCrystallisation = Math.round(50 * (1 - Math.exp(-3 * tNorm)) / (1 - Math.exp(-3)));
  const isAtEquilibrium = timeStep >= 60;

  const handleReset = () => {
    setIsRunning(false);
    setTimeStep(0);
  };

  // SVG Coordinates for rate graph (width 500, height 260)
  // X: 60 (t=0) to 460 (t=100)
  // Y: 220 (rate=0) to 40 (rate=100)
  const getX = (t: number) => 60 + (t / 100) * 400;
  const getY = (rate: number) => 220 - (rate / 100) * 180;

  // Generate SVG path points for the two curves
  const dissolutionPoints = Array.from({ length: timeStep + 1 }).map((_, i) => {
    const t = i;
    const tn = Math.min(60, t) / 60;
    const r = 100 - 50 * (1 - Math.exp(-3 * tn)) / (1 - Math.exp(-3));
    return `${getX(t)},${getY(r)}`;
  }).join(" ");

  const crystallisationPoints = Array.from({ length: timeStep + 1 }).map((_, i) => {
    const t = i;
    const tn = Math.min(60, t) / 60;
    const r = 50 * (1 - Math.exp(-3 * tn)) / (1 - Math.exp(-3));
    return `${getX(t)},${getY(r)}`;
  }).join(" ");

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Rate vs Time Graph
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Dynamic Equilibrium Rate Visualiser
          </h3>
          <p className="text-xs text-slate-600">
            Watch the rate of dissolution and rate of crystallisation converge to reach dynamic equilibrium.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] transition-colors cursor-pointer shadow-2xs"
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>{timeStep === 100 ? "Restart" : timeStep === 0 ? "Start Graph" : "Resume"}</span>
              </>
            )}
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Graph & Live Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[68fr_32fr] gap-4 items-stretch">
        {/* Dynamic Rate Curve SVG Canvas */}
        <div className="bg-[#FAFAFA] border border-slate-200/90 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs px-2 mb-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#C0222E] inline-block" />
                <span className="font-semibold text-slate-800 text-[11px]">Rate of Dissolution</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#0284C7] inline-block" />
                <span className="font-semibold text-slate-800 text-[11px]">Rate of Crystallisation</span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Time: {timeStep}%
            </span>
          </div>

          {/* SVG Graph Viewport */}
          <div className="w-full aspect-[2/1] max-h-[280px]">
            <svg viewBox="0 0 500 250" className="w-full h-full select-none">
              {/* Grid Lines */}
              <line x1="60" y1="40" x2="480" y2="40" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="60" y1="130" x2="480" y2="130" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="60" y1="220" x2="480" y2="220" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="60" y1="30" x2="60" y2="220" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Equilibrium Vertical Marker at t=60 */}
              {showEquilibriumPoint && (
                <g>
                  <line
                    x1={getX(60)}
                    y1="30"
                    x2={getX(60)}
                    y2="220"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={getX(60) + 5}
                    y="45"
                    fill="#059669"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    Equilibrium Point (t_eq)
                  </text>
                </g>
              )}

              {/* Dissolution Rate Curve (Red) */}
              {timeStep > 0 && (
                <polyline
                  fill="none"
                  stroke="#C0222E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  points={dissolutionPoints}
                />
              )}

              {/* Crystallisation Rate Curve (Blue) */}
              {timeStep > 0 && (
                <polyline
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  points={crystallisationPoints}
                />
              )}

              {/* Active Moving Point Markers */}
              {timeStep > 0 && (
                <>
                  <circle
                    cx={getX(timeStep)}
                    cy={getY(rateDissolution)}
                    r="4.5"
                    fill="#C0222E"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <circle
                    cx={getX(timeStep)}
                    cy={getY(rateCrystallisation)}
                    r="4.5"
                    fill="#0284C7"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </>
              )}

              {/* Axes Labels */}
              <text x="250" y="242" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="sans-serif">
                Time (t) ⟶
              </text>
              <text
                x="20"
                y="130"
                fill="#64748b"
                fontSize="11"
                textAnchor="middle"
                fontFamily="sans-serif"
                transform="rotate(-90 20 130)"
              >
                Rate of Process ⟶
              </text>
              <text x="50" y="44" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                Max
              </text>
              <text x="50" y="134" fill="#059669" fontSize="9" textAnchor="end" fontFamily="monospace" fontWeight="bold">
                R_eq
              </text>
              <text x="50" y="224" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                0
              </text>
            </svg>
          </div>

          <span className="text-[10px] text-slate-400 font-mono px-2 pt-1 text-center block">
            * Conceptual illustrative rate curves representing Le Chatelier equilibrium convergence.
          </span>
        </div>

        {/* Live Dynamic Readings & Concept Card */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Current Process Rates
            </span>

            {/* Readout Panels */}
            <div className="space-y-2">
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-700 block">
                    Rate of Dissolution:
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Solute ⟶ Solution
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-[#C0222E]">
                  {rateDissolution} <span className="text-[10px] font-normal text-slate-400">units</span>
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-2.5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-700 block">
                    Rate of Crystallisation:
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Solution ⟶ Solid
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-[#0284C7]">
                  {rateCrystallisation} <span className="text-[10px] font-normal text-slate-400">units</span>
                </span>
              </div>
            </div>

            {/* Equilibrium Status Indicator */}
            <div
              className={`p-3 rounded-xl border text-xs transition-colors ${
                isAtEquilibrium
                  ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                  : "bg-amber-50 border-amber-200 text-amber-950"
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1">
                {isAtEquilibrium ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Dynamic Equilibrium Established</span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span>Approaching Equilibrium...</span>
                  </>
                )}
              </div>
              <p className="text-[11px] leading-relaxed">
                {isAtEquilibrium
                  ? "The rate of dissolution equals the rate of crystallisation. Concentration remains perfectly constant, but molecules continue to exchange dynamically!"
                  : "Rate of dissolution exceeds crystallisation. Solute concentration in the liquid continues to rise."}
              </p>
            </div>
          </div>

          {/* Core Takeaway Box */}
          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              Crucial NCERT Concept
            </span>
            <p className="text-[11px] text-slate-700 leading-snug">
              Dynamic equilibrium does <strong>not</strong> mean chemical processes stop. Dissolution and precipitation continue indefinitely at exactly equal rates!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
