"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TopicListItem } from "@/features/subjects/types";
import { getTopicPageComponent } from "@/class 12/topic-resolver";
import { AddNoteButton } from "@/features/notes/components/add-note-button";
import { ChapterTopicsSidebar } from "@/components/common/chapter-topics-sidebar";

export interface LearningHubViewProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  chapterDescription?: string | null;
  topics?: TopicListItem[];
}

export function LearningHubView({
  subjectSlug,
  chapterSlug,
  chapterName,
  subjectName,
  chapterOrder,
  chapterDescription,
  topics = [],
}: LearningHubViewProps) {
  // Derive exact unit label matching reference image (e.g. "Chemistry Unit-03")
  const cleanSubject =
    subjectName.replace(/^class\s*\d+\s*/i, "").trim() || "Chemistry";
  const unitNumber = String(chapterOrder || 3).padStart(2, "0");
  const unitLabel = `${cleanSubject} Unit-${unitNumber}`;

  // Authored topics from props/registry with zero mock/fallback data
  const allTopics = useMemo(() => {
    if (!topics || topics.length === 0) {
      return [];
    }
    return topics.map((t) => ({
      slug: t.slug,
      name: t.name,
      description: t.description || `Chapter section covering essential concepts of ${t.name}.`,
      duration: "10 min read",
      lawStatement: undefined as string | undefined,
      keyConcept: undefined as string | undefined,
    }));
  }, [topics]);

  const [activeTopicSlug, setActiveTopicSlug] = useState<string>(() => {
    return allTopics[0]?.slug || "";
  });
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const initializedFromUrlRef = React.useRef(false);

  // Restore topic from `?topic=` on mount, or default to the first topic when switching chapters
  React.useEffect(() => {
    if (allTopics.length === 0) return;

    if (!initializedFromUrlRef.current && typeof window !== "undefined") {
      initializedFromUrlRef.current = true;
      const urlTopic = new URLSearchParams(window.location.search).get("topic");
      if (urlTopic && allTopics.some((t) => t.slug === urlTopic)) {
        setActiveTopicSlug(urlTopic);
        return;
      }
    }

    if (!activeTopicSlug || !allTopics.some((t) => t.slug === activeTopicSlug)) {
      setActiveTopicSlug(allTopics[0].slug);
    }
  }, [allTopics, activeTopicSlug]);

  const handleSelectTopic = (newSlug: string) => {
    const currentIndex = allTopics.findIndex((t) => t.slug === activeTopicSlug);
    const nextIndex = allTopics.findIndex((t) => t.slug === newSlug);
    setSlideDirection(nextIndex >= currentIndex ? 1 : -1);
    setActiveTopicSlug(newSlug);

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("topic", newSlug);
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Active topic object
  const activeTopic = useMemo(() => {
    return (
      allTopics.find((t) => t.slug === activeTopicSlug) ||
      allTopics[0]
    );
  }, [allTopics, activeTopicSlug]);

  const activeIndex = useMemo(() => {
    return allTopics.findIndex((t) => t.slug === activeTopic?.slug);
  }, [allTopics, activeTopic]);

  const TopicPageComponent = useMemo(() => {
    if (!activeTopic?.slug) return null;
    return getTopicPageComponent(subjectSlug, chapterSlug, activeTopic.slug);
  }, [subjectSlug, chapterSlug, activeTopic?.slug]);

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
        onSelectTopic={handleSelectTopic}
        accentColorClass="text-[#C0222E]"
      />

      {/* Main Lesson Viewport (Right Area): Clean white canvas with INDEPENDENT SCROLL */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto bg-white p-6 sm:p-8 lg:p-10 flex flex-col">
        {activeTopic ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTopic.slug}
              initial={{ opacity: 0, x: slideDirection > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection > 0 ? -32 : 32 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="space-y-8 w-full"
            >
            {/* Topic Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[#E5E5E5] pb-6">
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#C0222E] text-[11px] font-bold tracking-wide">
                    Topic {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                    {activeTopic.duration}
                  </span>
                  <span className="text-xs text-neutral-400">•</span>
                  <span className="text-xs text-neutral-500 font-medium capitalize">
                    {chapterName}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight leading-tight">
                  {activeTopic.name}
                </h1>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {activeTopic.description}
                </p>
              </div>

              {/* Common Add Note Button */}
              <div className="shrink-0 pt-1">
                <AddNoteButton
                  defaultTopicTitle={activeTopic.name}
                  defaultTopicId={topics.find((t) => t.slug === activeTopic.slug)?.id}
                  availableTopics={topics.map((t) => ({
                    id: t.id,
                    title: t.name,
                    slug: t.slug,
                  }))}
                  buttonText="Add Note"
                  variant="amber"
                />
              </div>
            </div>

            {/* Custom Independent Topic Page Component */}
            {TopicPageComponent ? (
              <div className="w-full">
                <TopicPageComponent />
              </div>
            ) : null}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 sm:p-12 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200/80 flex items-center justify-center text-[#C0222E] mb-5 shadow-xs">
              <BookOpen className="w-8 h-8 stroke-[2.2]" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
              No Topics Authored Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto leading-relaxed mb-6">
              Curriculum lessons and theoretical notes for <span className="font-semibold text-black">{chapterName}</span> ({unitLabel}) will appear here once authored. Clean slate ready for fresh content.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 border border-neutral-200">
              <Sparkles className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Learning Hub active &bull; Awaiting topic modules</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
