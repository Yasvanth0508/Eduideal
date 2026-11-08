"use client";

import React from "react";

interface ConcentrationMeterProps {
  value: number; // Raw numerical concentration
  formattedValue: string;
  unitLabel: string;
  maxScale: number; // e.g. 100 for %, 1.0 for mole fraction, 5.0 for Molarity
  minScale?: number;
  soluteColor?: string;
  showValues?: boolean;
}

export function ConcentrationMeter({
  value,
  formattedValue,
  unitLabel,
  maxScale,
  minScale = 0,
  soluteColor = "#C0222E",
  showValues = true,
}: ConcentrationMeterProps) {
  // Normalized percentage of meter height (0% to 100%)
  const clampedRatio = Math.max(0, Math.min(1.0, (value - minScale) / (maxScale - minScale)));
  const percentageHeight = clampedRatio * 100;

  return (
    <div className="flex flex-col items-center select-none w-28 sm:w-32 py-2">
      {/* Title */}
      <div className="text-center mb-2">
        <span className="text-xs font-bold text-slate-900 block leading-tight">
          Concentration
        </span>
        <span className="text-[11px] font-medium text-slate-500 font-sans block">
          ({unitLabel})
        </span>
      </div>

      {/* Top Label: "high" */}
      <span className="text-[11px] font-sans text-slate-600 mb-1 font-medium">high</span>

      {/* Vertical Gradient Bar with Arrow Pointer */}
      <div className="relative w-8 h-64 sm:h-72 border-2 border-slate-400 bg-white rounded-sm shadow-inner flex flex-col justify-end">
        {/* Background Color Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(254, 202, 202, 0.4) 30%, ${soluteColor} 100%)`,
          }}
        />

        {/* Dynamic Pointer Arrow on the Right */}
        <div
          className="absolute -right-7 -translate-y-1/2 flex items-center transition-all duration-150 ease-out z-20 pointer-events-none"
          style={{ bottom: `${percentageHeight}%` }}
        >
          {/* Arrow pointing left toward meter */}
          <div
            className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[12px] shadow-sm"
            style={{ borderRightColor: "#FCA5A5" }}
          />
          <div
            className="w-4 h-4 rounded-r-sm shadow-sm flex items-center justify-center -ml-0.5"
            style={{ backgroundColor: "#FCA5A5" }}
          />
        </div>
      </div>

      {/* Bottom Label: "zero" */}
      <span className="text-[11px] font-sans text-slate-600 mt-1 font-medium">zero</span>

      {/* Numerical Value Readout */}
      {showValues && (
        <div className="mt-3 text-center bg-slate-50 border border-slate-200/90 px-2.5 py-1.5 rounded-xl shadow-2xs w-full">
          <span className="text-sm font-bold font-mono text-[#C0222E] block truncate">
            {formattedValue}
          </span>
        </div>
      )}
    </div>
  );
}
