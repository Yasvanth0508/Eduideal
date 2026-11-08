"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Trophy,
  Layers,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

interface MixtureItem {
  id: number;
  title: string;
  context: string;
  componentA: {
    name: string;
    description: string;
    role: "solute" | "solvent";
  };
  componentB: {
    name: string;
    description: string;
    role: "solute" | "solvent";
  };
  explanation: string;
  cbseTip: string;
}

const MIXTURES: MixtureItem[] = [
  {
    id: 1,
    title: "1. Table Salt in Water",
    context: "A spoonful of common salt (NaCl) is stirred into a 250 mL glass of drinking water.",
    componentA: {
      name: "Salt (NaCl)",
      description: "Solid crystals present in smaller quantity (approx. 5g)",
      role: "solute",
    },
    componentB: {
      name: "Water (H₂O)",
      description: "Liquid medium present in much larger quantity (250g)",
      role: "solvent",
    },
    explanation:
      "Water is present in the largest quantity and determines the final liquid state of the solution. Therefore, Water is the solvent and Salt is the solute.",
    cbseTip: "The solvent always dictates the macroscopic physical phase of the resulting homogeneous mixture.",
  },
  {
    id: 2,
    title: "2. Sugar in Water",
    context: "Granulated cane sugar (sucrose) is dissolved in warm water to prepare syrup.",
    componentA: {
      name: "Cane Sugar",
      description: "Solid molecular compound dissolved in smaller quantity",
      role: "solute",
    },
    componentB: {
      name: "Water",
      description: "Aqueous bulk liquid medium",
      role: "solvent",
    },
    explanation:
      "Sugar dissolves by forming intermolecular hydrogen bonds with water molecules. Water is the bulk component (solvent), while sugar is the dissolved component (solute).",
    cbseTip: "Even in concentrated syrups, water remains the solvent as long as it constitutes the continuous phase.",
  },
  {
    id: 3,
    title: "3. Ethanol in Water",
    context: "A lab solution containing 10 mL ethanol mixed thoroughly with 90 mL water.",
    componentA: {
      name: "Ethanol (C₂H₅OH)",
      description: "Liquid alcohol component present in lesser volume (10 mL)",
      role: "solute",
    },
    componentB: {
      name: "Water (H₂O)",
      description: "Liquid aqueous component present in larger volume (90 mL)",
      role: "solvent",
    },
    explanation:
      "When both components are in the same physical state (liquid + liquid), the component in the larger proportion is the solvent. Here, 90 mL water > 10 mL ethanol.",
    cbseTip: "When physical states are identical, relative quantity alone determines solute vs solvent.",
  },
  {
    id: 4,
    title: "4. Oxygen & Nitrogen in Clean Air",
    context: "Atmospheric air consists primarily of ~78% Nitrogen (N₂) and ~21% Oxygen (O₂) by volume.",
    componentA: {
      name: "Oxygen (O₂)",
      description: "Vital diatomic gas making up approx. 21% by volume",
      role: "solute",
    },
    componentB: {
      name: "Nitrogen (N₂)",
      description: "Inert diatomic gas making up approx. 78% of atmosphere",
      role: "solvent",
    },
    explanation:
      "Air is a gaseous solution. Because Nitrogen makes up ~78% of the mixture, it is the solvent. Oxygen (~21%), along with argon and CO₂, are the solutes.",
    cbseTip: "A frequent CBSE assertion-reason question: Air is a solution where Nitrogen acts as the gaseous solvent.",
  },
  {
    id: 5,
    title: "5. Copper in Gold (22-Carat Gold)",
    context: "Jewelry-grade 22-carat gold consists of 22 parts gold alloyed with 2 parts copper for hardness.",
    componentA: {
      name: "Copper (Cu)",
      description: "Transition metal alloyed in smaller proportion (2 parts out of 24)",
      role: "solute",
    },
    componentB: {
      name: "Gold (Au)",
      description: "Precious metal making up the vast majority (22 parts out of 24)",
      role: "solvent",
    },
    explanation:
      "This is a solid-in-solid solution (substitutional alloy). Gold is present in the largest quantity (approx. 91.6% by weight) and acts as the solvent, while Copper acts as the solute.",
    cbseTip: "Alloys are true solid solutions because atoms of solute occupy lattice positions uniformly throughout.",
  },
];

