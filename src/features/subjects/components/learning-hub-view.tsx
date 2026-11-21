"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  ChevronRight,
  Clock,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { TopicListItem } from "@/features/subjects/types";
import { getTopicPageComponent } from "@/class 12/topic-resolver";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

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

  // Filter topics by real-time search query
  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allTopics;
    return allTopics.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }, [allTopics, searchQuery]);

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
      {/* Mobile Topic Switcher Drawer Toggle */}
      <div className="lg:hidden p-3 bg-[#F9F9FB] border-b border-[#E5E5E5] flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E5] text-xs font-bold text-black shadow-2xs cursor-pointer"
        >
          <Menu className="w-3.5 h-3.5 text-[#C0222E]" />
          <span>{chapterName} Topics ({allTopics.length})</span>
        </button>

        <span className="text-xs font-semibold text-neutral-600 truncate max-w-[200px]">
          {activeTopic?.name}
        </span>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileDrawerOpen(false)}
        />
      )}

      {/* Dynamic Sidebar: Pinned independently with inner scroll */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 lg:z-auto bg-[#F9F9FB] border-r border-[#E5E5E5] flex flex-col shrink-0 h-full overflow-hidden transition-all duration-200 ease-in-out
          ${
            isMobileDrawerOpen
              ? "translate-x-0 w-72 sm:w-80 shadow-2xl"
              : "-translate-x-full lg:translate-x-0"
          }
          w-64 sm:w-72
        `}
      >
        {/* Top Header matching reference image: Title + Unit label */}
        <div className="p-4 sm:p-5 pb-3 shrink-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-black tracking-tight leading-snug">
                {chapterName}
              </h2>
              <p className="text-xs text-[#737373] mt-0.5 font-normal">
                {unitLabel}
              </p>
            </div>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(false)}
              className="lg:hidden p-1 text-neutral-400 hover:text-black cursor-pointer"
              title="Close topics sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Divider 1 */}
        <div className="border-b border-[#E5E5E5] shrink-0" />

        {/* Search bar with rounded-full pill input matching reference image */}
        <div className="p-3 sm:px-4 py-2.5 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for topics"
              className="w-full pl-9 pr-7 py-2 text-xs bg-white border border-[#E5E5E5] rounded-full text-black placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                title="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Divider 2 */}
        <div className="border-b border-[#E5E5E5] shrink-0" />

        {/* Topics List Feed - scrolls if topic list is long */}
        <div className="flex-1 min-h-0 overflow-y-auto p-2 sm:p-2.5 space-y-1">
          {filteredTopics.length === 0 ? (
            <div className="p-4 text-center text-xs text-neutral-400">
              {allTopics.length === 0 ? "No topics authored yet" : "No matching topics found"}
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isActive = topic.slug === activeTopic?.slug;
              const topicIndexNumber = String(
                allTopics.findIndex((t) => t.slug === topic.slug) + 1
              ).padStart(2, "0");

              return (
                <button
                  key={topic.slug}
                  type="button"
                  onClick={() => {
                    setActiveTopicSlug(topic.slug);
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                    isActive
                      ? "bg-white text-black font-bold shadow-2xs border border-[#E5E5E5]"
                      : "text-neutral-700 hover:text-black hover:bg-neutral-200/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`text-[11px] font-mono shrink-0 ${
                        isActive ? "text-[#C0222E] font-bold" : "text-neutral-400"
                      }`}
                    >
                      {topicIndexNumber}
                    </span>
                    <span className="truncate leading-snug">
                      {topic.name}
                    </span>
                  </div>

                  {isActive && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#C0222E] shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Main Lesson Viewport (Right Area): Clean white canvas with INDEPENDENT SCROLL */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto bg-white p-6 sm:p-8 lg:p-10 flex flex-col">
        {activeTopic ? (
          <div className="space-y-8 w-full">
            {/* Topic Header */}
            <div className="space-y-3 border-b border-[#E5E5E5] pb-6">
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

            {/* Custom Independent Topic Page Component */}
            {TopicPageComponent ? (
              <div className="w-full">
                <TopicPageComponent />
              </div>
            ) : null}
          </div>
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
