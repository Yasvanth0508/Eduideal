"use client";

import React, { useState, useMemo, useEffect, useTransition } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Target,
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
import { motion, AnimatePresence } from "motion/react";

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
  const [slideDirection, setSlideDirection] = useState<number>(1);

  React.useEffect(() => {
    if (
      allTopics.length > 0 &&
      (!activeTopicSlug || !allTopics.some((t) => t.slug === activeTopicSlug))
    ) {
      setActiveTopicSlug(allTopics[0].slug);
    }
  }, [allTopics, activeTopicSlug]);

  const handleSelectTopic = (newSlug: string) => {
    const currentIndex = allTopics.findIndex((t) => t.slug === activeTopicSlug);
    const nextIndex = allTopics.findIndex((t) => t.slug === newSlug);
    setSlideDirection(nextIndex >= currentIndex ? 1 : -1);
    setActiveTopicSlug(newSlug);
  };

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
  const [, setDbResults] = useState<Record<string, ClientQuestionResult>>({});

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

  // Handle number-only validation for numerical input
  const handleNumericalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || /^-?(\d+(\.\d*)?|\.\d*)([eE][+-]?\d*)?$/.test(raw)) {
      setNumericalInput(raw);
      setValidationError(null);
    } else {
      setValidationError("Please enter numerical values only.");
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

        // Update local evaluation with server response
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
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });
    setSelectedMCQOption(null);
    setNumericalInput("");
    setValidationError(null);
  };

  // Progress metrics
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(evaluations).length;
  const correctCount = Object.values(evaluations).filter((e) => e.isCorrect).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-white overflow-hidden">
      {/* Reusable Common Chapter Topics Sidebar */}
      <ChapterTopicsSidebar
        chapterName={chapterName}
        subjectName={subjectName}
        chapterOrder={chapterOrder}
        unitLabel={unitLabel}
        topics={allTopics}
        activeTopicSlug={activeTopic?.slug || ""}
        onSelectTopic={handleSelectTopic}
        accentColorClass="text-[#C0222E]"
      />

      {/* Main Practice Arena Canvas */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto bg-white p-6 sm:p-8 lg:p-10 flex flex-col">
        {activeTopic ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTopic.slug}
              initial={{ opacity: 0, x: slideDirection > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection > 0 ? -32 : 32 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="space-y-6 w-full max-w-4xl mx-auto"
            >
            {/* Topic Header & Progress Summary */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[#E5E5E5] pb-6">
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                  <span>{chapterName}</span>
                  <span className="text-neutral-300">/</span>
                  <span className="font-semibold text-black">
                    Topic {String(activeTopicIndex + 1).padStart(2, "0")}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight leading-tight">
                  {activeTopic.name}
                </h1>
                <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-2xl">
                  {activeTopic.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/mascots/08-practice-arena.png"
                  alt="Practice Arena Mascot"
                  className="hidden sm:block w-14 h-14 object-contain select-none"
                />
                {/* Progress Summary Badge */}
                {totalQuestions > 0 && (
                  <div className="shrink-0 flex items-center gap-3 bg-[#FAFAFA] border border-[#E5E5E5] px-4 py-2.5 rounded-2xl">
                    <div className="w-8 h-8 rounded-xl bg-neutral-100 text-black flex items-center justify-center font-bold">
                      <Target className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-black">
                        {answeredCount} of {totalQuestions} Answered
                      </div>
                      <div className="text-[11px] text-neutral-500 font-medium">
                        {correctCount} correct ({totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}%)
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Questions Viewport or Loading or Empty State */}
            {isLoading ? (
              /* Content Loading Skeleton Animation */
              <div className="space-y-6 animate-pulse my-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-9 w-12 rounded-xl bg-neutral-100 shrink-0"
                    />
                  ))}
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E5E5] space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                    <div className="h-4 w-28 bg-neutral-200 rounded-md" />
                    <div className="h-5 w-24 bg-neutral-100 rounded-full" />
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="h-5 bg-neutral-200 rounded-md w-full" />
                    <div className="h-5 bg-neutral-200 rounded-md w-4/5" />
                    <div className="h-5 bg-neutral-200 rounded-md w-2/3" />
                  </div>

                  <div className="space-y-3 pt-3">
                    {[1, 2, 3, 4].map((opt) => (
                      <div
                        key={opt}
                        className="p-4 rounded-xl border border-neutral-200/80 bg-neutral-50/50 flex items-center gap-3.5"
                      >
                        <div className="w-7 h-7 rounded-lg bg-neutral-200 shrink-0" />
                        <div className="h-4 bg-neutral-200/80 rounded-md w-3/5" />
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <div className="h-4 w-24 bg-neutral-100 rounded-md" />
                    <div className="h-10 w-32 rounded-xl bg-neutral-200" />
                  </div>
                </div>
              </div>
            ) : questions.length === 0 ? (
              /* Empty State */
              <div className="p-12 text-center rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] my-6">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 border border-neutral-200 text-neutral-600 flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 stroke-[1.8]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">
                  No Questions Available Yet
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto">
                  Practice questions and diagnostic quizzes for <span className="font-semibold text-black">{activeTopic.name}</span> will appear here once published.
                </p>
              </div>
            ) : currentQuestion ? (
              <div className="space-y-6">
                {/* Clean Question Stepper (1, 2, 3...) */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {questions.map((q, idx) => {
                    const qEval = evaluations[q.id];
                    const isActive = idx === activeQuestionIndex;

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveQuestionIndex(idx)}
                        className={`min-w-[2.5rem] h-9 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isActive
                            ? "bg-black text-white shadow-xs"
                            : qEval?.isSubmitted
                            ? qEval.isCorrect
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                              : "bg-rose-50 text-rose-700 border border-rose-300"
                            : "bg-white text-neutral-700 border border-neutral-200 hover:border-black"
                        }`}
                      >
                        <span>{idx + 1}</span>
                        {qEval?.isSubmitted && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              qEval.isCorrect ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Question Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E5E5] space-y-6">
                  {/* Meta Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                    <span className="text-xs font-semibold text-neutral-500">
                      Question {activeQuestionIndex + 1} of {totalQuestions}
                    </span>

                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200">
                      {currentQuestion.questionType === "MCQ"
                        ? "Multiple Choice"
                        : "Numerical"}
                    </span>
                  </div>

                  {/* Question Statement with KaTeX math rendering */}
                  <div className="text-base sm:text-lg font-medium text-black leading-relaxed">
                    <MathText text={currentQuestion.questionText} />
                  </div>

                  {/* Question Inputs */}
                  {currentQuestion.questionType === "MCQ" && currentQuestion.options ? (
                    /* MCQ Options */
                    <div className="space-y-3 pt-2">
                      {currentQuestion.options.map((option) => {
                        const isSelected = selectedMCQOption === option.label;
                        const isSubmitted = currentEvaluation?.isSubmitted;
                        const isCorrectOption =
                          currentEvaluation?.correctAnswer === option.label;

                        let optionStyle =
                          "border-neutral-200 bg-white hover:border-neutral-400 text-black";

                        if (isSubmitted) {
                          if (isCorrectOption) {
                            optionStyle =
                              "border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold ring-1 ring-emerald-500";
                          } else if (isSelected && !currentEvaluation?.isCorrect) {
                            optionStyle =
                              "border-rose-300 bg-rose-50 text-rose-900";
                          } else {
                            optionStyle =
                              "border-neutral-200 bg-neutral-50/60 text-neutral-400 opacity-60";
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
                            className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${optionStyle}`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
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

                            {/* Indicator */}
                            {isSubmitted && isCorrectOption && (
                              <div className="shrink-0 flex items-center gap-1 text-emerald-700 font-semibold text-xs bg-emerald-100/90 px-2.5 py-1 rounded-full">
                                <Check className="w-3.5 h-3.5" />
                                <span>Correct answer</span>
                              </div>
                            )}

                            {isSubmitted && isSelected && !currentEvaluation?.isCorrect && (
                              <div className="shrink-0 flex items-center gap-1 text-rose-600 font-semibold text-xs bg-rose-100 px-2.5 py-1 rounded-full">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Your choice</span>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    /* Numerical Question Input */
                    <div className="space-y-4 pt-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="numerical-answer-input"
                          className="block text-xs font-semibold text-neutral-700"
                        >
                          Enter your numerical answer:
                        </label>

                        <input
                          id="numerical-answer-input"
                          type="text"
                          inputMode="decimal"
                          disabled={currentEvaluation?.isSubmitted || isSubmitting}
                          value={numericalInput}
                          onChange={handleNumericalChange}
                          placeholder="e.g. 0.024"
                          className={`w-full max-w-sm px-4 py-2.5 text-base bg-white border rounded-xl font-mono text-black placeholder:text-neutral-400 focus:outline-none transition-all ${
                            currentEvaluation?.isSubmitted
                              ? currentEvaluation.isCorrect
                                ? "border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500 text-emerald-950 font-bold"
                                : "border-rose-300 bg-rose-50 text-rose-950"
                              : "border-neutral-300 focus:border-black focus:ring-1 focus:ring-black"
                          }`}
                        />
                      </div>

                      {/* Result Feedback Banner */}
                      {currentEvaluation?.isSubmitted && (
                        <div
                          className={`p-4 rounded-xl border flex items-start gap-3 transition-all max-w-md ${
                            currentEvaluation.isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                              : "bg-neutral-50 border-neutral-200 text-neutral-900"
                          }`}
                        >
                          {currentEvaluation.isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                          )}

                          <div className="flex-1 min-w-0 text-sm">
                            <div className="font-bold">
                              {currentEvaluation.isCorrect ? "Correct answer!" : "Incorrect"}
                            </div>
                            <div className="mt-1 text-xs text-neutral-600">
                              Correct value:{" "}
                              <span className="font-mono font-bold text-black">
                                {currentEvaluation.correctAnswer || currentEvaluation.selectedAnswer}
                              </span>
                            </div>
                            {!currentEvaluation.isCorrect && (
                              <div className="mt-0.5 text-xs text-neutral-500">
                                Your input:{" "}
                                <span className="font-mono line-through">
                                  {currentEvaluation.selectedAnswer}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Validation Error */}
                  {validationError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  {/* Action Bar */}
                  <div className="pt-4 flex items-center justify-between gap-3 border-t border-neutral-100 flex-wrap">
                    {!currentEvaluation?.isSubmitted ? (
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleSubmitAnswer}
                        className="px-6 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                        ) : null}
                        <span>{isSubmitting ? "Submitting..." : "Submit Answer"}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                            currentEvaluation.isCorrect
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {currentEvaluation.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Correct</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>Incorrect</span>
                            </>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={handleResetAnswer}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Try Again</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Pagination / Navigation */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    disabled={activeQuestionIndex === 0}
                    onClick={() => setActiveQuestionIndex((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-700 hover:text-black hover:border-black transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs text-neutral-500 font-medium">
                    {activeQuestionIndex + 1} of {totalQuestions}
                  </span>

                  <button
                    type="button"
                    disabled={activeQuestionIndex >= totalQuestions - 1}
                    onClick={() =>
                      setActiveQuestionIndex((prev) =>
                        Math.min(totalQuestions - 1, prev + 1)
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : null}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 sm:p-12 my-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/mascots/08-practice-arena.png"
              alt="Practice Arena Mascot"
              className="w-28 h-28 object-contain select-none mb-3"
            />
            <h3 className="text-lg font-bold text-black mb-1">
              Select a Topic
            </h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              Choose a topic from the sidebar to start practicing questions.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default PracticeArenaView;
