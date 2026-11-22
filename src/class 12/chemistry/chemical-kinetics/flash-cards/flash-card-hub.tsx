"use client";

import React, { useEffect, useRef, useState } from "react";
import { Layers } from "lucide-react";
import { FlashCardGroupViewer } from "./flash-card-group-viewer";
import { NoteCard } from "./note-card";
import type { FlashCardGroup, NoteCardData, Tone } from "./flash-card-types";

/* Full class names so Tailwind keeps them */
const DECK: Record<Tone, { front: string; back1: string; back2: string }> = {
  sky: { front: "border-sky-500", back1: "border-sky-300", back2: "border-sky-200" },
  emerald: { front: "border-emerald-500", back1: "border-emerald-300", back2: "border-emerald-200" },
  amber: { front: "border-amber-500", back1: "border-amber-300", back2: "border-amber-200" },
  orange: { front: "border-orange-500", back1: "border-orange-300", back2: "border-orange-200" },
  violet: { front: "border-violet-500", back1: "border-violet-300", back2: "border-violet-200" },
  rose: { front: "border-rose-500", back1: "border-rose-300", back2: "border-rose-200" },
  teal: { front: "border-teal-500", back1: "border-teal-300", back2: "border-teal-200" },
  pink: { front: "border-pink-500", back1: "border-pink-300", back2: "border-pink-200" },
};

const PREVIEW_WIDTH = 560;

/* Scaled-down, cropped copy of the first card */
function DeckPreview({
  card,
  tone,
  total,
}: {
  card: NoteCardData;
  tone: Tone;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updateScale = () => {
      if (el && el.clientWidth > 0) {
        setScale(el.clientWidth / PREVIEW_WIDTH);
      }
    };
    updateScale();
    const ro = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0) {
        setScale(entry.contentRect.width / PREVIEW_WIDTH);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-56 w-full overflow-hidden rounded-[1.1rem] bg-white"
    >
      <div
        className="pointer-events-none origin-top-left select-none"
        style={{ width: PREVIEW_WIDTH, transform: `scale(${scale})` }}
      >
        <NoteCard card={card} tone={tone} index={0} total={total} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

export default function FlashCardHub({
  title,
  subtitle,
  parentTitle,
  groups,
  initialSlug = null,
}: {
  title: string;
  subtitle?: string;
  /** Shown in the viewer breadcrumb, e.g. "Chemical Kinetics" */
  parentTitle?: string;
  groups: FlashCardGroup[];
  initialSlug?: string | null;
}) {
  const [selected, setSelected] = useState<string | null>(initialSlug);
  const open = groups.find((g) => g.slug === selected);

  return (
    <div className="w-full">
      <header className="mb-8 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
          {title}
        </h1>
        {parentTitle && (
          <p className="mt-1.5 text-base sm:text-lg font-normal text-neutral-800">
            {parentTitle}
          </p>
        )}
        {subtitle && (
          <p className="mt-1 text-sm text-neutral-500">
            {subtitle}
          </p>
        )}
      </header>

      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-x-8 sm:gap-y-10">
        {groups.map((g) => {
          const d = DECK[g.tone];
          return (
            <button
              key={g.slug}
              type="button"
              onClick={() => setSelected(g.slug)}
              aria-label={`Open ${g.title}, ${g.cards.length} cards`}
              className="group block text-left focus:outline-none cursor-pointer"
            >
              {/* Stacked deck */}
              <span className="relative block pb-3 pr-3 transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
                <span
                  className={`absolute inset-0 translate-x-3 translate-y-3 rounded-[1.4rem] border-2 bg-white ${d.back2}`}
                />
                <span
                  className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[1.4rem] border-2 bg-white ${d.back1}`}
                />
                <span
                  className={`relative block rounded-[1.4rem] border-2 bg-white p-2 group-focus-visible:ring-2 group-focus-visible:ring-neutral-900 ${d.front}`}
                >
                  <DeckPreview
                    card={g.cards[0]}
                    tone={g.tone}
                    total={g.cards.length}
                  />
                </span>
              </span>

              <span className="mt-3 block text-base font-bold leading-snug text-neutral-900">
                {g.title}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                <Layers className="h-4 w-4" aria-hidden />
                {g.cards.length}
              </span>
            </button>
          );
        })}
      </div>

      {open && (
        <FlashCardGroupViewer
          key={open.slug}
          group={open}
          parentTitle={parentTitle ?? title}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
