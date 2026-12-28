"use client";

import React, { useMemo } from "react";
import { Sparkles, Layers } from "lucide-react";
import {
  getChapterFlashCardsComponent,
  getRevisionDeck,
} from "@/class 12/flash-card-resolver";
import type { TopicListItem } from "@/features/subjects/types";

export interface FlashCardsViewProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  chapterDescription?: string | null;
  topics?: TopicListItem[];
}

export function FlashCardsView({
  subjectSlug,
  chapterSlug,
  chapterName,
  subjectName,
  chapterOrder,
  chapterDescription,
  topics = [],
}: FlashCardsViewProps) {
  const Deck = useMemo(
    () => getRevisionDeck(subjectSlug, chapterSlug),
    [subjectSlug, chapterSlug],
  );
  // Dynamically resolve the chapter-level Flash Cards Hub
  const ChapterFlashCardsHub = useMemo(() => {
    return getChapterFlashCardsComponent(subjectSlug, chapterSlug);
  }, [subjectSlug, chapterSlug]);

  if (Deck) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-white">
        <Deck />
      </div>
    );
  }

  if (ChapterFlashCardsHub) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <ChapterFlashCardsHub />
        </div>
      </div>
    );
  }

  // Graceful unauthored empty state (if chapter has no flashcards authored yet)
  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-white flex flex-col items-center justify-center p-6 sm:p-10 text-center">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mb-4">
          <Layers className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-extrabold text-black mb-1.5 tracking-tight">
          Flash Cards in Preparation
        </h3>
        <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-4">
          Interactive spaced-repetition flashcards for{" "}
          <span className="font-semibold text-black">{chapterName}</span> are
          currently being authored.
        </p>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium border border-neutral-200">
          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
          <span>Chapter-level flashcards will activate once published</span>
        </div>
      </div>
    </div>
  );
}
