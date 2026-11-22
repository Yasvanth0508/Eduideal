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
      className={`${hand.className} mx-auto w-full max-w-4xl rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-8`}
    >
      {/* Title */}
      <header className="text-center">
        <p className="text-sm uppercase tracking-widest text-neutral-400">
          Card {index + 1} of {total}
        </p>
        <h2 className="mt-1 inline-block border-b-4 border-violet-200 px-2 pb-1 text-3xl leading-tight text-neutral-900 sm:text-4xl">
          {card.title}
        </h2>
      </header>

      {/* Intro */}
      {card.intro && (
        <div
          className={`mt-5 rounded-2xl border-2 px-4 py-3 text-lg leading-snug text-neutral-800 sm:text-xl ${TONES[tone].box}`}
        >
          <RichText text={card.intro} tone={tone} />
        </div>
      )}

      {/* Numbered points */}
      <ol className="mt-4 space-y-3">
        {points.map((p, i) => {
          const t = POINT_TONES[i % POINT_TONES.length];
          const c = TONES[t];
          return (
            <li
              key={i}
              className={`flex items-start gap-3 rounded-2xl border-2 px-3 py-3 sm:px-4 ${c.box}`}
            >
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg ${c.badge}`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 whitespace-pre-line text-lg leading-snug text-neutral-800 sm:text-xl">
                <RichText text={p.text} tone={t} />
                {p.formula && (
                  <div className="mt-2 overflow-x-auto rounded-xl bg-white/80 px-3 py-2 text-center text-base [&_.katex-display]:!my-0">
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
        <div className="mt-5 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/50 px-4 py-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-amber-500" aria-hidden />
            <span className="rounded-full bg-violet-200 px-3 py-0.5 text-lg text-violet-900">
              Remember!
            </span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {card.remember.map((r, i) => (
              <li
                key={i}
                className="flex gap-2 text-lg leading-snug text-neutral-800 sm:text-xl"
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