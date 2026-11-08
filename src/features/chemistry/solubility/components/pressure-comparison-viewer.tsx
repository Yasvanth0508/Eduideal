"use client";

import React, { useState } from "react";
import { Gauge, RotateCcw, ArrowDown, Info, Equal, CheckCircle2 } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

export function PressureComparisonViewer() {
  const [pressureAtm, setPressureAtm] = useState<number>(1); // 1 atm to 100 atm

  // Baseline standard values for solid NaCl in 100 g water at 20°C:
  const basePressure = 1.0;
  const baseVolume = 100.0; // mL
  const baseSolubility = 36.0; // g / 100 g H2O

  // Physical calculation:
  // Water isothermal compressibility: beta ≈ 4.6 × 10^-5 bar^-1
  // Over 100 atm, volume compression is ~0.46% (extremely negligible)
  const compressionFraction = (pressureAtm - 1) * 0.000046;
  const currentVolume = Number((baseVolume * (1 - compressionFraction)).toFixed(2));
  const volumeChangePct = Number((compressionFraction * 100).toFixed(2));

  // Solid dissolution volume of activation is typically minuscule (ΔV_sol ≈ ±1 to 5 cm^3/mol).
  // Over 100 atm, change in solid solubility is < 0.05 g (< 0.14%), practically zero.
  const currentSolubility = Number((baseSolubility + (pressureAtm - 1) * 0.0003).toFixed(2));
  const solubilityChange = Number((currentSolubility - baseSolubility).toFixed(2));

  // Piston vertical displacement in SVG (pixels):
  // Piston rests at y = 70 at 1 atm. At 100 atm, it moves down by ONLY 3 pixels,
  // accurately reflecting that liquids and solids are practically incompressible!
  const pistonDeltaY = ((pressureAtm - 1) / 99) * 3.5;

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-6 shadow-xs max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              NCERT Section 1.3.1 Factor 4
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Effect of Pressure on Solid Solubility in Liquids
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Compare two identical solution cylinders: at 1 atm (standard) versus elevated pressure (up to 100 atm) to observe why condensed phases are pressure-invariant.
          </p>
        </div>

        <button
          onClick={() => setPressureAtm(1)}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset to 1 atm</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* 1. SIDE-BY-SIDE CYLINDER EXPERIMENT STAGE */}
      {/* ============================================================== */}
      <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        {/* Stage Header Labels */}
        <div className="grid grid-cols-2 gap-4 pb-2 border-b border-slate-200 text-center">
          <div>
            <span className="text-xs font-bold text-slate-900 block">
              CYLINDER A: Initial Condition
            </span>
            <span className="text-[11px] font-mono font-semibold text-slate-500">
              Standard Atmospheric Pressure (1.0 atm)
            </span>
          </div>

          <div>
            <span className="text-xs font-bold text-slate-900 block">
              CYLINDER B: Applied Pressure
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#C0222E]">
              Student-Selected Pressure ({pressureAtm}.0 atm)
            </span>
          </div>
        </div>

        {/* SVG Side-by-Side Cylinders Graphic */}
        <svg
          viewBox="0 0 760 270"
          className="w-full h-auto max-h-[270px] drop-shadow-xs relative z-10"
        >
          <defs>
            {/* Laboratory Bench Surface */}
            <linearGradient id="benchPressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Glass Sheen */}
            <linearGradient id="cylinderGlassSheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
            </linearGradient>

            {/* Water Fill Gradient */}
            <linearGradient id="cylWaterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.55" />
            </linearGradient>

            {/* Steel Piston Head */}
            <linearGradient id="steelPistonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="30%" stopColor="#CBD5E1" />
              <stop offset="70%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Laboratory Bench Surface */}
          <rect x="30" y="235" width="700" height="8" rx="2" fill="url(#benchPressGrad)" />
          <line x1="15" y1="235" x2="745" y2="235" stroke="#94A3B8" strokeWidth="1.2" />

          {/* ========================================================== */}
          {/* CYLINDER A: 1 ATM INITIAL CONDITION (Left, Center x=200) */}
          {/* ========================================================== */}
          <g id="cylinder-a-1atm">
            {/* Base Shadow */}
            <ellipse cx="200" cy="234" rx="65" ry="6" fill="#000000" opacity="0.12" />

            {/* Liquid Fill in Cylinder A (from y=72 to y=228) */}
            <rect
              x="142"
              y="72"
              width="116"
              height="156"
              rx="4"
              fill="url(#cylWaterGrad)"
            />

            {/* Dissolved Solute Particles in Cylinder A (Identical pattern) */}
            {Array.from({ length: 30 }).map((_, i) => (
              <circle
                key={`a-${i}`}
                cx={154 + ((i * 29) % 92)}
                cy={88 + ((i * 37) % 128)}
                r="2.2"
                fill="#6366F1"
                opacity="0.85"
              />
            ))}

            {/* Undissolved Solid Crystal Bed at Bottom */}
            <rect x="145" y="222" width="110" height="7" rx="2" fill="#4338CA" opacity="0.85" />
            {Array.from({ length: 16 }).map((_, i) => (
              <circle
                key={`a-bed-${i}`}
                cx={150 + ((i * 13) % 100)}
                cy={224 + ((i * 7) % 4)}
                r="1.4"
                fill="#FFFFFF"
                opacity="0.9"
              />
            ))}

            {/* Glass Cylinder Walls */}
            <rect
              x="140"
              y="40"
              width="120"
              height="190"
              rx="6"
              fill="url(#cylinderGlassSheen)"
              stroke="#64748B"
              strokeWidth="2.5"
            />

            {/* Volume Graduations */}
            <g stroke="#94A3B8" strokeWidth="1" fontSize="8" fill="#64748B" fontFamily="monospace">
              <line x1="142" y1="72" x2="156" y2="72" strokeWidth="1.5" stroke="#C0222E" />
              <text x="160" y="75" fill="#C0222E" fontWeight="bold">100 mL</text>

              <line x1="142" y1="110" x2="152" y2="110" />
              <text x="156" y="113">75 mL</text>

              <line x1="142" y1="150" x2="152" y2="150" />
              <text x="156" y="153">50 mL</text>

              <line x1="142" y1="190" x2="152" y2="190" />
              <text x="156" y="193">25 mL</text>
            </g>

            {/* Cylinder A Piston Head (at resting level y=54 to 72) */}
            <rect
              x="141"
              y="54"
              width="118"
              height="18"
              rx="2"
              fill="url(#steelPistonGrad)"
              stroke="#334155"
              strokeWidth="1.2"
            />
            {/* Piston Rod */}
            <rect x="194" y="16" width="12" height="38" rx="2" fill="url(#steelPistonGrad)" stroke="#475569" strokeWidth="1" />

            {/* Pressure Readout Plaque on Rod */}
            <rect x="160" y="8" width="80" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <text x="200" y="21" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0F172A">
              P = 1.0 atm
            </text>
          </g>

          {/* ========================================================== */}
          {/* EQUIVALENCE ARROW / COMPARISON MARKER IN CENTER (x=380) */}
          {/* ========================================================== */}
          <g id="center-comparison-bridge">
            {/* Double Comparison Arrow */}
            <line x1="330" y1="130" x2="430" y2="130" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4,4" />

            {/* Equal Sign Badge */}
            <circle cx="380" cy="130" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <Equal className="w-5 h-5 text-emerald-600" />
            <text x="380" y="134" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#059669">
              ≈
            </text>

            <rect x="330" y="156" width="100" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
            <text x="380" y="170" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#065F46">
              SOLUBILITY INVARIANT
            </text>
          </g>

          {/* ========================================================== */}
          {/* CYLINDER B: ELEVATED PRESSURE (Right, Center x=560) */}
          {/* Piston moves microscopically by pistonDeltaY pixels */}
          {/* ========================================================== */}
          <g id="cylinder-b-compressed">
            {/* Base Shadow */}
            <ellipse cx="560" cy="234" rx="65" ry="6" fill="#000000" opacity="0.12" />

            {/* Liquid Fill in Cylinder B (Height changes negligibly by pistonDeltaY) */}
            <rect
              x="502"
              y={72 + pistonDeltaY}
              width="116"
              height={156 - pistonDeltaY}
              rx="4"
              fill="url(#cylWaterGrad)"
            />

            {/* Dissolved Solute Particles in Cylinder B (Visually identical concentration) */}
            {Array.from({ length: 30 }).map((_, i) => (
              <circle
                key={`b-${i}`}
                cx={514 + ((i * 29) % 92)}
                cy={88 + pistonDeltaY + ((i * 37) % 126)}
                r="2.2"
                fill="#6366F1"
                opacity="0.85"
              />
            ))}

            {/* Undissolved Solid Crystal Bed at Bottom (Unchanged) */}
            <rect x="505" y="222" width="110" height="7" rx="2" fill="#4338CA" opacity="0.85" />
            {Array.from({ length: 16 }).map((_, i) => (
              <circle
                key={`b-bed-${i}`}
                cx={510 + ((i * 13) % 100)}
                cy={224 + ((i * 7) % 4)}
                r="1.4"
                fill="#FFFFFF"
                opacity="0.9"
              />
            ))}

            {/* Glass Cylinder Walls */}
            <rect
              x="500"
              y="40"
              width="120"
              height="190"
              rx="6"
              fill="url(#cylinderGlassSheen)"
              stroke="#64748B"
              strokeWidth="2.5"
            />

            {/* Volume Graduations */}
            <g stroke="#94A3B8" strokeWidth="1" fontSize="8" fill="#64748B" fontFamily="monospace">
              <line x1="502" y1="72" x2="516" y2="72" strokeWidth="1.5" stroke="#C0222E" />
              <text x="520" y="75" fill="#C0222E" fontWeight="bold">100 mL</text>

              <line x1="502" y1="110" x2="512" y2="110" />
              <text x="516" y="113">75 mL</text>

              <line x1="502" y1="150" x2="512" y2="150" />
              <text x="516" y="153">50 mL</text>

              <line x1="502" y1="190" x2="512" y2="190" />
              <text x="516" y="193">25 mL</text>
            </g>

            {/* Cylinder B Animated Piston Head */}
            <g
              transform={`translate(0, ${pistonDeltaY})`}
              style={{ transition: "transform 0.15s ease-out" }}
            >
              {/* Piston Head */}
              <rect
                x="501"
                y="54"
                width="118"
                height="18"
                rx="2"
                fill="url(#steelPistonGrad)"
                stroke="#334155"
                strokeWidth="1.2"
              />

              {/* Piston Rod */}
              <rect x="554" y="16" width="12" height="38" rx="2" fill="url(#steelPistonGrad)" stroke="#475569" strokeWidth="1" />

              {/* Force Vectors / Load indicators when pressure > 1 atm */}
              {pressureAtm > 1 && (
                <g fill="#C0222E" stroke="#C0222E">
                  <path d="M 545,8 L 545,18 L 542,18 L 547,24 L 552,18 L 549,18 L 549,8 Z" />
                  <path d="M 575,8 L 575,18 L 572,18 L 577,24 L 582,18 L 579,18 L 579,8 Z" />
                </g>
              )}
            </g>

            {/* Pressure Readout Plaque on Cylinder B */}
            <rect
              x="520"
              y="8"
              width="80"
              height="20"
              rx="4"
              fill="#FFFFFF"
              stroke={pressureAtm > 1 ? "#C0222E" : "#CBD5E1"}
              strokeWidth={pressureAtm > 1 ? 1.5 : 1}
            />
            <text
              x="560"
              y="21"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill={pressureAtm > 1 ? "#C0222E" : "#0F172A"}
            >
              P = {pressureAtm}.0 atm
            </text>
          </g>
        </svg>

        {/* Observation Callout Banner */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-xs font-bold text-slate-900">
              Visual Observation:
            </span>
            <span className="text-xs text-slate-700">
              Even under <strong>{pressureAtm} atm</strong> of external pressure, liquid level and particle density remain virtually identical to 1 atm.
            </span>
          </div>

          <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 shrink-0">
            ΔVolume: -{volumeChangePct}% (Negligible)
          </span>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. PRESSURE CONTROL SLIDER */}
      {/* ============================================================== */}
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-[#C0222E]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Adjust Applied External Pressure (Piston Load):
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Applied Load:</span>
            <span className="font-mono text-base font-extrabold text-[#C0222E] bg-white px-2.5 py-0.5 rounded border border-slate-300">
              {pressureAtm} atm
            </span>
          </div>
        </div>

        {/* Continuous Slider */}
        <div className="space-y-1.5">
          <input
            type="range"
            min="1"
            max="100"
            step="1"
            value={pressureAtm}
            onChange={(e) => setPressureAtm(parseInt(e.target.value, 10))}
            className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C0222E]"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>1 atm (Standard)</span>
            <span>25 atm</span>
            <span>50 atm</span>
            <span>75 atm</span>
            <span>100 atm (Ultra-High)</span>
          </div>
        </div>

        {/* Quick Pressure Preset Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-semibold text-slate-600 mr-1">
            Quick Presets:
          </span>
          {[
            { label: "1 atm (Standard)", val: 1 },
            { label: "20 atm (Moderate)", val: 20 },
            { label: "50 atm (High)", val: 50 },
            { label: "100 atm (Ultra-High)", val: 100 },
          ].map((preset) => (
            <button
              key={preset.val}
              onClick={() => setPressureAtm(preset.val)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                pressureAtm === preset.val
                  ? "bg-[#C0222E] text-white border-[#C0222E] shadow-2xs font-bold"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. BEFORE-AND-AFTER COMPARISON TABLE */}
      {/* ============================================================== */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
          Direct Before-and-After Parameter Comparison:
        </span>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Physical Parameter</th>
                <th className="p-3">Cylinder A (1 atm)</th>
                <th className="p-3">Cylinder B ({pressureAtm} atm)</th>
                <th className="p-3">Observed Difference</th>
                <th className="p-3">Scientific Verdict</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              <tr>
                <td className="p-3 font-semibold">Applied External Pressure</td>
                <td className="p-3 font-mono text-slate-600">1.0 atm</td>
                <td className="p-3 font-mono font-bold text-[#C0222E]">{pressureAtm}.0 atm</td>
                <td className="p-3 font-mono font-bold text-slate-900">
                  +{pressureAtm - 1} atm ({pressureAtm}× change)
                </td>
                <td className="p-3 text-amber-800 font-medium">Massive Pressure Increase</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Solution Volume</td>
                <td className="p-3 font-mono text-slate-600">100.00 mL</td>
                <td className="p-3 font-mono font-semibold text-slate-900">{currentVolume} mL</td>
                <td className="p-3 font-mono text-slate-700">
                  -{volumeChangePct}% ({((100 - currentVolume)).toFixed(2)} mL)
                </td>
                <td className="p-3 text-emerald-800 font-medium">Negligible Compression (Incompressible)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Dissolved Solute (NaCl)</td>
                <td className="p-3 font-mono text-slate-600">36.00 g / 100 g H₂O</td>
                <td className="p-3 font-mono font-semibold text-slate-900">{currentSolubility} g / 100 g H₂O</td>
                <td className="p-3 font-mono text-slate-700">
                  +{solubilityChange} g (&lt; 0.1%)
                </td>
                <td className="p-3 text-emerald-800 font-medium">Practically Invariant</td>
              </tr>
              <tr className="bg-emerald-50/50 font-bold">
                <td className="p-3 text-emerald-950">Solid Solubility Status</td>
                <td className="p-3 font-mono text-emerald-900">36.0 g / 100 g H₂O</td>
                <td className="p-3 font-mono text-emerald-900">36.0 g / 100 g H₂O</td>
                <td className="p-3 font-mono text-emerald-900">Zero Meaningful Change</td>
                <td className="p-3 text-emerald-800 uppercase tracking-wide">
                  Practically No Significant Change
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. SCIENTIFIC EXPLANATION & SUMMARY (NCERT 1.3.1) */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Core Principle Card */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] block">
            NCERT Section 1.3.1 Core Principle:
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong>Solids and liquids are highly incompressible.</strong> Because the dissolution of a solid in a liquid produces almost zero volume change (<MathFormula expression="\Delta V \approx 0" display={false} />), the pressure-volume work term (<MathFormula expression="W = -P\Delta V \approx 0" display={false} />) is practically zero. Therefore, increasing external pressure has practically no significant effect on the solubility of solids in liquids.
          </p>
        </div>

        {/* Critical Distinction Card (Solids vs Gases) */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
          <div className="flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800">
              Crucial Contrast with Gases (Henry&apos;s Law):
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            While pressure has practically no effect on <strong>solids in liquids</strong> due to incompressibility, pressure exerts a profound, direct effect on <strong>gases in liquids</strong>, where gas solubility is directly proportional to partial pressure (<MathFormula expression="p = K_{\text{H}} x" display={false} />, Section 1.3.2).
          </p>
        </div>
      </div>
    </div>
  );
}
