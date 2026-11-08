"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  Award,
  Sparkles,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

interface MCQQuestion {
  id: number;
  question: string;
  topicRef: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ASSESSMENT_QUESTIONS: MCQQuestion[] = [
  {
    id: 1,
    question:
      "According to NCERT, which of the following statements correctly characterizes a homogeneous mixture?",
    topicRef: "Definition of Solutions",
    options: [
      "Components separate into distinct visible layers over time",
      "Its chemical composition and physical properties are uniform throughout the mixture",
      "It must always be formed by two liquid components only",
      "The solute can always be separated completely by simple filter paper filtration",
    ],
    correctIndex: 1,
    explanation:
      "A solution is defined as a homogeneous mixture of two or more components. 'Homogeneous' specifically means that its composition and properties are uniform throughout the entire volume.",
  },
  {
    id: 2,
    question:
      "In a chemical solution, what is the fundamental role and definition of the solvent?",
    topicRef: "Solute vs. Solvent",
    options: [
      "It is always pure liquid water regardless of what is dissolved",
      "It is the component present in the smallest molar quantity",
      "It is generally present in the largest quantity and determines the physical state of the solution",
      "It is the substance that changes its phase during the dissolving process",
    ],
    correctIndex: 2,
    explanation:
      "Generally, the component present in the largest quantity is known as the solvent. Crucially, the solvent determines the physical state (gas, liquid, or solid) in which the resulting solution exists.",
  },
  {
    id: 3,
    question:
      "CBSE Class 12 physical chemistry syllabus focuses on binary solutions. A binary solution is one that consists of:",
    topicRef: "Binary Solutions",
    options: [
      "Two solutes and one solvent",
      "Exactly two components: one solute and one solvent",
      "Only two diatomic gas molecules",
      "A mixture that exists in two physical states simultaneously",
    ],
    correctIndex: 1,
    explanation:
      "Binary solutions consist strictly of two components: one component acting as the solute and the other acting as the solvent. (Solutions with three components are called ternary, and four are quaternary).",
  },
  {
    id: 4,
    question:
      "Which of the following is an example of a gaseous solution where a solid acts as the solute?",
    topicRef: "Classification of Gaseous Solutions",
    options: [
      "Oxygen dissolved in water",
      "Chloroform mixed with nitrogen gas",
      "Camphor in nitrogen gas",
      "Solution of hydrogen in palladium",
    ],
    correctIndex: 2,
    explanation:
      "Camphor in nitrogen gas is a solid-in-gas solution. Camphor is a solid that sublimes directly into gaseous nitrogen (solvent). (Chloroform in N₂ is liquid-in-gas; Oxygen in water is gas-in-liquid; H₂ in Pd is gas-in-solid).",
  },
  {
    id: 5,
    question:
      "Which of the following represents a solid solution where a gas acts as the solute?",
    topicRef: "Solid Solutions",
    options: [
      "Copper dissolved in gold (22-carat gold)",
      "Solution of hydrogen in palladium",
      "Amalgam of mercury with sodium",
      "Glucose dissolved in water",
    ],
    correctIndex: 1,
    explanation:
      "A solution of hydrogen in palladium is an interstitial solid solution where hydrogen gas molecules/atoms (solute) are absorbed into the crystal lattice of solid palladium metal (solvent).",
  },
];

export function QuickAssessment() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const q = ASSESSMENT_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setHasSubmitted(true);
    if (selectedOption === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setHasSubmitted(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setHasSubmitted(false);
    setScore(0);
    setIsCompleted(false);
  };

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
              <Award className="w-3.5 h-3.5" />
              <span>CBSE BOARD PREPARATION</span>
            </span>
            <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
              Question {currentIdx + 1} of {ASSESSMENT_QUESTIONS.length}
            </MetadataText>
          </div>
          <SubsectionTitle className="text-black">
            Widget 5: Topic Mastery Assessment
          </SubsectionTitle>
          <CaptionText className="text-[#555555] mt-1 max-w-2xl">
            Evaluate your exam readiness with five curated CBSE Class 12 multiple-choice questions aligned with NCERT textbook definitions.
          </CaptionText>
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E5E5E5] shadow-xs shrink-0">
          <div className="text-right">
            <div className="text-[11px] font-semibold text-[#555555] uppercase tracking-wider">
              Current Score
            </div>
            <div className="text-sm font-black text-black tabular-nums">
              {score} / {ASSESSMENT_QUESTIONS.length}
            </div>
          </div>
        </div>
      </div>

