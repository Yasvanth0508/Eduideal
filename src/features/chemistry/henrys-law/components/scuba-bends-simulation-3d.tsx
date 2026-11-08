"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  RotateCcw,
  Gauge,
  AlertTriangle,
  CheckCircle2,
  ArrowDown,
  ArrowUp,
  ShieldAlert,
  Info,
} from "lucide-react";

export function ScubaBendsSimulation3D() {
  const [depthMeters, setDepthMeters] = useState<number>(30); // 0 to 50 meters
  const [ascentSpeed, setAscentSpeed] = useState<"safe" | "rapid">("safe");
  const [isAscending, setIsAscending] = useState<boolean>(false);

  // Hydrostatic pressure: 1 atm surface + 1 atm every 10 meters of seawater
  const ambientPressure = Math.round((1 + depthMeters / 10) * 10) / 10;

  // Dissolved nitrogen concentration index proportional to pressure (Henry's law)
  // At 1 atm: ~1.0 relative index. At 50m (6 atm): ~6.0 index.
  const dissolvedN2Index = Math.round(ambientPressure * 10) / 10;

  // Risk of bubble formation if ascending rapidly from current depth
  const bubbleRisk =
    depthMeters < 10
      ? "Minimal"
      : depthMeters < 25
      ? "Moderate"
      : depthMeters < 40
      ? "High"
      : "Extreme";

  const handleSimulateAscent = (type: "safe" | "rapid") => {
    setAscentSpeed(type);
    setIsAscending(true);
  };

  const handleReset = () => {
    setDepthMeters(30);
    setAscentSpeed("safe");
    setIsAscending(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Application 2 • Scuba Diving &amp; Bends
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Underwater Hydrostatic Pressure &amp; Decompression Sickness
          </h3>
          <p className="text-xs text-slate-600">
            Increased water depth increases the partial pressure of atmospheric gases, forcing nitrogen into blood. Rapid ascent releases dangerous gas bubbles.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset Simulation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 sm:px-6 space-y-5">
        {/* Visual Underwater Simulation Canvas */}
        <div className="relative w-full h-[280px] sm:h-[300px] bg-gradient-to-b from-sky-400 via-blue-600 to-indigo-950 rounded-xl border border-slate-200 overflow-hidden p-4 flex flex-col justify-between">
          {/* Surface & Sky Line */}
          <div className="flex items-center justify-between text-xs text-white/90 border-b border-white/20 pb-1.5">
            <span className="font-bold flex items-center gap-1.5">
              <span>Water Surface</span>
              <span className="text-[10px] font-mono opacity-80">(Depth: 0 m • 1.0 atm)</span>
            </span>
            <span className="font-mono text-[11px]">Surface Atmospheric Pressure</span>
          </div>

          {/* Diver Position Marker & Blood Capillary Visualizer */}
          <div
            className="transition-all duration-500 relative flex items-center justify-between"
            style={{
              transform: `translateY(${((depthMeters / 50) * 160 - 80)}px)`,
            }}
          >
            {/* Scuba Diver Icon & Tag */}
            <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                {depthMeters}m
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">Diver at {depthMeters} Meters</span>
                <span className="text-[11px] text-slate-600 font-mono">
                  Pressure: <strong>{ambientPressure} atm</strong> ({Math.round(ambientPressure * 101.3)} kPa)
                </span>
              </div>
            </div>

            {/* Microscopic Blood Capillary Cross-Section Card */}
            <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-xl border border-slate-200 shadow-lg text-xs space-y-1.5 w-60 sm:w-64">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Blood Vessel In Vivo State:
              </span>
              <div className="h-9 w-full bg-red-100 rounded-lg border border-red-300 relative flex items-center px-2 overflow-hidden">
                <span className="text-[9px] font-bold text-red-900 absolute left-2 top-0.5">
                  Arterial Bloodstream
                </span>
                {/* Dissolved Particles */}
                <div className="flex items-center gap-1.5 pt-2">
                  {Array.from({ length: Math.min(18, Math.round(dissolvedN2Index * 3)) }).map((_, i) => (
                    <span
                      key={i}
                      className="w-2 h-2 rounded-full bg-blue-700 shrink-0"
                      title="Dissolved N2 molecule"
                    />
                  ))}
                  {isAscending && ascentSpeed === "rapid" && depthMeters >= 15 && (
                    <div className="flex items-center gap-1 ml-1 animate-bounce">
                      <span className="w-4 h-4 rounded-full bg-white border-2 border-red-600 shrink-0 shadow-xs" />
                      <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-red-600 shrink-0 shadow-xs" />
                    </div>
                  )}
                </div>
              </div>
              <span className="text-[10px] text-slate-600 block">
                Dissolved N2: <strong>{dissolvedN2Index}x</strong> normal sea-level concentration
              </span>
            </div>
          </div>

          {/* Deep Sea Seabed Floor Marker */}
          <div className="flex items-center justify-between text-xs text-white/80 border-t border-white/20 pt-1">
            <span className="text-[11px] font-mono">Deep Seafloor: 50 m (6.0 atm hydrostatic)</span>
            <span className="text-[10px] text-sky-200">Deep-Water High Pressure Zone</span>
          </div>
        </div>

        {/* Depth Slider & Ascent Controllers */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          {/* Depth Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-[#C0222E]" />
                Select Diving Depth:
              </span>
              <span className="font-mono font-bold text-[#C0222E] text-sm">
                {depthMeters} m ({ambientPressure} atm)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="2"
              value={depthMeters}
              onChange={(e) => {
                setDepthMeters(Number(e.target.value));
                setIsAscending(false);
              }}
              className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0 m (Surface • 1 atm)</span>
              <span>25 m (3.5 atm)</span>
              <span>50 m (Deep • 6.0 atm)</span>
            </div>
          </div>

          {/* Ascent Simulation Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="text-xs text-slate-700">
              <span className="font-bold block">Simulate Diver Ascent:</span>
              <span className="text-[11px] text-slate-500">
                Observe nitrogen bubble formation in blood vessels.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSimulateAscent("safe")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  ascentSpeed === "safe" && isAscending
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Safe Slow Ascent</span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulateAscent("rapid")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  ascentSpeed === "rapid" && isAscending
                    ? "bg-[#C0222E] text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                <span>Rapid Ascent (The Bends)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Medical / Scientific Status Banner */}
        {isAscending && (
          <div
            className={`p-4 rounded-xl border space-y-1.5 text-xs animate-fadeIn ${
              ascentSpeed === "safe"
                ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
                : "bg-red-50/80 border-red-200 text-red-950"
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-wider">
              {ascentSpeed === "safe" ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Controlled Decompression: Safe Elimination</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-red-600" />
                  <span>Pathological State: Capillary Gas Embolism (The Bends)</span>
                </>
              )}
            </div>
            <p className="leading-relaxed">
              {ascentSpeed === "safe"
                ? "During a slow, staged ascent, the gradual reduction in ambient pressure allows dissolved nitrogen to diffuse out of blood capillaries smoothly and be exhaled through the lungs without nucleating micro-bubbles."
                : "During a rapid ascent, ambient pressure drops precipitously. Dissolved nitrogen becomes instantly supersaturated and violently separates from blood as macroscopic bubbles. These nitrogen gas bubbles occlude narrow capillaries, causing excruciating joint pain, neurological impairment, and life-threatening decompression sickness ('the bends')."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
