"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { SidebarToggle, useSidebarOpen } from "./sidebar-toggle";

export interface ChapterTopicItem {
  slug: string;
  name: string;
  description?: string | null;
  id?: string;
}

export interface ChapterTopicsSidebarProps {
  chapterName: string;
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
  topics = [],
  activeTopicSlug,
  onSelectTopic,
  accentColorClass = "text-[#C0222E]",
}: ChapterTopicsSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const { isOpen: isDesktopOpen, toggle: toggleDesktop } = useSidebarOpen();
  // On desktop the content fades out while the sidebar slides shut.
  const fadeClass = `transition-[opacity,visibility] duration-300 ${
    isDesktopOpen ? "" : "lg:invisible lg:opacity-0"
  }`;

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
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-72 shrink-0 flex-col overflow-hidden border-r border-[#E5E5E5] bg-[#F9F9FB] transition-[transform,width,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-80 lg:visible lg:static lg:z-auto lg:translate-x-0 ${
          isMobileDrawerOpen ? "translate-x-0 shadow-2xl" : "invisible -translate-x-full"
        } ${isDesktopOpen ? "lg:w-72" : "lg:w-14"}`}
      >
        {/* Chapter title and the open/close button */}
        <div className="relative flex h-16 shrink-0 items-center">
          <h2
            className={`w-72 shrink-0 truncate pl-4 pr-14 text-lg font-bold leading-snug tracking-tight text-black sm:pl-5 ${fadeClass}`}
          >
            {chapterName}
          </h2>
          <SidebarToggle
            isOpen={isDesktopOpen}
            onToggle={toggleDesktop}
            className="absolute right-2 top-3 hidden lg:flex"
          />
          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(false)}
            className="absolute right-2 top-3 flex h-10 w-10 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-200/70 hover:text-black cursor-pointer lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Keeps its width, so the text does not reflow while the sidebar moves */}
        <div className={`flex min-h-0 w-full flex-1 flex-col lg:w-72 ${fadeClass}`}>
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
                    className={`relative w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${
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
                      <span className="leading-snug">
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
        </div>
      </aside>
    </>
  );
}
