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
    context: "Air contains approximately 78% Nitrogen, 21% Oxygen, and small amounts of other gases.",
    solutionType: "Gaseous Solution",
    soluteState: "Gas",
    solventState: "Gas",
    explanation:
      "Nitrogen is present in the largest amount, so it acts as the solvent. Oxygen and the other gases are present in smaller amounts. Since the solvent is a gas, the final solution is also gaseous.",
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
    <div className="w-full bg-white rounded-2xl border border-[#E5E5E5] shadow-xs overflow-hidden">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 border-b border-[#E5E5E5] bg-[#FAFAFA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <MetadataText className="font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-[#555555] border border-[#E5E5E5] text-[11px]">
              Round {currentIdx + 1} of {questions.length}
            </MetadataText>
          </div>
          <SubsectionTitle className="text-black">
            Solution Classification Practice
          </SubsectionTitle>
          <CaptionText className="text-[#555555] mt-1 max-w-2xl">
            Identify the type of solution formed by different real-world mixtures. For each question, select: 1. The physical state of the final solution, 2. The physical state of the solute, 3. The physical state of the solvent.
          </CaptionText>
        </div>

        {/* Score & Streak */}
        <div className="flex items-center gap-3 bg-white px-3.5 py-2 rounded-xl border border-[#E5E5E5] shadow-2xs shrink-0">
          <Trophy className="w-4 h-4 text-amber-500" />
          <div className="text-right">
            <div className="text-[10px] font-semibold text-[#555555] uppercase tracking-wider">
              Score
            </div>
            <div className="text-xs font-black text-black tabular-nums">
              {score} / {questions.length}
            </div>
          </div>
        </div>
      </div>

      {!isGameOver ? (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Question Card */}
          <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-[#E5E5E5] space-y-2">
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
          <div className="space-y-4">
            {/* 1. Solution Type */}
            <div>
              <div className="text-xs font-semibold text-[#555555] uppercase tracking-wider mb-1.5">
                Overall Solution Type
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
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
                      className={`p-2.5 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-black text-white border-black shadow-2xs"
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
              <div className="text-xs font-semibold text-[#555555] uppercase tracking-wider mb-1.5">
                Solute State (Dissolved component)
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(["Gas", "Liquid", "Solid"] as StateType[]).map((state) => {
                  const isSelected = selectedSoluteState === state;
                  return (
                    <button
                      key={state}
                      onClick={() => !hasSubmitted && setSelectedSoluteState(state)}
                      disabled={hasSubmitted}
                      className={`p-2.5 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-black text-white border-black shadow-2xs"
                          : "bg-white text-black border-[#E5E5E5] hover:bg-slate-50"
                      } ${hasSubmitted ? "cursor-not-allowed opacity-75" : ""}`}
                    >
                      {state}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Solvent State */}
            <div>
              <div className="text-xs font-semibold text-[#555555] uppercase tracking-wider mb-1.5">
                Solvent State (Bulk medium)
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(["Gas", "Liquid", "Solid"] as StateType[]).map((state) => {
                  const isSelected = selectedSolventState === state;
                  return (
                    <button
                      key={state}
                      onClick={() => !hasSubmitted && setSelectedSolventState(state)}
                      disabled={hasSubmitted}
                      className={`p-2.5 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-black text-white border-black shadow-2xs"
                          : "bg-white text-black border-[#E5E5E5] hover:bg-slate-50"
                      } ${hasSubmitted ? "cursor-not-allowed opacity-75" : ""}`}
                    >
                      {state}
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
        <div className="p-6 sm:p-8 text-center space-y-5">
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
