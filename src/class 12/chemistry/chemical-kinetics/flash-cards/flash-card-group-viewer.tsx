"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Minus, Plus, X } from "lucide-react";
import { NoteCard } from "./note-card";
import type { FlashCardGroup } from "./flash-card-types";

const ZOOM_MIN = 70;
const ZOOM_MAX = 160;
const ZOOM_STEP = 10;

export function FlashCardGroupViewer({
  group,
  parentTitle,
  onClose,
}: {
  group: FlashCardGroup;
  parentTitle?: string;
  onClose: () => void;
}) {
  const total = group.cards.length;
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (n: number) => setIndex(() => Math.min(Math.max(n, 0), total - 1)),
    [total]
  );

  /* Back to the top of the card whenever it changes */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  /* Lock page scroll while open */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  /* Keyboard: left, right, Esc */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, total - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total, onClose]);

  const card = group.cards[index];
  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={group.title}
      className="fixed inset-0 z-50 bg-neutral-50"
    >
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/90 via-black/65 to-transparent px-4 pb-10 pt-3 text-white">
        <div className="mx-auto flex w-full max-w-[680px] items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white/20 px-2 py-1 text-xs font-medium tabular-nums">
            <Layers className="h-3.5 w-3.5" aria-hidden />
            {index + 1}/{total}
          </span>

          <div className="flex flex-1 items-center gap-1.5">
            {group.cards.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to card ${i + 1}: ${c.title}`}
                aria-current={i === index ? "true" : undefined}
                className="group/seg flex h-4 flex-1 items-center"
              >
                <span
                  className={`h-1 w-full rounded-full transition-colors ${
                    i <= index
                      ? "bg-white"
                      : "bg-white/30 group-hover/seg:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-1.5 text-white/90 hover:bg-white/15 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <p className="mx-auto mt-1.5 w-full max-w-[680px] truncate text-sm text-white/80">
          {parentTitle ? `${parentTitle} • ` : ""}
          {group.title}
          <span className="text-white/60"> • {card.title}</span>
        </p>
      </header>

      {/* Card */}
      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto px-3 pb-28 pt-24 sm:px-20"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (dx < -50) go(index + 1);
          if (dx > 50) go(index - 1);
        }}
      >
        <div
          className="mx-auto w-full max-w-[620px]"
          style={{ zoom: zoom / 100 }}
        >
          <NoteCard
            key={card.id}
            card={card}
            tone={group.tone}
            index={index}
            total={total}
          />
        </div>
      </div>

      {/* Side arrows (tablet and desktop) */}
      {!isFirst && (
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous card"
          className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-neutral-200 bg-white p-3 text-neutral-800 shadow-md hover:bg-neutral-50 sm:block lg:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {!isLast && (
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next card"
          className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-neutral-200 bg-white p-3 text-neutral-800 shadow-md hover:bg-neutral-50 sm:block lg:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      {/* Bottom bar (phones) */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 border-t border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={isFirst}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-800 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <span className="text-sm tabular-nums text-neutral-500">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={isLast}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-800 disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Zoom */}
      <div className="absolute bottom-20 right-3 z-10 flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-2 py-1 shadow-md sm:bottom-5 sm:right-5">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(ZOOM_MIN, z - ZOOM_STEP))}
          disabled={zoom <= ZOOM_MIN}
          aria-label="Zoom out"
          className="rounded-full p-1.5 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(100)}
          aria-label="Reset zoom"
          className="min-w-[3rem] text-center text-sm tabular-nums text-neutral-800"
        >
          {zoom}%
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(ZOOM_MAX, z + ZOOM_STEP))}
          disabled={zoom >= ZOOM_MAX}
          aria-label="Zoom in"
          className="rounded-full p-1.5 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}