"use client";

import React, { useState } from "react";
import {
  Gamepad2,
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Star,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

type StateType = "Gas" | "Liquid" | "Solid";
type SolutionCategoryType = "Gaseous Solution" | "Liquid Solution" | "Solid Solution";

interface QuestionItem {
  id: number;
  substance: string;
  context: string;
  solutionType: SolutionCategoryType;
  soluteState: StateType;
  solventState: StateType;
  explanation: string;
}

const QUESTION_BANK: QuestionItem[] = [
  {
    id: 1,
    substance: "Soda Water (Carbonated Beverage)",
    context: "Carbon dioxide gas dissolved under high pressure in water bottles.",
    solutionType: "Liquid Solution",
    soluteState: "Gas",
    solventState: "Liquid",
    explanation:
      "Carbon dioxide gas (solute) is dissolved under pressure in liquid water (solvent), forming a liquid solution governed by Henry's Law.",
  },
  {
    id: 2,
    substance: "Clean Atmospheric Air",
    context: "The everyday breathable mixture of 78% nitrogen, 21% oxygen, and trace gases.",
    solutionType: "Gaseous Solution",
    soluteState: "Gas",
    solventState: "Gas",
    explanation:
      "Air is a gaseous solution. Nitrogen (~78%) is the solvent gas, while oxygen, argon, and carbon dioxide are the gaseous solutes.",
  },
  {
    id: 3,
    substance: "22-Carat Gold Jewelry Alloy",
    context: "Pure gold alloyed with copper to increase mechanical hardness for ornaments.",
    solutionType: "Solid Solution",
    soluteState: "Solid",
    solventState: "Solid",
    explanation:
      "Copper metal atoms (solute) replace gold atoms (solvent) in the crystal lattice, creating a substitutional solid solution (alloy).",
  },
  {
    id: 4,
    substance: "Dental Amalgam (Mercury in Silver/Tin)",
    context: "Used in tooth restoration: liquid mercury amalgamated with solid powdered alloys.",
    solutionType: "Solid Solution",
    soluteState: "Liquid",
    solventState: "Solid",
    explanation:
      "Liquid mercury (solute) dissolves into the solid silver/tin metal powder (solvent), yielding an intermetallic solid solution.",
  },
  {
    id: 5,
    substance: "Camphor Vapor in Nitrogen Gas",
    context: "Solid camphor subliming during incense or storage in nitrogen-filled containers.",
    solutionType: "Gaseous Solution",
    soluteState: "Solid",
    solventState: "Gas",
    explanation:
      "Solid camphor sublimes directly to disperse individual molecules as a solute into the continuous nitrogen gas solvent.",
  },
  {
    id: 6,
    substance: "Hydrogen Gas Occluded in Palladium",
    context: "Palladium metal sponges absorbing massive volumes of hydrogen gas for fuel cells.",
    solutionType: "Solid Solution",
    soluteState: "Gas",
    solventState: "Solid",
    explanation:
      "Hydrogen gas molecules dissociate into atomic hydrogen (solute) and occupy the interstitial voids in the solid palladium crystal lattice.",
  },
  {
    id: 7,
    substance: "Tincture of Iodine (Antiseptic)",
    context: "Solid purple iodine crystals dissolved in an ethanol-water solution.",
    solutionType: "Liquid Solution",
    soluteState: "Solid",
    solventState: "Liquid",
    explanation:
      "Solid iodine crystals (solute) dissolve into the liquid alcohol-water solvent to create an antiseptic liquid solution.",
  },
  {
    id: 8,
    substance: "Chloroform Vapor in Nitrogen Gas",
    context: "Volatile liquid chloroform evaporated into a stream of carrier nitrogen gas.",
    solutionType: "Gaseous Solution",
    soluteState: "Liquid",
    solventState: "Gas",
    explanation:
      "Liquid chloroform evaporates into molecular vapor (solute) dispersed in the continuous nitrogen gas (solvent).",
  },
];

export function ClassificationGame() {
  const [questions, setQuestions] = useState<QuestionItem[]>(() =>
    [...QUESTION_BANK].sort(() => 0.5 - Math.random()).slice(0, 5)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedSolutionType, setSelectedSolutionType] = useState<SolutionCategoryType | null>(
    null
  );
  const [selectedSoluteState, setSelectedSoluteState] = useState<StateType | null>(null);
  const [selectedSolventState, setSelectedSolventState] = useState<StateType | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQ = questions[currentIdx];

  const handleSubmit = () => {
    if (!selectedSolutionType || !selectedSoluteState || !selectedSolventState) return;
    setHasSubmitted(true);

    const isCorrect =
      selectedSolutionType === currentQ.solutionType &&
      selectedSoluteState === currentQ.soluteState &&
      selectedSolventState === currentQ.solventState;

    if (isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedSolutionType(null);
      setSelectedSoluteState(null);
      setSelectedSolventState(null);
      setHasSubmitted(false);
    } else {
      setIsGameOver(true);
    }
  };

  const handleRestart = () => {
    setQuestions([...QUESTION_BANK].sort(() => 0.5 - Math.random()).slice(0, 5));
    setCurrentIdx(0);
    setSelectedSolutionType(null);
    setSelectedSoluteState(null);
    setSelectedSolventState(null);
    setHasSubmitted(false);
    setScore(0);
    setIsGameOver(false);
  };

  const isCurrentCorrect =
    hasSubmitted &&
    selectedSolutionType === currentQ.solutionType &&
    selectedSoluteState === currentQ.soluteState &&
    selectedSolventState === currentQ.solventState;

  return (
    <div className="w-full bg-white rounded-3xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      {/* Header Banner */}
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
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>INTERACTIVE LEARNING GAME</span>
            </span>
            <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
              Round {currentIdx + 1} of {questions.length}
            </MetadataText>
          </div>
          <SubsectionTitle className="text-black">
            Widget 4: Solution Classification Challenge
          </SubsectionTitle>
          <CaptionText className="text-[#555555] mt-1 max-w-2xl">
            Identify the macroscopic <strong>Solution Type</strong> along with the physical states of both <strong>Solute</strong> and <strong>Solvent</strong> for each real-world substance.
          </CaptionText>
        </div>

        {/* Score & Streak */}
        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E5E5E5] shadow-xs shrink-0">
          <Trophy className="w-4 h-4 text-amber-500" />
          <div className="text-right">
            <div className="text-[11px] font-semibold text-[#555555] uppercase tracking-wider">
              Score
            </div>
            <div className="text-sm font-black text-black tabular-nums">
              {score} / {questions.length}
            </div>
          </div>
        </div>
      </div>

      {!isGameOver ? (
        <div className="p-6 sm:p-8 space-y-6">
          {/* Question Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-[#E5E5E5] space-y-2">
            <div className="flex items-center justify-between">
              <span className="type-metadata font-bold text-[#C0222E] uppercase tracking-wider">
                Target Substance
              </span>
              <span className="text-xs text-[#555555]">
                Progress: {Math.round(((currentIdx + 1) / questions.length) * 100)}%
              </span>
            </div>
            <h3 className="type-h3 font-black text-black">{currentQ.substance}</h3>
            <p className="type-body text-[#555555]">{currentQ.context}</p>
          </div>

          {/* Classification Options */}
          <div className="space-y-5">
            {/* 1. Solution Type */}
            <div>
              <label className="type-metadata font-bold text-black uppercase tracking-wider block mb-2">
                1. What is the overall Solution Type?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    "Gaseous Solution",
                    "Liquid Solution",
                    "Solid Solution",
                  ] as SolutionCategoryType[]
                ).map((type) => {
                  const isSelected = selectedSolutionType === type;
                  return (
                    <button
                      key={type}
                      onClick={() => !hasSubmitted && setSelectedSolutionType(type)}
                      disabled={hasSubmitted}
                      className={`p-3.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-[#C0222E] text-white border-[#C0222E] shadow-xs"
                          : "bg-white text-black border-[#E5E5E5] hover:bg-slate-50"
                      } ${hasSubmitted ? "cursor-not-allowed opacity-75" : ""}`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Solute State */}
            <div>
              <label className="type-metadata font-bold text-purple-900 uppercase tracking-wider block mb-2">
                2. Physical state of Solute (Dissolved component):
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Gas", "Liquid", "Solid"] as StateType[]).map((state) => {
                  const isSelected = selectedSoluteState === state;
                  return (
                    <button
                      key={state}
                      onClick={() => !hasSubmitted && setSelectedSoluteState(state)}
                      disabled={hasSubmitted}
                      className={`p-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-purple-600 text-white border-purple-600 shadow-xs"
                          : "bg-white text-purple-900 border-[#E5E5E5] hover:bg-purple-50"
                      } ${hasSubmitted ? "cursor-not-allowed opacity-75" : ""}`}
                    >
                      {state} Solute
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Solvent State */}
            <div>
              <label className="type-metadata font-bold text-sky-900 uppercase tracking-wider block mb-2">
                3. Physical state of Solvent (Continuous medium):
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Gas", "Liquid", "Solid"] as StateType[]).map((state) => {
                  const isSelected = selectedSolventState === state;
                  return (
                    <button
                      key={state}
                      onClick={() => !hasSubmitted && setSelectedSolventState(state)}
                      disabled={hasSubmitted}
                      className={`p-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                          : "bg-white text-sky-900 border-[#E5E5E5] hover:bg-sky-50"
                      } ${hasSubmitted ? "cursor-not-allowed opacity-75" : ""}`}
                    >
                      {state} Solvent
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2">
            {!hasSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={
                  !selectedSolutionType || !selectedSoluteState || !selectedSolventState
                }
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-xs cursor-pointer ${
                  selectedSolutionType && selectedSoluteState && selectedSolventState
                    ? "bg-[#C0222E] text-white hover:bg-[#a61a24] active:scale-95"
                    : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-xl font-bold text-sm bg-black text-white hover:bg-neutral-800 transition-all inline-flex items-center gap-2 cursor-pointer active:scale-95 shadow-xs"
              >
                <span>{currentIdx < questions.length - 1 ? "Next Example" : "Finish Game"}</span>
                <ArrowRight className="w-4 h-4 text-[#C0222E]" />
              </button>
            )}
          </div>

          {/* Feedback Card */}
          {hasSubmitted && (
            <div
              className={`p-5 rounded-2xl border space-y-3 ${
                isCurrentCorrect
                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                  : "bg-rose-50 border-rose-300 text-rose-950"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCurrentCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Correct Classification! (+1 Point)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>
                      Correct Answer: {currentQ.solutionType} (Solute: {currentQ.soluteState}, Solvent: {currentQ.solventState})
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}
        </div>
      ) : (
        /* Game Over Screen */
        <div className="p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
            <Star className="w-8 h-8 fill-amber-500" />
          </div>
          <div>
            <h3 className="type-h2 font-bold text-black mb-2">Challenge Finished!</h3>
            <p className="type-body text-[#555555] max-w-md mx-auto">
              You scored <strong className="text-black">{score} / {questions.length}</strong>!{" "}
              {score === 5
                ? "Outstanding! You have mastered the NCERT classification of solutions."
                : score >= 3
                ? "Well done! Review the solvent-solute phase rules to get a perfect score."
                : "Keep practicing! Remember: the solvent state always determines the final solution state."}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again with Fresh Questions</span>
          </button>
        </div>
      )}
    </div>
  );
}
