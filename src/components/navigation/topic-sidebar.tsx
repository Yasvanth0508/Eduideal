"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import { ChapterWithCurriculumTopics, TopicListItem } from "@/features/subjects/types";

export interface TopicSidebarProps {
  subjectSlug: string;
  chapterSlug?: string;
  currentTopicSlug?: string;
  subjectName?: string;
  chapterName?: string;
  chapters?: ChapterWithCurriculumTopics[];
  topics?: TopicListItem[];
}

export function TopicSidebar({
  subjectSlug,
  chapterSlug = "",
  currentTopicSlug = "",
  subjectName = "Subject",
  chapterName = "",
  chapters = [],
  topics = [],
}: TopicSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Normalize chapters: If chapters prop is provided and non-empty, use it.
  // Otherwise, construct a single chapter from the fallback topics and chapterName.
  const normalizedChapters = useMemo(() => {
    if (chapters && chapters.length > 0) {
      return chapters;
    }
    if (topics && topics.length > 0) {
      return [
        {
          id: chapterSlug || "default-chapter",
          subjectId: subjectSlug,
          name: chapterName || "Chapter",
          slug: chapterSlug,
          description: null,
          displayOrder: 1,
          isPublished: true,
          topics: topics,
        },
      ];
    }
    return [];
  }, [chapters, topics, chapterSlug, chapterName, subjectSlug]);

  // Manage accordion open/closed states for chapters.
  // By default, the active chapter is open.
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const ch of normalizedChapters) {
      initial[ch.slug] = ch.slug === chapterSlug || normalizedChapters.length === 1;
    }
    return initial;
  });

  const toggleChapter = (slug: string) => {
    setOpenChapters((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  // Filter topics dynamically by search query across chapters
  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return normalizedChapters;

    return normalizedChapters
      .map((ch) => {
        const matchingTopics = ch.topics.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            (t.description && t.description.toLowerCase().includes(q))
        );
        return {
          ...ch,
          topics: matchingTopics,
        };
      })
      .filter((ch) => ch.topics.length > 0);
  }, [normalizedChapters, searchQuery]);

  // When searching, automatically expand matching chapters
  const isSearching = searchQuery.trim().length > 0;

  // Find active topic details for mobile toggle label
  const activeTopic = useMemo(() => {
    for (const ch of normalizedChapters) {
      const match = ch.topics.find((t) => t.slug === currentTopicSlug);
      if (match) return match;
    }
    return null;
  }, [normalizedChapters, currentTopicSlug]);

  return (
    <>
      {/* Mobile Top Bar (Clean with Logo and Curriculum Topics toggle) */}
      <div className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-2.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/eduideal-logo-BUtjWTvV.png"
            alt="EDUiDEAL Academy Logo"
            className="h-7 w-auto object-contain block"
          />
        </Link>

        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-1.5 text-xs font-semibold text-black bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#C0222E]" />
          <span>Curriculum Topics</span>
          {activeTopic && (
            <span className="tabular-nums text-black font-normal">
              · {String(activeTopic.displayOrder).padStart(2, "0")}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          fixed lg:sticky top-0 z-40 h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-200 ease-in-out shrink-0
          ${isMobileOpen ? "translate-x-0 w-80 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-16" : "lg:w-72 xl:w-80"}
          left-0
        `}
      >
        {/* Sidebar Header with Logo */}
        <div className="p-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
          {!isCollapsed ? (
            <div className="min-w-0 flex-1 flex items-center">
              <Link href="/" className="flex items-center gap-2 group flex-shrink-0" title="EDUiDEAL Academy Home">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/eduideal-logo-BUtjWTvV.png"
                  alt="EDUiDEAL Academy Logo"
                  className="h-8 w-auto object-contain block group-hover:scale-105 transition-transform"
                />
              </Link>
            </div>
          ) : (
            <Link href="/" className="mx-auto block group" title="EDUiDEAL Academy Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Logo"
                className="h-7 w-7 object-contain block group-hover:scale-105 transition-transform"
              />
            </Link>
          )}

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`
              hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-black hover:bg-slate-100 transition-colors cursor-pointer flex-shrink-0
              ${isCollapsed ? "mx-auto mt-2" : ""}
            `}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-[#C0222E]" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-black hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Subject Kicker */}
        {!isCollapsed && (
          <div className="px-3.5 pt-3 pb-0.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-black block truncate">
              CBSE CLASS 12 CURRICULUM
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <BookOpen className="w-3.5 h-3.5 text-[#C0222E] flex-shrink-0" />
              <h2 className="font-heading font-bold text-sm text-black tracking-tight truncate capitalize">
                {subjectName}
              </h2>
            </div>
          </div>
        )}

        {/* Search Input (No progress bar above search) */}
        {!isCollapsed && (
          <div className="p-3 border-b border-slate-200">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-black absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-lg text-black placeholder:text-black/50 focus:outline-none focus:border-black focus:ring-1 focus:ring-slate-300 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-black hover:text-[#C0222E] p-0.5 rounded cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Dynamic Curriculum / Topics List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin">
          {/* Expanded View */}
          {!isCollapsed && (
            <>
              {filteredChapters.map((ch) => {
                const isOpen = isSearching || Boolean(openChapters[ch.slug]);
                const isCurrentChapter = ch.slug === chapterSlug;
                const chapterNum = String(ch.displayOrder).padStart(2, "0");

                return (
                  <div key={ch.id} className="space-y-1">
                    {/* Chapter Header / Toggle */}
                    {normalizedChapters.length > 1 ? (
                      <button
                        onClick={() => toggleChapter(ch.slug)}
                        className={`
                          w-full flex items-center justify-between text-left p-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer group
                          ${isCurrentChapter ? "text-black bg-slate-100/80 font-bold" : "text-black hover:bg-slate-50"}
                        `}
                      >
                        <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-2">
                          <span className="text-[10px] font-semibold text-black shrink-0 tabular-nums">
                            CH {chapterNum}
                          </span>
                          <span className="truncate">{ch.name}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 text-black">
                          <span className="text-[10px] font-medium text-black tabular-nums">
                            {ch.topics.length}
                          </span>
                          {isOpen ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </div>
                      </button>
                    ) : (
                      <div className="px-1.5 py-1">
                        <span className="text-[10px] uppercase font-semibold text-black tracking-wider block">
                          CHAPTER {chapterNum}
                        </span>
                        <h3 className="text-xs font-bold text-black mt-0.5 truncate">
                          {ch.name}
                        </h3>
                      </div>
                    )}

                    {/* Chapter Topics */}
                    {isOpen && (
                      <div className="border-l border-slate-200 ml-2.5 pl-2.5 my-1 space-y-0.5">
                        {ch.topics.map((t) => {
                          const formattedNum = String(t.displayOrder).padStart(2, "0");
                          const isActive = t.slug === currentTopicSlug;
                          const topicHref = `/${subjectSlug}/${ch.slug}/${t.slug}`;

                          return (
                            <Link
                              key={t.id}
                              href={topicHref}
                              onClick={() => setIsMobileOpen(false)}
                              className={`
                                group flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer
                                ${
                                  isActive
                                    ? "bg-rose-50 text-[#C0222E] font-semibold border-l-2 border-[#C0222E] -ml-[11px] pl-[9px] rounded-r-lg"
                                    : "text-black hover:bg-slate-50 font-normal"
                                }
                              `}
                            >
                              {/* Clean Numeric Topic Index (Normal Font, no dotted zero) */}
                              <span
                                className={`
                                  text-[12px] shrink-0 tabular-nums font-semibold
                                  ${isActive ? "text-[#C0222E] font-bold" : "text-black"}
                                `}
                              >
                                {formattedNum}
                              </span>

                              {/* Topic Name */}
                              <span className="truncate leading-snug">
                                {t.name}
                              </span>
                            </Link>
                          );
                        })}

                        {ch.topics.length === 0 && (
                          <div className="px-2 py-1.5 text-xs text-black font-normal">
                            No topics authored yet.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredChapters.length === 0 && (
                <div className="p-4 text-center text-xs text-black">
                  No topics found matching &quot;{searchQuery}&quot;
                </div>
              )}
            </>
          )}

          {/* Collapsed Rail View */}
          {isCollapsed && (
            <div className="space-y-1.5 flex flex-col items-center">
              {normalizedChapters.flatMap((ch) =>
                ch.topics.map((t) => {
                  const formattedNum = String(t.displayOrder).padStart(2, "0");
                  const isActive = t.slug === currentTopicSlug;
                  const topicHref = `/${subjectSlug}/${ch.slug}/${t.slug}`;

                  return (
                    <Link
                      key={t.id}
                      href={topicHref}
                      title={`${formattedNum}. ${t.name}`}
                      className={`
                        w-9 h-9 rounded-lg flex items-center justify-center tabular-nums text-xs font-semibold transition-colors cursor-pointer
                        ${
                          isActive
                            ? "bg-rose-50 text-[#C0222E] font-bold border border-rose-200"
                            : "text-black hover:bg-slate-100"
                        }
                      `}
                    >
                      {formattedNum}
                    </Link>
                  );
                })
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