      {!isCompleted ? (
        <div className="p-6 sm:p-8 space-y-6">
          {/* Question Box */}
          <div className="space-y-2">
            <span className="type-metadata font-bold text-[#C0222E] uppercase tracking-wider">
              Topic: {q.topicRef}
            </span>
            <h3 className="type-h3 font-bold text-black">{q.question}</h3>
          </div>

          {/* 4 Options */}
          <div className="space-y-3">
            {q.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === q.correctIndex;

              let btnStyle = "border-[#E5E5E5] bg-white text-black hover:bg-slate-50";

              if (hasSubmitted) {
                if (isCorrect) {
                  btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                } else if (isSelected) {
                  btnStyle = "border-rose-500 bg-rose-50 text-rose-950 font-semibold";
                } else {
                  btnStyle = "border-[#E5E5E5] bg-white text-slate-400 opacity-60";
                }
              } else if (isSelected) {
                btnStyle = "border-[#C0222E] bg-red-50/50 text-black ring-1 ring-[#C0222E] shadow-2xs";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasSubmitted}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${btnStyle} ${
                    hasSubmitted ? "cursor-default" : ""
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border ${
                      hasSubmitted
                        ? isCorrect
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : isSelected
                          ? "bg-rose-600 border-rose-600 text-white"
                          : "border-slate-300 text-slate-400"
                        : isSelected
                        ? "bg-[#C0222E] border-[#C0222E] text-white"
                        : "border-slate-300 text-[#555555]"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Submit / Next Actions */}
          <div className="pt-2">
            {!hasSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-xs cursor-pointer ${
                  selectedOption !== null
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
                <span>
                  {currentIdx < ASSESSMENT_QUESTIONS.length - 1
                    ? "Next Question"
                    : "View Assessment Report"}
                </span>
                <ArrowRight className="w-4 h-4 text-[#C0222E]" />
              </button>
            )}
          </div>

          {/* Detailed Explanation */}
          {hasSubmitted && (
            <div
              className={`p-5 rounded-2xl border space-y-2 ${
                selectedOption === q.correctIndex
                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                  : "bg-rose-50 border-rose-300 text-rose-950"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {selectedOption === q.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Correct Answer!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>Incorrect — Review the NCERT Rule:</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">{q.explanation}</p>
            </div>
          )}
        </div>
      ) : (
        /* Results Report */
        <div className="p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h3 className="type-h2 font-bold text-black mb-2">Quiz Completed!</h3>
            <p className="type-body text-[#555555] max-w-md mx-auto">
              You scored <strong className="text-black">{score} / {ASSESSMENT_QUESTIONS.length}</strong> ({Math.round((score / ASSESSMENT_QUESTIONS.length) * 100)}%).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] max-w-md mx-auto text-xs text-left space-y-2">
            <div className="font-bold text-black text-sm">Learning Summary:</div>
            <div className="flex items-center gap-2 text-[#555555]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Homogeneous definition: Uniform composition & properties throughout</span>
            </div>
            <div className="flex items-center gap-2 text-[#555555]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Solvent role: Determines macroscopic physical phase</span>
            </div>
            <div className="flex items-center gap-2 text-[#555555]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>9 Binary Types: Solid in Solid, Gas in Solid, etc. mastered</span>
            </div>
          </div>

          <button
            onClick={handleRetry}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Assessment</span>
          </button>
        </div>
      )}
    </div>
  );
}
