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
  isCalculated?: boolean;
  isOutdated?: boolean;
}

export function ConcentrationMeter({
  value,
  formattedValue,
  unitLabel,
  maxScale,
  minScale = 0,
  soluteColor = "#C0222E",
  showValues = true,
  isCalculated = true,
  isOutdated = false,
}: ConcentrationMeterProps) {
  // Normalized percentage of meter height (0% to 100%)
  const clampedRatio = isCalculated
    ? Math.max(0, Math.min(1.0, (value - minScale) / (maxScale - minScale)))
    : 0;
  const percentageHeight = clampedRatio * 100;

  return (
    <div className="flex flex-col items-center select-none w-full max-w-[120px] py-1">
      {/* Title */}
      <div className="text-center mb-1.5">
        <span className="text-xs font-bold text-slate-900 block leading-tight">
          Concentration
        </span>
        <span className="text-[10px] font-medium text-slate-500 font-sans block truncate max-w-[105px]">
          ({unitLabel})
        </span>
      </div>

      {/* Top Label: "high" */}
      <span className="text-[10px] font-sans text-slate-500 mb-1 font-medium">high</span>

      {/* Vertical Gradient Bar with Arrow Pointer */}
      <div className="relative w-7 sm:w-8 h-52 sm:h-60 border-2 border-slate-400 bg-white rounded-sm shadow-inner flex flex-col justify-end overflow-visible">
        {/* Background Color Gradient */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: isCalculated
              ? `linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(254, 202, 202, 0.4) 30%, ${soluteColor} 100%)`
              : `linear-gradient(to top, #f8fafc 0%, #f1f5f9 100%)`,
            opacity: isCalculated ? (isOutdated ? 0.6 : 1.0) : 0.25,
          }}
        />

        {/* Dynamic Pointer Arrow on the Right */}
        <div
          className={`absolute -right-6 -translate-y-1/2 flex items-center transition-all duration-300 ease-out z-20 pointer-events-none ${
            isCalculated ? "opacity-100" : "opacity-40"
          }`}
          style={{ bottom: `${percentageHeight}%` }}
        >
          {/* Arrow pointing left toward meter */}
          <div
            className="w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-r-[10px] shadow-sm"
            style={{ borderRightColor: isCalculated ? "#FCA5A5" : "#cbd5e1" }}
          />
          <div
            className="w-3.5 h-3.5 rounded-r-xs shadow-sm flex items-center justify-center -ml-0.5"
            style={{ backgroundColor: isCalculated ? "#FCA5A5" : "#cbd5e1" }}
          />
        </div>
      </div>

      {/* Bottom Label: "zero" */}
      <span className="text-[10px] font-sans text-slate-500 mt-1 font-medium">zero</span>

      {/* Numerical Value Readout */}
      {showValues && (
        <div className="mt-2 text-center bg-white border border-slate-200/90 px-2 py-1.5 rounded-xl shadow-2xs w-full">
          {isCalculated ? (
            <>
              <span className={`text-xs font-bold font-mono block truncate ${
                isOutdated ? "text-amber-600 line-through opacity-70" : "text-[#C0222E]"
              }`}>
                {formattedValue}
              </span>
              {isOutdated && (
                <span className="text-[8px] font-bold text-amber-600 uppercase tracking-tight block">
                  Click = to update
                </span>
              )}
            </>
          ) : (
            <span className="text-xs font-mono text-slate-400 block italic">
              Pending =
            </span>
          )}
        </div>
      )}
    </div>
  );
}
