"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Mountain,
  Gauge,
  Activity,
  AlertTriangle,
  RotateCcw,
  Info,
  CheckCircle2,
} from "lucide-react";

interface AltitudeLevel {
  id: string;
  name: string;
  altitudeMeters: number;
  altitudeFeet: number;
  totalPressureAtm: number;
  pO2Atm: number;
  pO2mmHg: number;
  saturationPct: number;
  clinicalStatus: "Optimal Respiration" | "Mild Acclimatization" | "Hypoxia Threshold" | "Severe Anoxia Zone";
  description: string;
}

const ALTITUDE_PRESETS: AltitudeLevel[] = [
  {
    id: "sea-level",
    name: "Sea Level (Ground Level)",
    altitudeMeters: 0,
    altitudeFeet: 0,
    totalPressureAtm: 1.0,
    pO2Atm: 0.21,
    pO2mmHg: 159.6,
    saturationPct: 99,
    clinicalStatus: "Optimal Respiration",
    description: "Standard atmospheric conditions. High driving pressure gradient solvates ample oxygen into pulmonary hemoglobin.",
  },
  {
    id: "hill-station",
    name: "Shimla / Boulder",
    altitudeMeters: 2200,
    altitudeFeet: 7200,
    totalPressureAtm: 0.78,
    pO2Atm: 0.163,
    pO2mmHg: 124.0,
    saturationPct: 94,
    clinicalStatus: "Mild Acclimatization",
    description: "Slightly reduced partial pressure. Breathing rate increases gently to compensate for lower dissolved oxygen.",
  },
  {
    id: "everest-base",
    name: "Everest Base Camp",
    altitudeMeters: 5364,
    altitudeFeet: 17600,
    totalPressureAtm: 0.52,
    pO2Atm: 0.109,
    pO2mmHg: 82.5,
    saturationPct: 78,
    clinicalStatus: "Hypoxia Threshold",
    description: "Partial pressure is nearly half that of sea level. Headaches, fatigue, and diminished cognitive clarity occur.",
  },
  {
    id: "everest-summit",
    name: "Mount Everest Summit",
    altitudeMeters: 8848,
    altitudeFeet: 29029,
    totalPressureAtm: 0.33,
    pO2Atm: 0.069,
    pO2mmHg: 52.4,
    saturationPct: 58,
    clinicalStatus: "Severe Anoxia Zone",
    description: "Extreme anoxia. Arterial oxygen is insufficient to sustain consciousness without supplemental compressed oxygen tanks.",
  },
];

