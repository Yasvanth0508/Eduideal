"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";

export interface ChapterTopicItem {
  slug: string;
  name: string;
  description?: string | null;
  id?: string;
}

export interface ChapterTopicsSidebarProps {
  chapterName: string;
  subjectName?: string;
  chapterOrder?: number;
  unitLabel?: string;
  topics: ChapterTopicItem[];
  activeTopicSlug: string;
  onSelectTopic: (topicSlug: string) => void;
  accentColorClass?: string;
}

/**
 * Common Chapter Topics Sidebar template.
 * Shared across Learning Hub, Practice Arena, and other chapter study views.
 * Dynamically handles topic search filtering, active selection, and mobile drawer toggle.
 */
export function ChapterTopicsSidebar({
  chapterName,
  subjectName,
  chapterOrder,
  unitLabel,
  topics = [],
  activeTopicSlug,
  onSelectTopic,
  accentColorClass = "text-[#C0222E]",
}: ChapterTopicsSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Derive unit label (e.g., "Chemistry Unit-03") if not explicitly provided
  const derivedUnitLabel = useMemo(() => {
    if (unitLabel) return unitLabel;
    const cleanSubject =
      subjectName?.replace(/^class\s*\d+\s*/i, "").trim() || "Chemistry";
    const unitNumber = String(chapterOrder || 3).padStart(2, "0");
    return `${cleanSubject} Unit-${unitNumber}`;
  }, [unitLabel, subjectName, chapterOrder]);

  // Current active topic item
  const activeTopic = useMemo(() => {
    return topics.find((t) => t.slug === activeTopicSlug) || topics[0];
  }, [topics, activeTopicSlug]);

  // Dynamic search filtering
  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
    );
  }, [topics, searchQuery]);

  return (
    <>
      {/* Mobile Topic Switcher Drawer Toggle */}
      <div className="lg:hidden p-3 bg-[#F9F9FB] border-b border-[#E5E5E5] flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E5] text-xs font-bold text-black shadow-2xs cursor-pointer"
        >
          <Menu className={`w-3.5 h-3.5 ${accentColorClass}`} />
          <span>
            {chapterName} Topics ({topics.length})
          </span>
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

      {/* Common Sidebar: Pinned independently with inner scroll */}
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
        {/* Top Header: Title + Unit label */}
        <div className="p-4 sm:p-5 pb-3 shrink-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-black tracking-tight leading-snug">
                {chapterName}
              </h2>
              <p className="text-xs text-[#737373] mt-0.5 font-normal">
                {derivedUnitLabel}
              </p>
            </div>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(false)}
              className="lg:hidden p-1 text-neutral-400 hover:text-black cursor-pointer"
              title="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Divider 1 */}
        <div className="border-b border-[#E5E5E5] shrink-0" />

        {/* Search bar with rounded-full pill input */}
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

        {/* Topics List Feed - Independent Scroll */}
        <div className="flex-1 min-h-0 overflow-y-auto p-2 sm:p-2.5 space-y-1">
          {filteredTopics.length === 0 ? (
            <div className="p-4 text-center text-xs text-neutral-400">
              {topics.length === 0
                ? "No topics authored yet"
                : "No matching topics found"}
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isActive = topic.slug === activeTopic?.slug;
              const topicIndexNumber = String(
                topics.findIndex((t) => t.slug === topic.slug) + 1
              ).padStart(2, "0");

              return (
                <button
                  key={topic.slug}
                  type="button"
                  onClick={() => {
                    onSelectTopic(topic.slug);
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`relative w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${
                    isActive
                      ? "text-black font-bold"
                      : "text-neutral-700 hover:text-black hover:bg-neutral-200/40"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTopicSidebarHighlight"
                      className="absolute inset-0 bg-white rounded-xl shadow-2xs border border-[#E5E5E5] z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                    <span
                      className={`text-[11px] font-mono shrink-0 ${
                        isActive
                          ? `${accentColorClass} font-bold`
                          : "text-neutral-400"
                      }`}
                    >
                      {topicIndexNumber}
                    </span>
                    <span className="truncate leading-snug">
                      {topic.name}
                    </span>
                  </div>

                  {isActive && (
                    <ChevronRight
                      className={`relative z-10 w-3.5 h-3.5 ${accentColorClass} shrink-0`}
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
}
