"use client";

import React from "react";

interface VerticalSliderProps {
  label: string;
  sublabel: string; // e.g. "(moles)" or "(grams)"
  topLabel?: string; // e.g. "lots" or "full"
  bottomLabel?: string; // e.g. "none" or "low"
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (val: number) => void;
  showNumericInput?: boolean;
}

export function VerticalSlider({
  label,
  sublabel,
  topLabel = "lots",
  bottomLabel = "none",
  value,
  min,
  max,
  step = 0.01,
  unit,
  onChange,
  showNumericInput = true,
}: VerticalSliderProps) {
  // Normalized 0 to 1
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));

  return (
    <div className="flex flex-col items-center select-none w-28 sm:w-32 py-2">
      {/* Label and Sublabel */}
      <div className="text-center mb-2">
        <span className="text-xs font-bold text-slate-900 block leading-tight">
          {label}
        </span>
        <span className="text-[11px] font-medium text-slate-500 font-sans block">
          {sublabel}
        </span>
      </div>

      {/* Top Tag */}
      <span className="text-[11px] font-sans text-slate-600 mb-1 font-medium">{topLabel}</span>

      {/* Vertical Slider Track Container */}
      <div className="relative w-8 h-64 sm:h-72 flex items-center justify-center">
        {/* Track Line */}
        <div className="absolute w-2 h-full bg-slate-300 rounded-full shadow-inner" />

        {/* Active Fill along track */}
        <div
          className="absolute bottom-0 w-2 bg-sky-500 rounded-full transition-all duration-75 pointer-events-none"
          style={{ height: `${ratio * 100}%` }}
        />

        {/* Invisible Vertical Range Input spanning full track */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20 appearance-none -rotate-180"
          style={{ writingMode: "vertical-lr", direction: "rtl" }}
        />

        {/* Visual Handle Knob (matching reference blue rounded rectangular slider thumb) */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-10 h-6 bg-gradient-to-b from-sky-400 to-sky-600 border border-sky-700 rounded-lg shadow-md flex items-center justify-center pointer-events-none z-10 transition-all duration-75"
          style={{ bottom: `calc(${ratio * 100}% - 12px)` }}
        >
          {/* Subtle horizontal grip notch */}
          <div className="w-4 h-0.5 bg-white/70 rounded-full" />
        </div>
      </div>

      {/* Bottom Tag */}
      <span className="text-[11px] font-sans text-slate-600 mt-1 font-medium">{bottomLabel}</span>

      {/* Editable Number Input for Precise Values */}
      {showNumericInput && (
        <div className="mt-3 flex items-center gap-1 bg-white border border-slate-200/90 rounded-xl px-2 py-1 shadow-2xs w-full">
          <input
            type="number"
            step={step}
            value={isNaN(value) ? "" : value}
            onChange={(e) => {
              const parsed = parseFloat(e.target.value);
              if (!isNaN(parsed)) {
                onChange(parsed);
              }
            }}
            className="w-full text-xs font-mono font-bold text-center text-slate-800 focus:outline-none"
          />
          <span className="text-[10px] font-mono text-slate-400 shrink-0">{unit}</span>
        </div>
      )}
    </div>
  );
}
