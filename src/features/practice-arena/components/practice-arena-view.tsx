"use client";

import React, { useState, useMemo, useEffect, useTransition } from "react";
import {
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  X,
  Target,
  Sparkles,
  Calculator,
  Check,
  AlertCircle,
  BookOpen,
  Loader2,
} from "lucide-react";
import { TopicListItem } from "@/features/subjects/types";
import { MathText } from "@/components/ui/math-formula";
import { fetchTopicQuestionsAction, submitQuestionAnswerAction } from "../actions";
import { ClientQuestion, ClientQuestionResult } from "../types";
import { ChapterTopicsSidebar } from "@/components/common/chapter-topics-sidebar";

export interface PracticeArenaViewProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  chapterDescription?: string | null;
  topics?: TopicListItem[];
}

interface LocalEvaluationState {
  isSubmitted: boolean;
  selectedAnswer: string;
  isCorrect: boolean;
  correctAnswer?: string;
}

export function PracticeArenaView({
  subjectSlug,
  chapterSlug,
  chapterName,
  subjectName,
  chapterOrder,
  chapterDescription,
  topics = [],
}: PracticeArenaViewProps) {
  // Derive unit label (e.g., "Chemistry Unit-03")
  const cleanSubject =
    subjectName.replace(/^class\s*\d+\s*/i, "").trim() || "Chemistry";
  const unitNumber = String(chapterOrder || 3).padStart(2, "0");
  const unitLabel = `${cleanSubject} Unit-${unitNumber}`;

  // Normalized topic list
  const allTopics = useMemo(() => {
    if (!topics || topics.length === 0) return [];
    return topics.map((t) => ({
      slug: t.slug,
      name: t.name,
      description:
        t.description ||
        `Practice problems and diagnostic test items for ${t.name}.`,
      id: t.id,
    }));
  }, [topics]);

  // Active topic
  const [activeTopicSlug, setActiveTopicSlug] = useState<string>(() => {
    return allTopics[0]?.slug || "";
  });

  // Current active topic object
  const activeTopic = useMemo(() => {
    return (
      allTopics.find((t) => t.slug === activeTopicSlug) ||
      allTopics[0]
    );
  }, [allTopics, activeTopicSlug]);

  const activeTopicIndex = useMemo(() => {
    return allTopics.findIndex((t) => t.slug === activeTopic?.slug);
  }, [allTopics, activeTopic]);

  // Database-backed Questions and Results state
  const [isLoading, setIsLoading] = useState(true);
  const [questions, setQuestions] = useState<ClientQuestion[]>([]);
  const [dbResults, setDbResults] = useState<Record<string, ClientQuestionResult>>({});

  // Active question index within current topic
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  // Local evaluation state cache: questionId -> LocalEvaluationState
  const [evaluations, setEvaluations] = useState<Record<string, LocalEvaluationState>>({});

  // User input states for current question
  const [selectedMCQOption, setSelectedMCQOption] = useState<string | null>(null);
  const [numericalInput, setNumericalInput] = useState<string>("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, startSubmittingTransition] = useTransition();

  // Load questions and existing results from DB whenever active topic changes
  useEffect(() => {
    let isCancelled = false;
    setIsLoading(true);
    setActiveQuestionIndex(0);
    setSelectedMCQOption(null);
    setNumericalInput("");
    setValidationError(null);

    async function loadData() {
      try {
        const res = await fetchTopicQuestionsAction(
          subjectSlug,
          chapterSlug,
          activeTopic?.slug
        );

        if (!isCancelled) {
          setQuestions(res.questions || []);
          setDbResults(res.results || {});

          // Seed evaluations with past attempts from DB question_results
          const seeded: Record<string, LocalEvaluationState> = {};
          if (res.results) {
            for (const [qId, result] of Object.entries(res.results)) {
              seeded[qId] = {
                isSubmitted: true,
                selectedAnswer: result.selectedAnswer,
                isCorrect: result.isCorrect,
              };
            }
          }
          setEvaluations(seeded);
          setIsLoading(false);
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to load questions from database:", err);
          setQuestions([]);
          setIsLoading(false);
        }
      }
    }

    if (activeTopic?.slug) {
      loadData();
    } else {
      setIsLoading(false);
    }

    return () => {
      isCancelled = true;
    };
  }, [subjectSlug, chapterSlug, activeTopic?.slug]);

  const currentQuestion: ClientQuestion | undefined = questions[activeQuestionIndex];
  const currentEvaluation: LocalEvaluationState | undefined = currentQuestion
    ? evaluations[currentQuestion.id]
    : undefined;

  // Sync inputs when moving between questions
  useEffect(() => {
    if (currentEvaluation?.isSubmitted) {
      if (currentQuestion?.questionType === "MCQ") {
        setSelectedMCQOption(currentEvaluation.selectedAnswer);
      } else {
        setNumericalInput(currentEvaluation.selectedAnswer);
      }
    } else {
      setSelectedMCQOption(null);
      setNumericalInput("");
    }
    setValidationError(null);
  }, [activeQuestionIndex, currentQuestion?.id, currentEvaluation]);

  // Handle number-only validation for numerical dialogue box
  const handleNumericalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow empty, negative sign, decimal point, numbers, and scientific e/E
    if (raw === "" || /^-?(\d+(\.\d*)?|\.\d*)([eE][+-]?\d*)?$/.test(raw)) {
      setNumericalInput(raw);
      setValidationError(null);
    } else {
      setValidationError("Please enter numerical values only (digits, decimal, or negative).");
    }
  };

  // Submit Answer to Server Action -> Saves into question_results in DB
  const handleSubmitAnswer = () => {
    if (!currentQuestion) return;

    let answerToSubmit = "";

    if (currentQuestion.questionType === "MCQ") {
      if (!selectedMCQOption) {
        setValidationError("Please select an option before submitting.");
        return;
      }
      answerToSubmit = selectedMCQOption;
    } else {
      if (!numericalInput || numericalInput.trim() === "") {
        setValidationError("Please enter a numerical answer.");
        return;
      }
      const parsed = parseFloat(numericalInput.trim());
      if (isNaN(parsed)) {
        setValidationError("Please enter a valid numerical value.");
        return;
      }
      answerToSubmit = numericalInput.trim();
    }

    startSubmittingTransition(async () => {
      try {
        const response = await submitQuestionAnswerAction({
          questionId: currentQuestion.id,
          selectedAnswer: answerToSubmit,
        });

        if (!response.success) {
          setValidationError(response.error || "Failed to submit answer.");
          return;
        }

        // Update local evaluation with server response (and stored in DB)
        setEvaluations((prev) => ({
          ...prev,
          [currentQuestion.id]: {
            isSubmitted: true,
            selectedAnswer: answerToSubmit,
            isCorrect: response.isCorrect,
            correctAnswer: response.correctAnswer,
          },
        }));

        setValidationError(null);
      } catch (err) {
        console.error("Error submitting question:", err);
        setValidationError("An error occurred while saving your result.");
      }
    });
  };

  // Reset / Try again locally
  const handleResetAnswer = () => {
    if (!currentQuestion) return;
    setEvaluations((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    setSelectedMCQOption(null);
    setNumericalInput("");
    setValidationError(null);
  };

  // Progress metrics from real database questions & results
  const totalQuestions = questions.length;
  const answeredCount = questions.filter((q) => evaluations[q.id]?.isSubmitted).length;
  const correctCount = questions.filter((q) => evaluations[q.id]?.isCorrect).length;

  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* Dynamic Single-Source Chapter Topics Sidebar */}
      <ChapterTopicsSidebar
        chapterName={chapterName}
        subjectName={subjectName}
        chapterOrder={chapterOrder}
        unitLabel={unitLabel}
        topics={allTopics}
        activeTopicSlug={activeTopic?.slug || ""}
        onSelectTopic={(slug) => setActiveTopicSlug(slug)}
        accentColorClass="text-[#C0222E]"
      />

      {/* Main Practice Arena Canvas: Independent Scroll */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto bg-white p-6 sm:p-8 lg:p-10 flex flex-col">
        {activeTopic ? (
          <div className="space-y-6 w-full max-w-4xl mx-auto">
            {/* Topic Header & Progress Summary */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[#E5E5E5] pb-6">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#C0222E] text-[11px] font-bold tracking-wide">
                    Topic {String(activeTopicIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-neutral-500 font-medium capitalize">
                    {chapterName}
                  </span>
                  <span className="text-xs text-neutral-400">•</span>
                  <span className="text-xs text-neutral-500 font-medium">
                    Practice Arena
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight leading-tight">
                  {activeTopic.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {activeTopic.description}
                </p>
              </div>

              {/* Real-time DB Progress Badge */}
              {totalQuestions > 0 && (
                <div className="shrink-0 flex items-center gap-3 bg-[#F9F9FB] border border-[#E5E5E5] px-4 py-2.5 rounded-2xl">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#C0222E] flex items-center justify-center font-bold">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-black">
                      {answeredCount} / {totalQuestions} Solved
                    </div>
                    <div className="text-[11px] text-emerald-600 font-semibold">
                      {correctCount} Correct ({totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}%)
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Questions Viewport or Loading or Empty State */}
            {isLoading ? (
              <div className="p-16 text-center rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] my-6 flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#C0222E] animate-spin mb-3" />
                <p className="text-xs font-semibold text-neutral-600">
                  Fetching questions from database...
                </p>
              </div>
            ) : questions.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] my-6">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-[#C0222E] flex items-center justify-center mx-auto mb-4">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-black mb-1">
                  No Questions in Database for this Topic
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-4">
                  Questions for <span className="font-semibold text-black">{activeTopic.name}</span> will appear here as soon as they are added to the database.
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#C0222E]" />
                  <span>Real Database Mode Active &bull; Zero Mock Fallbacks</span>
                </div>
              </div>
            ) : currentQuestion ? (
              <div className="space-y-6">
                {/* Question Step Chips (Q1, Q2...) */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {questions.map((q, idx) => {
                    const qEval = evaluations[q.id];
                    const isActive = idx === activeQuestionIndex;

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveQuestionIndex(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? "bg-black text-white ring-2 ring-black/20 shadow-xs"
                            : qEval?.isSubmitted
                            ? qEval.isCorrect
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                              : "bg-rose-50 text-rose-700 border border-rose-300"
                            : "bg-[#F5F5F7] text-neutral-700 hover:bg-neutral-200 border border-transparent"
                        }`}
                      >
                        <span>Q{idx + 1}</span>
                        {qEval?.isSubmitted && (
                          qEval.isCorrect ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <X className="w-3 h-3 text-rose-600" />
                          )
                        )}
                        <span className="text-[10px] uppercase font-normal opacity-70">
                          {q.questionType}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Question Card */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs space-y-6">
                  {/* Question Meta Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                        Question {activeQuestionIndex + 1} of {totalQuestions}
                      </span>
                      <span className="text-neutral-300">•</span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                          currentQuestion.questionType === "MCQ"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {currentQuestion.questionType === "MCQ"
                          ? "Multiple Choice (MCQ)"
                          : "Numerical Problem"}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-neutral-400">
                      ID: {currentQuestion.id.slice(0, 8)}
                    </span>
                  </div>

                  {/* Question Statement with KaTeX math rendering */}
                  <div className="text-base sm:text-lg font-medium text-black leading-relaxed">
                    <MathText text={currentQuestion.questionText} />
                  </div>

                  {/* Question Inputs */}
                  {currentQuestion.questionType === "MCQ" && currentQuestion.options ? (
                    /* MCQ Options Presentation */
                    <div className="space-y-3 pt-2">
                      <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                        Select your answer:
                      </div>

                      {currentQuestion.options.map((option) => {
                        const isSelected = selectedMCQOption === option.label;
                        const isSubmitted = currentEvaluation?.isSubmitted;
                        const isCorrectOption =
                          currentEvaluation?.correctAnswer === option.label;

                        // Visual Styling: Result Shown in Green after submission!
                        let optionStyle =
                          "border-neutral-200 bg-white hover:border-black/50 text-black";

                        if (isSubmitted) {
                          if (isCorrectOption) {
                            // Target correct option is ALWAYS highlighted in green!
                            optionStyle =
                              "border-emerald-500 bg-emerald-50/90 text-emerald-950 font-bold shadow-2xs ring-1 ring-emerald-500";
                          } else if (isSelected && !currentEvaluation?.isCorrect) {
                            // Student selected incorrect option
                            optionStyle =
                              "border-rose-400 bg-rose-50 text-rose-900 line-through opacity-80";
                          } else {
                            optionStyle =
                              "border-neutral-200 bg-neutral-50 text-neutral-400 opacity-60";
                          }
                        } else if (isSelected) {
                          optionStyle =
                            "border-black bg-neutral-50 text-black font-semibold ring-1 ring-black";
                        }

                        return (
                          <button
                            key={option.label}
                            type="button"
                            disabled={isSubmitted || isSubmitting}
                            onClick={() => {
                              setSelectedMCQOption(option.label);
                              setValidationError(null);
                            }}
                            className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${optionStyle}`}
                          >
                            <span
                              className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                                isSubmitted && isCorrectOption
                                  ? "bg-emerald-600 text-white"
                                  : isSubmitted && isSelected && !currentEvaluation?.isCorrect
                                  ? "bg-rose-500 text-white"
                                  : isSelected
                                  ? "bg-black text-white"
                                  : "bg-neutral-100 text-neutral-700"
                              }`}
                            >
                              {option.label}
                            </span>

                            <div className="flex-1 min-w-0 pt-0.5 text-sm sm:text-base leading-snug">
                              <MathText text={option.text} />
                            </div>

                            {/* Green result indicator for correct answer */}
                            {isSubmitted && isCorrectOption && (
                              <div className="shrink-0 flex items-center gap-1 text-emerald-700 font-bold text-xs bg-emerald-100/90 px-2.5 py-1 rounded-full">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Correct Answer</span>
                              </div>
                            )}

                            {isSubmitted && isSelected && !currentEvaluation?.isCorrect && (
                              <div className="shrink-0 flex items-center gap-1 text-rose-600 font-bold text-xs bg-rose-100 px-2.5 py-1 rounded-full">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Your Choice</span>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    /* Numerical Question Input Dialogue Box */
                    <div className="space-y-4 pt-2">
                      <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                        Enter Numerical Value:
                      </div>

                      <div className="p-5 rounded-2xl bg-[#F9F9FB] border border-[#E5E5E5] space-y-3">
                        <label
                          htmlFor="numerical-answer-input"
                          className="block text-xs font-semibold text-neutral-700"
                        >
                          Answer Dialogue Box (Numbers Only):
                        </label>

                        <div className="relative flex items-center">
                          <input
                            id="numerical-answer-input"
                            type="text"
                            inputMode="decimal"
                            disabled={currentEvaluation?.isSubmitted || isSubmitting}
                            value={numericalInput}
                            onChange={handleNumericalChange}
                            placeholder="Enter numerical value (e.g. 0.024 or 20)"
                            className={`w-full px-4 py-3 text-base bg-white border rounded-xl font-mono text-black placeholder:text-neutral-400 focus:outline-none transition-all ${
                              currentEvaluation?.isSubmitted
                                ? currentEvaluation.isCorrect
                                  ? "border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500 text-emerald-950 font-bold"
                                  : "border-rose-400 bg-rose-50 text-rose-950"
                                : "border-neutral-300 focus:border-black focus:ring-1 focus:ring-black"
                            }`}
                          />
                        </div>

                        <p className="text-[11px] text-neutral-500">
                          Supports decimals and negative values. Letters and symbols are automatically blocked.
                        </p>
                      </div>

                      {/* Green Result for Numerical Questions */}
                      {currentEvaluation?.isSubmitted && (
                        <div
                          className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                            currentEvaluation.isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                              : "bg-emerald-50/70 border-emerald-300 text-emerald-950"
                          }`}
                        >
                          <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                              {currentEvaluation.isCorrect
                                ? "Correct! Numerical Match"
                                : "Target Correct Answer"}
                            </div>
                            <div className="text-lg font-mono font-extrabold text-emerald-950 mt-0.5">
                              {currentEvaluation.correctAnswer || currentEvaluation.selectedAnswer}
                            </div>
                            {!currentEvaluation.isCorrect && (
                              <p className="text-xs text-emerald-800 mt-1">
                                Your submitted value:{" "}
                                <span className="font-mono font-bold text-rose-700 line-through">
                                  {currentEvaluation.selectedAnswer}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Validation Error Message */}
                  {validationError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  {/* Submit Button & Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-neutral-100 flex-wrap">
                    {!currentEvaluation?.isSubmitted ? (
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleSubmitAnswer}
                        className="px-6 py-3 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                        <span>{isSubmitting ? "Recording..." : "Submit Answer"}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border ${
                            currentEvaluation.isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                              : "bg-rose-50 border-rose-300 text-rose-700"
                          }`}
                        >
                          {currentEvaluation.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Stored in DB: Correct (+1)</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-600" />
                              <span>Stored in DB: Incorrect</span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleResetAnswer}
                          className="px-3.5 py-2 rounded-xl text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Re-attempt question"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Try Again</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Navigation Bar: Previous and Next Question Buttons */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    disabled={activeQuestionIndex === 0}
                    onClick={() => setActiveQuestionIndex((prev) => Math.max(0, prev - 1))}
                    className="px-5 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs font-semibold text-black hover:bg-neutral-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-neutral-500" />
                    <span>Previous Question</span>
                  </button>

                  <div className="text-xs font-medium text-neutral-500">
                    Question {activeQuestionIndex + 1} of {totalQuestions}
                  </div>

                  <button
                    type="button"
                    disabled={activeQuestionIndex >= totalQuestions - 1}
                    onClick={() =>
                      setActiveQuestionIndex((prev) =>
                        Math.min(totalQuestions - 1, prev + 1)
                      )
                    }
                    className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-xs cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 sm:p-12 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200/80 flex items-center justify-center text-[#C0222E] mb-5 shadow-xs">
              <BookOpen className="w-8 h-8 stroke-[2.2]" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
              No Topics Selected
            </h3>
            <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto leading-relaxed mb-6">
              Select a chapter topic from the sidebar to launch its diagnostic practice arena.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