export function SoluteSolventActivity() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [placedSolute, setPlacedSolute] = useState<string | null>(null);
  const [placedSolvent, setPlacedSolvent] = useState<string | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentMixture = MIXTURES[currentIdx];

  // Candidates available to place
  const candidates = [currentMixture.componentA.name, currentMixture.componentB.name];

  const handleAssign = (item: string, zone: "solute" | "solvent") => {
    if (hasChecked) return;

    if (zone === "solute") {
      setPlacedSolute(item);
      if (placedSolvent === item) setPlacedSolvent(null);
    } else {
      setPlacedSolvent(item);
      if (placedSolute === item) setPlacedSolute(null);
    }
  };

  const handleCheckAnswer = () => {
    if (!placedSolute || !placedSolvent) return;
    setHasChecked(true);

    const isCorrect =
      (placedSolute === currentMixture.componentA.name &&
        currentMixture.componentA.role === "solute" &&
        placedSolvent === currentMixture.componentB.name &&
        currentMixture.componentB.role === "solvent") ||
      (placedSolute === currentMixture.componentB.name &&
        currentMixture.componentB.role === "solute" &&
        placedSolvent === currentMixture.componentA.name &&
        currentMixture.componentA.role === "solvent");

    if (isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < MIXTURES.length - 1) {
      setCurrentIdx((i) => i + 1);
      setPlacedSolute(null);
      setPlacedSolvent(null);
      setHasChecked(false);
    } else {
      setCompleted(true);
    }
  };

  const handleResetActivity = () => {
    setCurrentIdx(0);
    setPlacedSolute(null);
    setPlacedSolvent(null);
    setHasChecked(false);
    setScore(0);
    setCompleted(false);
  };

  const isSoluteCorrect =
    hasChecked &&
    ((placedSolute === currentMixture.componentA.name && currentMixture.componentA.role === "solute") ||
      (placedSolute === currentMixture.componentB.name && currentMixture.componentB.role === "solute"));

  const isSolventCorrect =
    hasChecked &&
    ((placedSolvent === currentMixture.componentA.name && currentMixture.componentA.role === "solvent") ||
      (placedSolvent === currentMixture.componentB.name && currentMixture.componentB.role === "solvent"));

  return (
    <div className="w-full bg-white rounded-3xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      {/* Activity Header */}
      <div className="p-6 sm:p-8 border-b border-[#E5E5E5] bg-[#FAFAFA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="type-metadata font-bold px-3 py-1 rounded-full flex items-center gap-1.5"
              style={{
                background: "var(--brand-tint)",
                color: "var(--brand)",
                border: "1px solid var(--brand-border)",
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ACTIVE CLASSIFICATION LAB</span>
            </span>
            <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
              CBSE Question {currentIdx + 1} of {MIXTURES.length}
            </MetadataText>
          </div>
          <SubsectionTitle className="text-black">
            Widget 2: Solute vs. Solvent Assignment Activity
          </SubsectionTitle>
          <CaptionText className="text-[#555555] mt-1 max-w-2xl">
            Test your understanding of NCERT principles: identify which component dissolves (solute) and which component is present in larger quantity (solvent).
          </CaptionText>
        </div>

        {/* Score Badge */}
        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E5E5E5] shadow-xs shrink-0">
          <Trophy className="w-4 h-4 text-amber-500" />
          <div className="text-right">
            <div className="text-[11px] font-semibold text-[#555555] uppercase tracking-wider">
              Score
            </div>
            <div className="text-sm font-black text-black tabular-nums">
              {score} / {MIXTURES.length}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {!completed ? (
        <div className="p-6 sm:p-8 space-y-8">
          {/* Mixture Question Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <div className="type-h4 font-bold text-black flex items-center gap-2">
              <span>{currentMixture.title}</span>
            </div>
            <p className="type-body text-[#555555]">{currentMixture.context}</p>
          </div>

          {/* Component Source Cards (Unassigned items) */}
          <div>
            <label className="type-metadata font-bold text-black uppercase tracking-wider block mb-3">
              Available Components (Click or drag to assign):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[currentMixture.componentA, currentMixture.componentB].map((comp, idx) => {
                const isSelectedSolute = placedSolute === comp.name;
                const isSelectedSolvent = placedSolvent === comp.name;

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border transition-all ${
                      isSelectedSolute || isSelectedSolvent
                        ? "bg-slate-50 border-slate-300 opacity-75"
                        : "bg-white border-[#E5E5E5] shadow-xs hover:border-[#C0222E]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-black text-base">{comp.name}</span>
                      {isSelectedSolute && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                          Placed as Solute
                        </span>
                      )}
                      {isSelectedSolvent && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                          Placed as Solvent
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#555555] mb-3">{comp.description}</p>

                    {/* Quick Assignment Buttons */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => handleAssign(comp.name, "solute")}
                        disabled={hasChecked}
                        className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          isSelectedSolute
                            ? "bg-purple-600 text-white border-purple-600 shadow-xs"
                            : "bg-white text-purple-700 border-purple-200 hover:bg-purple-50"
                        } ${hasChecked ? "cursor-not-allowed opacity-60" : ""}`}
                      >
                        Set as Solute
                      </button>
                      <button
                        onClick={() => handleAssign(comp.name, "solvent")}
                        disabled={hasChecked}
                        className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          isSelectedSolvent
                            ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                            : "bg-white text-sky-700 border-sky-200 hover:bg-sky-50"
                        } ${hasChecked ? "cursor-not-allowed opacity-60" : ""}`}
                      >
                        Set as Solvent
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Target Drop Zones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Solute Target Zone */}
            <div
              className={`p-5 rounded-2xl border-2 transition-all min-h-[140px] flex flex-col justify-between ${
                hasChecked
                  ? isSoluteCorrect
                    ? "bg-emerald-50/60 border-emerald-500"
                    : "bg-rose-50/60 border-rose-500"
                  : placedSolute
                  ? "bg-purple-50/40 border-purple-400"
                  : "bg-[#FAFAFA] border-dashed border-[#CBD5E1]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="type-metadata font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600 inline-block" />
                    <span>Target Zone: SOLUTE</span>
                  </span>
                  {hasChecked && (
                    <span>
                      {isSoluteCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600" />
                      )}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#555555]">
                  Component present in lesser quantity / dissolved substance.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60">
                {placedSolute ? (
                  <div className="font-bold text-black text-sm bg-white p-2.5 rounded-xl border border-purple-200 shadow-2xs flex items-center justify-between">
                    <span>{placedSolute}</span>
                    {!hasChecked && (
                      <button
                        onClick={() => setPlacedSolute(null)}
                        className="text-xs text-rose-500 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 italic">No component assigned yet</div>
                )}
              </div>
            </div>

            {/* Solvent Target Zone */}
            <div
              className={`p-5 rounded-2xl border-2 transition-all min-h-[140px] flex flex-col justify-between ${
                hasChecked
                  ? isSolventCorrect
                    ? "bg-emerald-50/60 border-emerald-500"
                    : "bg-rose-50/60 border-rose-500"
                  : placedSolvent
                  ? "bg-sky-50/40 border-sky-400"
                  : "bg-[#FAFAFA] border-dashed border-[#CBD5E1]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="type-metadata font-bold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-600 inline-block" />
                    <span>Target Zone: SOLVENT</span>
                  </span>
                  {hasChecked && (
                    <span>
                      {isSolventCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600" />
                      )}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#555555]">
                  Component present in largest quantity / determines physical phase.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60">
                {placedSolvent ? (
                  <div className="font-bold text-black text-sm bg-white p-2.5 rounded-xl border border-sky-200 shadow-2xs flex items-center justify-between">
                    <span>{placedSolvent}</span>
                    {!hasChecked && (
                      <button
                        onClick={() => setPlacedSolvent(null)}
                        className="text-xs text-rose-500 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 italic">No component assigned yet</div>
                )}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div>
              {!hasChecked ? (
                <button
                  onClick={handleCheckAnswer}
                  disabled={!placedSolute || !placedSolvent}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-xs cursor-pointer ${
                    placedSolute && placedSolvent
                      ? "bg-[#C0222E] text-white hover:bg-[#a61a24] active:scale-95"
                      : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                  }`}
                >
                  Verify Classification
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-black text-white hover:bg-neutral-800 transition-all flex items-center gap-2 cursor-pointer active:scale-95 shadow-xs"
                >
                  <span>
                    {currentIdx < MIXTURES.length - 1 ? "Next Mixture" : "View Final Results"}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C0222E]" />
                </button>
              )}
            </div>

            <button
              onClick={handleResetActivity}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#555555] hover:text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Entire Activity</span>
            </button>
          </div>

          {/* Feedback & Explanation Card */}
          {hasChecked && (
            <div
              className={`p-5 rounded-2xl border space-y-3 ${
                isSoluteCorrect && isSolventCorrect
                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                  : "bg-rose-50 border-rose-300 text-rose-950"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isSoluteCorrect && isSolventCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Brilliant! Exactly Correct.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>Review the NCERT rule for this mixture:</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">{currentMixture.explanation}</p>
              <div className="p-3 rounded-xl bg-white/70 border border-black/5 text-xs font-medium flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
                <span>
                  <strong>CBSE Key Takeaway:</strong> {currentMixture.cbseTip}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Final Score Card */
        <div className="p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h3 className="type-h2 font-bold text-black mb-2">Activity Completed!</h3>
            <p className="type-body text-[#555555] max-w-md mx-auto">
              You scored <strong className="text-black">{score} out of {MIXTURES.length}</strong> on the CBSE Solute vs Solvent classification challenges.
            </p>
          </div>

          <button
            onClick={handleResetActivity}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        </div>
      )}
    </div>
  );
}
