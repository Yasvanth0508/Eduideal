"use client";

import React, { useState } from "react";
import { SCUBA_DIVING_MIXTURE, ScubaMixtureComponent } from "../data/henrys-law-data";
import { Info, CheckCircle2, ShieldCheck } from "lucide-react";

export function DivingGasMixtureCard() {
  const [selectedGas, setSelectedGas] = useState<ScubaMixtureComponent>(
    SCUBA_DIVING_MIXTURE[0]
  );

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              NCERT Section 1.3.2 Specification
            </span>
          </div>
          <h4 className="text-base font-bold text-slate-900 mt-0.5">
            Helium-Diluted Air Mixture for Deep-Sea Scuba Diving
          </h4>
          <p className="text-xs text-slate-600">
            Tanks used by commercial and scuba divers are filled with air diluted with helium to avoid the bends and nitrogen narcosis.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>CBSE Standard Ratio</span>
        </div>
      </div>

      {/* Proportional Segmented Composition Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>Gas Cylinder Composition:</span>
          <span className="font-mono text-slate-500 text-[11px]">Total: 100%</span>
        </div>

        <div className="w-full h-8 rounded-xl overflow-hidden flex border border-slate-200 shadow-2xs">
          {SCUBA_DIVING_MIXTURE.map((item) => (
            <div
              key={item.gas}
              onClick={() => setSelectedGas(item)}
              style={{
                width: `${item.percentage}%`,
                backgroundColor: item.color,
              }}
              className="h-full flex items-center justify-center text-white text-[11px] font-bold cursor-pointer hover:opacity-90 transition-all select-none relative group"
              title={`${item.gas} (${item.formula}): ${item.percentage}%`}
            >
              <span className="truncate px-1">
                {item.formula} {item.percentage}%
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-0.5">
          <span>He: 11.7% (Helium)</span>
          <span>N2: 56.2% (Nitrogen)</span>
          <span>O2: 32.1% (Oxygen)</span>
        </div>
      </div>

      {/* Interactive Gas Detail Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SCUBA_DIVING_MIXTURE.map((item) => {
          const isSelected = selectedGas.gas === item.gas;
          return (
            <div
              key={item.gas}
              onClick={() => setSelectedGas(item)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? "bg-slate-50 border-[#C0222E] ring-1 ring-[#C0222E]"
                  : "bg-white border-slate-200 hover:bg-slate-50/70"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900 text-xs">
                  {item.gas} ({item.formula})
                </span>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <div className="text-xl font-extrabold text-slate-900 font-mono">
                {item.percentage}%
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                {item.role}
              </p>
            </div>
          );
        })}
      </div>

      {/* Scientific Principle Card */}
      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
        <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block">
          Why Helium Instead of Regular Air?
        </span>
        <p className="text-slate-700 leading-relaxed">
          Standard atmospheric air contains 78% nitrogen. Under deep underwater hydrostatic pressure, breathing 78% nitrogen saturates the blood with nitrogen molecules, producing intoxicating nitrogen narcosis and severe bends upon ascent.
          Helium has an exceptionally high Henry&apos;s law constant (<span className="font-mono font-semibold">KH = 144.97 kbar</span>), which makes it virtually insoluble in blood and body lipids, while safely diluting the mixture.
        </p>
      </div>
    </div>
  );
}
