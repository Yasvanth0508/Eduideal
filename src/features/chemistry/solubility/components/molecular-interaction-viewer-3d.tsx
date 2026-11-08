"use client";

import React, { useState } from "react";
import {
  SOLUTE_OPTIONS,
  SOLVENT_OPTIONS,
  INTERACTION_MATRIX,
  SoluteData,
  SolventData,
} from "../data/solubility-data";
import { MathFormula } from "@/components/ui/math-formula";
import { Check, X, RotateCcw, Sparkles, Layers, Info } from "lucide-react";

export function MolecularInteractionViewer3D() {
  const [selectedSoluteId, setSelectedSoluteId] = useState<string>("nacl");
  const [selectedSolventId, setSelectedSolventId] = useState<string>("water");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const solute: SoluteData =
    SOLUTE_OPTIONS.find((s) => s.id === selectedSoluteId) || SOLUTE_OPTIONS[0];
  const solvent: SolventData =
    SOLVENT_OPTIONS.find((s) => s.id === selectedSolventId) || SOLVENT_OPTIONS[0];

  const pairKey = `${selectedSoluteId}-${selectedSolventId}`;
  const interaction = INTERACTION_MATRIX[pairKey] || {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Incompatible Forces",
    scientificExplanation: "Incompatible intermolecular interactions prevent dissolution.",
    molecularReason: "Thermodynamically unfavorable mixing.",
  };

  const handleReset = () => {
    setSelectedSoluteId("nacl");
    setSelectedSolventId("water");
    setIsSimulating(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Interactive Molecular Viewer
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Like Dissolves Like: Solute-Solvent Interaction Explorer
          </h3>
          <p className="text-xs text-slate-600">
            Compare polar, ionic, and non-polar molecular structures to see how intermolecular forces govern solubility.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset Pair</span>
        </button>
      </div>

      {/* Main 3-Column Selector & Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[28fr_44fr_28fr] gap-4 items-stretch">
        {/* Left Column: Solute Selector */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 space-y-3 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
              1. Select Solute (Solid)
            </span>
            <div className="space-y-1.5">
              {SOLUTE_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedSoluteId(item.id)}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer ${
                    selectedSoluteId === item.id
                      ? "bg-white border-[#C0222E] shadow-2xs font-semibold text-slate-900"
                      : "bg-white/60 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-[10px] font-mono text-slate-500">{item.formula}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {item.type === "ionic"
                      ? "Ionic lattice (Na⁺ / Cl⁻)"
                      : item.type === "polar-covalent"
                      ? "Polar molecular (5 -OH groups)"
                      : "Non-polar aromatic hydrocarbon"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              Active Solute Structure
            </span>
            <p className="text-[11px] text-slate-700 leading-relaxed">
              {solute.structureDescription}
            </p>
          </div>
        </div>

        {/* Center Column: Molecular Interaction Display */}
        <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Top Status Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-slate-300">
                {solute.name} + {solvent.name}
              </span>
            </div>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                interaction.isSoluble
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-red-500/20 text-red-300 border border-red-500/40"
              }`}
            >
              {interaction.solubilityCategory}
            </span>
          </div>

          {/* Center Schematic Molecular Interaction Graphics */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-4">
            {/* Molecular Pair Diagram */}
            <div className="flex items-center justify-center gap-6 sm:gap-10 w-full max-w-sm">
              {/* Solute Molecule Schematic */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center p-2 relative shadow-inner">
                  {solute.id === "nacl" && (
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="w-7 h-7 rounded-full bg-indigo-500 text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm">
                        Na⁺
                      </div>
                      <div className="w-7 h-7 rounded-full bg-emerald-500 text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm">
                        Cl⁻
                      </div>
                      <div className="w-7 h-7 rounded-full bg-emerald-500 text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm">
                        Cl⁻
                      </div>
                      <div className="w-7 h-7 rounded-full bg-indigo-500 text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm">
                        Na⁺
                      </div>
                    </div>
                  )}

                  {solute.id === "glucose" && (
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 border-2 border-amber-400 rotate-45 rounded-sm flex items-center justify-center">
                        <span className="text-[9px] font-bold text-amber-200 -rotate-45">C₆</span>
                      </div>
                      <span className="text-[9px] text-amber-300 font-mono mt-1">5× -OH</span>
                    </div>
                  )}

                  {solute.id === "naphthalene" && (
                    <div className="flex items-center -space-x-1">
                      <div className="w-8 h-8 rounded-full border-2 border-slate-400 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full border border-dashed border-slate-500" />
                      </div>
                      <div className="w-8 h-8 rounded-full border-2 border-slate-400 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full border border-dashed border-slate-500" />
                      </div>
                    </div>
                  )}

                  {solute.id === "anthracene" && (
                    <div className="flex items-center -space-x-1 scale-90">
                      <div className="w-6 h-6 rounded-full border-2 border-teal-400 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full border border-dashed border-teal-500" />
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-teal-400 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full border border-dashed border-teal-500" />
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-teal-400 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full border border-dashed border-teal-500" />
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-300 text-center">
                  {solute.name}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {solute.type === "ionic"
                    ? "Ionic Polar"
                    : solute.type === "polar-covalent"
                    ? "Polar Molecular"
                    : "Non-Polar"}
                </span>
              </div>

              {/* Interaction Indicator */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-colors ${
                    interaction.isSoluble
                      ? "bg-emerald-500/20 border-emerald-400 text-emerald-400"
                      : "bg-red-500/20 border-red-400 text-red-400"
                  }`}
                >
                  {interaction.isSoluble ? (
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <X className="w-5 h-5 stroke-[2.5]" />
                  )}
                </div>
                <span className="text-[10px] font-mono uppercase mt-1 tracking-wider text-slate-400 text-center">
                  {interaction.isSoluble ? "Favourable" : "Unfavourable"}
                </span>
              </div>

              {/* Solvent Molecule Schematic */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center p-2 relative shadow-inner">
                  {solvent.id === "water" ? (
                    <div className="relative w-14 h-12 flex items-center justify-center">
                      {/* Oxygen Atom (center top) */}
                      <div className="absolute top-0 w-7 h-7 rounded-full bg-red-500 text-[9px] font-bold flex items-center justify-center text-white shadow-xs">
                        Oᵟ⁻
                      </div>
                      {/* Two Hydrogen Atoms (bent geometry 104.5°) */}
                      <div className="absolute bottom-0 left-0 w-4 h-4 rounded-full bg-slate-200 text-[8px] font-bold flex items-center justify-center text-slate-900 shadow-xs">
                        Hᵟ⁺
                      </div>
                      <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-slate-200 text-[8px] font-bold flex items-center justify-center text-slate-900 shadow-xs">
                        Hᵟ⁺
                      </div>
                    </div>
                  ) : (
                    /* Benzene Ring */
                    <div className="w-12 h-12 rounded-full border-2 border-stone-300 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full border border-dashed border-stone-400 flex items-center justify-center text-[8px] text-stone-300 font-mono">
                        π-cloud
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-300 text-center">
                  {solvent.name}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {solvent.polarity === "polar"
                    ? "Polar Dipole (1.85 D)"
                    : "Non-Polar (0.00 D)"}
                </span>
              </div>
            </div>

            {/* Interaction Type Banner */}
            <div className="mt-4 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-[11px] font-mono text-slate-300">
              Intermolecular force: <strong className="text-white">{interaction.interactionType}</strong>
            </div>
          </div>

          {/* Bottom Explanation Card */}
          <div className="relative z-10 bg-slate-800/90 border border-slate-700 rounded-lg p-3 text-xs space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Molecular Analysis:
            </span>
            <p className="text-[11px] text-slate-200 leading-relaxed">
              {interaction.scientificExplanation}
            </p>
          </div>
        </div>

        {/* Right Column: Solvent Selector */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 space-y-3 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
              2. Select Solvent (Liquid)
            </span>
            <div className="space-y-1.5">
              {SOLVENT_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedSolventId(item.id)}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer ${
                    selectedSolventId === item.id
                      ? "bg-white border-[#C0222E] shadow-2xs font-semibold text-slate-900"
                      : "bg-white/60 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-[10px] font-mono text-slate-500">{item.formula}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {item.polarity === "polar"
                      ? "Polar (Bent H₂O, ε = 78.4)"
                      : "Non-polar (Aromatic ring, ε = 2.28)"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              Key Rule: Like Dissolves Like
            </span>
            <p className="text-[11px] text-slate-700 leading-relaxed">
              Polar and ionic substances dissolve in polar solvents. Non-polar substances dissolve in non-polar solvents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
