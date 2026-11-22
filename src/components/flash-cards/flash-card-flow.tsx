"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Shuffle,
  Eye,
  Check,
  Zap,
} from "lucide-react";
import { MathText } from "@/components/ui/math-formula";

export interface FlashCardItem {
  id: string;
  front: string;
  back: string;
  tag?: string; // e.g., "Core Definition", "Formula", "NCERT Key Point"
  hint?: string;
}

export interface FlashCardFlowProps {
  cards: FlashCardItem[];
  title?: string;
  topicName?: string;
}

export function FlashCardFlow({
  cards = [],
  title,
  topicName,
}: FlashCardFlowProps) {
  const [deck, setDeck] = useState<FlashCardItem[]>(cards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Sync deck if cards prop changes
  useEffect(() => {
    setDeck(cards);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [cards]);

  const currentCard = deck[currentIndex];

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < deck.length - 1) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, deck.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRestart = () => {
    setDeck(cards);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Keyboard controls: Space/Enter to flip, Left/Right arrows to navigate
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        handleFlip();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleFlip, handleNext, handlePrev]);

  if (!deck || deck.length === 0) {
    return (
      <div className="p-12 text-center rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] my-6">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mx-auto mb-4">
          <Zap className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-black mb-1">
          No Flashcards Created Yet
        </h3>
        <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-4">
          Add flashcard items to this topic to start your active recall revision.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 select-none">
      {/* Top Header & Deck Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold tracking-wide flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-orange-600" />
            <span>Active Recall</span>
          </span>
          {topicName && (
            <span className="text-xs font-semibold text-neutral-500">
              {topicName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-50 transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            title="Shuffle flashcard deck"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Shuffle</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-50 transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            title="Reset deck to start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Progress Counter & Dots */}
      <div className="flex items-center justify-between gap-4 text-xs font-semibold text-neutral-500">
        <div className="flex items-center gap-2">
          <span>Card</span>
          <span className="text-black font-bold">
            {currentIndex + 1} of {deck.length}
          </span>
        </div>

        {/* Progress step dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-[200px] sm:max-w-xs">
          {deck.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? "bg-black w-6"
                  : idx < currentIndex
                  ? "bg-orange-400"
                  : "bg-neutral-200"
              }`}
              title={`Go to card ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 3D Flipping Flashcard Container */}
      <div
        className="w-full relative min-h-[340px] sm:min-h-[380px]"
        style={{ perspective: "1000px" }}
      >
        <div
          onClick={handleFlip}
          className="w-full h-full min-h-[340px] sm:min-h-[380px] rounded-3xl transition-transform duration-500 cursor-pointer shadow-sm relative"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Card Front Side (Prompt / Question / Term) */}
          <div
            className="absolute inset-0 w-full h-full p-8 sm:p-10 rounded-3xl bg-white border border-[#E5E5E5] flex flex-col justify-between"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {/* Front Header */}
            <div className="flex items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs font-bold uppercase tracking-wider">
                {currentCard?.tag || "Question / Term"}
              </span>

              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-400">
                <Eye className="w-3.5 h-3.5" />
                <span>Click or press Space to flip</span>
              </span>
            </div>

            {/* Front Content */}
            <div className="my-auto py-6 text-center">
              <div className="text-xl sm:text-2xl font-bold text-black leading-relaxed">
                <MathText text={currentCard?.front || ""} />
              </div>
              {currentCard?.hint && (
                <p className="text-xs text-neutral-400 mt-3 font-medium">
                  Hint: {currentCard.hint}
                </p>
              )}
            </div>

            {/* Front Footer */}
            <div className="flex items-center justify-between text-xs text-neutral-400 pt-4 border-t border-neutral-100">
              <span>Front (Question)</span>
              <span className="text-[#C0222E] font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reveal Answer &rarr;</span>
              </span>
            </div>
          </div>

          {/* Card Back Side (Answer / Definition / Insight) */}
          <div
            className="absolute inset-0 w-full h-full p-8 sm:p-10 rounded-3xl bg-[#FAF9F6] border border-orange-200/90 flex flex-col justify-between"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* Back Header */}
            <div className="flex items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-orange-700" />
                <span>Answer &amp; Concept</span>
              </span>

              <span className="text-[11px] font-semibold text-neutral-400">
                Click to flip back
              </span>
            </div>

            {/* Back Content */}
            <div className="my-auto py-6 text-center">
              <div className="text-base sm:text-lg font-medium text-neutral-900 leading-relaxed max-w-xl mx-auto whitespace-pre-line">
                <MathText text={currentCard?.back || ""} />
              </div>
            </div>

            {/* Back Footer */}
            <div className="flex items-center justify-between text-xs text-neutral-500 pt-4 border-t border-orange-100">
              <span className="font-semibold text-orange-800">Back (Answer)</span>
              <span className="text-neutral-400">Press Space or click to flip back</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Controls: Previous / Flip / Next */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={handlePrev}
          className="px-5 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs font-semibold text-black hover:bg-neutral-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-2xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-neutral-500" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={handleFlip}
          className="px-6 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-orange-600" />
          <span>{isFlipped ? "Show Question" : "Flip to Answer"}</span>
        </button>

        <button
          type="button"
          disabled={currentIndex >= deck.length - 1}
          onClick={handleNext}
          className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-xs cursor-pointer"
        >
          <span>Next</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>

      <p className="text-[11px] text-center text-neutral-400 pt-1">
        Keyboard Shortcuts: <kbd className="px-1.5 py-0.5 rounded bg-neutral-100 border text-neutral-600">Space</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-neutral-100 border text-neutral-600">Enter</kbd> to flip &bull; <kbd className="px-1.5 py-0.5 rounded bg-neutral-100 border text-neutral-600">&larr;</kbd> <kbd className="px-1.5 py-0.5 rounded bg-neutral-100 border text-neutral-600">&rarr;</kbd> to navigate
      </p>
    </div>
  );
}