export function AltitudeAnoxiaSimulation3D() {
  const [altitude, setAltitude] = useState<number>(0); // 0 to 8848m

  // Barometric formula approximation: P = 1.0 * exp(-altitude / 7400)
  const totalPressure = Math.round(Math.exp(-altitude / 7400) * 100) / 100;
  const pO2Atm = Math.round(totalPressure * 0.209 * 1000) / 1000;
  const pO2mmHg = Math.round(pO2Atm * 760 * 10) / 10;

  // Estimated arterial oxygen saturation (SpO2)
  const saturationEst = Math.max(
    50,
    Math.min(99, Math.round(99 - (altitude / 8848) * 45))
  );

  // Molecular visual density count in a fixed box (e.g. 30 down to 10)
  const moleculeDensity = Math.max(8, Math.round(32 * totalPressure));

  const handleSelectPreset = (alt: number) => {
    setAltitude(alt);
  };

  const handleReset = () => {
    setAltitude(0);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Application 3 • High Altitude &amp; Anoxia
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Barometric Pressure, Oxygen Partial Pressure &amp; Tissue Anoxia
          </h3>
          <p className="text-xs text-slate-600">
            At high altitudes, low atmospheric pressure reduces the partial pressure of oxygen, diminishing dissolved oxygen in blood and causing anoxia.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset to Sea Level"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 sm:px-6 space-y-5">
        {/* Visual Mountain Environment Card */}
        <div className="relative w-full h-[260px] bg-gradient-to-b from-sky-200 via-slate-100 to-amber-50/50 rounded-xl border border-slate-200 overflow-hidden p-4 flex flex-col justify-between">
          {/* Mountain Silhouette SVG Background */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg viewBox="0 0 800 300" className="w-full h-full object-cover">
              {/* Back Mountains */}
              <polygon points="0,300 220,120 380,240 540,80 800,300" fill="#94A3B8" />
              {/* Everest Peak */}
              <polygon points="440,300 600,40 760,300" fill="#64748B" />
              {/* Snow Cap */}
              <polygon points="570,95 600,40 630,95 615,85 600,92 585,85" fill="#FFFFFF" />
            </svg>
          </div>

          {/* Current Altitude Marker Pin */}
          <div className="relative z-10 flex items-start justify-between">
            <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-slate-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#C0222E] text-white flex items-center justify-center font-bold text-xs">
                <Mountain className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  Current Altitude: {altitude.toLocaleString()} Meters
                </span>
                <span className="text-[11px] text-slate-600 font-mono">
                  Barometric Pressure: <strong>{totalPressure} atm</strong> ({Math.round(totalPressure * 760)} mmHg)
                </span>
              </div>
            </div>

            {/* O2 Molecular Density Box (Fixed Volume Box) */}
            <div className="bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-md text-xs w-52 sm:w-60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Oxygen Molecules in 1 L Air:
              </span>
              <div className="h-10 w-full bg-slate-50 rounded-lg border border-slate-200 flex flex-wrap gap-1.5 p-1.5 items-center justify-center overflow-hidden">
                {Array.from({ length: moleculeDensity }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-[#C0222E]"
                    title="O2 molecule"
                  />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 block pt-0.5">
                Molecular density is <strong>{Math.round(totalPressure * 100)}%</strong> of sea level
              </span>
            </div>
          </div>

          {/* Clinical Status Alert */}
          <div className="relative z-10 flex items-center justify-between text-xs bg-white/90 backdrop-blur-md p-2.5 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#C0222E]" />
              <span className="font-bold text-slate-800">
                Oxygen Partial Pressure (pO2):{" "}
                <span className="font-mono text-[#C0222E]">{pO2Atm} atm</span> ({pO2mmHg} mmHg)
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-600">Blood Saturation:</span>
              <span
                className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                  saturationEst >= 90
                    ? "bg-emerald-100 text-emerald-800"
                    : saturationEst >= 75
                    ? "bg-amber-100 text-amber-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {saturationEst}% SpO2
              </span>
            </div>
          </div>
        </div>

        {/* Altitude Slider & Preset Buttons */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-[#C0222E]" />
                Ascend Mountain Altitude (Meters above sea level):
              </span>
              <span className="font-mono font-bold text-[#C0222E] text-sm">
                {altitude.toLocaleString()} m ({(altitude * 3.28084).toFixed(0)} ft)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="8848"
              step="50"
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0 m (Sea Level)</span>
              <span>2200 m</span>
              <span>5364 m (Base Camp)</span>
              <span>8848 m (Everest Summit)</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-slate-200">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">NCERT Landmarks:</span>
            {ALTITUDE_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelectPreset(p.altitudeMeters)}
                className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                  altitude === p.altitudeMeters
                    ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.name} ({p.altitudeMeters}m)
              </button>
            ))}
          </div>
        </div>

        {/* Scientific Precision Card (Fraction vs Partial Pressure) */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#C0222E] shrink-0" />
            <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
              Crucial NCERT Scientific Nuance:
            </span>
          </div>
          <p>
            Students often mistakenly assume that the percentage of oxygen in the air decreases at high altitudes. In reality, dry air maintains approximately <strong>20.9% oxygen</strong> at all altitudes in the troposphere.
          </p>
          <p>
            However, because the <em>total barometric pressure</em> drops from <MathFormula expression="1.0\text{ atm}" display={false} /> at sea level to only <MathFormula expression="0.33\text{ atm}" display={false} /> at Everest&apos;s peak, Dalton&apos;s law dictates that the <strong>partial pressure</strong> of oxygen drops in direct proportion:
          </p>
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-center font-mono text-xs">
            <MathFormula expression="p_{\text{O}_2} = x_{\text{O}_2} \times P_{\text{total}} = 0.209 \times 0.33\text{ atm} = 0.069\text{ atm} \quad (52.4\text{ mmHg})" display={false} />
          </div>
          <p>
            By Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />), the driving gradient that pushes oxygen across the alveolar membrane into pulmonary hemoglobin is drastically reduced, inducing cognitive impairment, weakness, and <strong>anoxia</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
