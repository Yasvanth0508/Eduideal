"use client";

import React from "react";
import { Lightbulb } from "lucide-react";
import { Patrick_Hand } from "next/font/google";
import { MathFormula } from "@/components/ui/math-formula";
import { RichText } from "./rich-text";
import {
  POINT_TONES,
  TONES,
  type NoteCardData,
  type NotePoint,
  type Tone,
} from "./flash-card-types";

const hand = Patrick_Hand({ subsets: ["latin"], weight: "400", display: "swap" });

const normalize = (p: NotePoint | string): NotePoint =>
  typeof p === "string" ? { text: p } : p;

export function NoteCard({
  card,
  tone,
  index,
  total,
}: {
  card: NoteCardData;
  tone: Tone;
  index: number;
  total: number;
}) {
  const points = card.points.map(normalize);

  return (
    <article
      className={`${hand.className} mx-auto flex w-full max-w-[580px] min-h-[720px] sm:min-h-[820px] flex-col justify-start rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm sm:p-8`}
    >
      {/* Title */}
      <header className="text-center">
        <p className="text-sm uppercase tracking-widest text-neutral-400">
          Card {index + 1} of {total}
        </p>
        <h2 className="mt-1 inline-block border-b-4 border-violet-200 px-2 pb-1 text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl">
          {card.title}
        </h2>
      </header>

      {/* Intro */}
      {card.intro && (
        <div
          className={`mt-4 rounded-xl border-2 px-3.5 py-2.5 text-base leading-snug text-neutral-800 sm:text-lg ${TONES[tone].box}`}
        >
          <RichText text={card.intro} tone={tone} />
        </div>
      )}

      {/* Numbered points */}
      <ol className="mt-3.5 space-y-2.5">
        {points.map((p, i) => {
          const t = POINT_TONES[i % POINT_TONES.length];
          const c = TONES[t];
          return (
            <li
              key={i}
              className={`flex items-start gap-2.5 rounded-xl border-2 px-3 py-2 sm:px-3.5 ${c.box}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base ${c.badge}`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 whitespace-pre-line text-base leading-snug text-neutral-800 sm:text-lg">
                <RichText text={p.text} tone={t} />
                {p.formula && (
                  <div className="mt-2 overflow-x-auto rounded-lg bg-white/80 px-2.5 py-1.5 text-center text-sm [&_.katex-display]:!my-0">
                    <MathFormula expression={p.formula} display />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Remember */}
      {card.remember && card.remember.length > 0 && (
        <div className="mt-4 rounded-xl border-2 border-dashed border-violet-300 bg-violet-50/50 px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" aria-hidden />
            <span className="rounded-full bg-violet-200 px-2.5 py-0.5 text-base text-violet-900">
              Remember!
            </span>
          </div>
          <ul className="mt-1.5 space-y-1">
            {card.remember.map((r, i) => (
              <li
                key={i}
                className="flex gap-2 text-base leading-snug text-neutral-800 sm:text-lg"
              >
                <span className="text-violet-500">→</span>
                <span>
                  <RichText text={r} tone="violet" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
