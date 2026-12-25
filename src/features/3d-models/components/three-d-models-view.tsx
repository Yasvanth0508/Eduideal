"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Boxes,
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { getChapter3DModels, Model3DItem } from "@/class 12/model-resolver";
import type { ThreeDModelsViewProps } from "../types";

/**
 * Scaled 3D preview viewport rendered on each card.
 * Loads the molecular canvas in lightweight preview mode with auto-rotation.
 */
function ModelCardPreview({
  component: Component,
  title,
  poster,
}: {
  component: React.ComponentType<{ preview?: boolean }>;
  title: string;
  poster?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800/80 mb-4 group-hover:border-slate-700 transition-colors shadow-2xs"
    >
      <div className="absolute inset-0 pointer-events-none select-none">
        {poster ? (
          // Already a small, optimised file, so it skips the image service.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={title}
            width={480}
            height={300}
            loading="lazy"
            decoding="async"
            className="h-full w-full bg-white object-cover"
          />
        ) : isVisible ? (
          <Component preview />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-slate-900/40 text-[11px] font-medium text-slate-500">
            {title}
          </div>
        )}
      </div>

      {/* Interactive 3D badge */}
      <div className="absolute bottom-2.5 right-2.5 pointer-events-none px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[10px] font-medium text-slate-300 border border-white/10 flex items-center gap-1.5">
        <Boxes className="w-3 h-3 text-emerald-400" />
        <span>Interactive 3D</span>
      </div>
    </div>
  );
}

/**
 * Common 3D Models Studio View.
 * Displays the list of authored 3D models for any subject/chapter with visual card previews.
 * Clicking a model opens its independent 3D exploration canvas with clean navigation.
 */
export function ThreeDModelsView({
  subjectSlug,
  chapterSlug,
  chapterName,
  subjectName,
  chapterOrder,
  initialModelSlug = null,
}: ThreeDModelsViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialModelSlug);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const selectModel = (slug: string | null) => {
    setSelectedSlug(slug);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("mode");
      if (slug) url.searchParams.set("model", slug);
      else url.searchParams.delete("model");
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Resolves authored 3D models for this subject and chapter
  const models = useMemo(() => {
    return getChapter3DModels(subjectSlug, chapterSlug);
  }, [subjectSlug, chapterSlug]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    models.forEach((m) => {
      if (m.category) set.add(m.category);
    });
    return ["All", ...Array.from(set)];
  }, [models]);

  // Active model being viewed
  const activeModel = useMemo(() => {
    if (!selectedSlug) return null;
    return models.find((m) => m.slug === selectedSlug) || null;
  }, [models, selectedSlug]);

  // Filtered list based on search and category
  const filteredModels = useMemo(() => {
    return models.filter((m) => {
      const matchCat =
        activeCategory === "All" || m.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        (m.description && m.description.toLowerCase().includes(q)) ||
        (m.formula && m.formula.toLowerCase().includes(q)) ||
        (m.category && m.category.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [models, activeCategory, searchQuery]);

  // 1. DETAIL VIEW: If a 3D model is selected, display its independent page
  if (activeModel) {
    const ModelComponent = activeModel.component;
    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Top Back Navigation Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4 mb-8">
            <button
              type="button"
              onClick={() => selectModel(null)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200/80 text-black text-xs font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
              <span>All 3D Models</span>
            </button>

            <div className="text-right text-xs text-neutral-500 font-medium truncate">
              <span>3D Models</span>
              <span className="mx-1.5 text-neutral-300">•</span>
              <span className="font-semibold text-black">{chapterName}</span>
              <span className="mx-1.5 text-neutral-300">•</span>
              <span className="text-[#C0222E] font-bold">{activeModel.title}</span>
            </div>
          </div>

          {/* Independent 3D Model Component */}
          <div className="w-full">
            <ModelComponent />
          </div>
        </div>
      </div>
    );
  }

  // 2. EMPTY STATE: If chapter has no 3D models (e.g. Chemical Kinetics)
  if (models.length === 0) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-white flex flex-col items-center justify-center p-6 sm:p-10 text-center">
        <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4">
            <Boxes className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-black mb-1.5 tracking-tight">
            3D Models in Preparation
          </h3>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-4">
            Interactive 3D molecular structures and spatial simulations for{" "}
            <span className="font-semibold text-black">{chapterName}</span> will appear here once authored in its 3d-models folder.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>3D models folder connected &bull; Ready for authored pages</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. COMMON 3D MODEL LISTING VIEW: Grid of all chapter 3D models with previews
  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header matching Formula Studio & Learning Hub standard */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
                3D Models
              </h1>
              <p className="mt-1 text-base sm:text-lg font-normal text-neutral-800">
                {chapterName}
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-72 shrink-0">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models or formulas..."
                className="w-full pl-9 pr-7 py-2 text-xs bg-[#F9F9FB] border border-[#E5E5E5] rounded-full text-black placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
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

          {/* Category Filter Pills (if multiple categories exist) */}
          {categories.length > 2 && (
            <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-black text-white"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* 3D Models Grid */}
        {filteredModels.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] my-6">
            <p className="text-sm text-neutral-500">
              No 3D models matching &quot;{searchQuery}&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model, idx) => {
              const modelNumber = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={model.slug}
                  type="button"
                  onClick={() => selectModel(model.slug)}
                  className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] hover:border-black hover:shadow-md transition-all text-left flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  <div>
                    {/* Visual 3D Preview (like Flash Cards preview) */}
                    <ModelCardPreview
                      component={model.component} poster={model.poster}
                      title={model.title}
                    />

                    {/* Top Row: Index, Category, Formula */}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold text-[#C0222E]">
                        Model {modelNumber}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {model.category && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200">
                            {model.category}
                          </span>
                        )}
                        {model.formula && (
                          <span className="font-mono text-[11px] font-semibold text-neutral-800 px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200">
                            {model.formula}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Model Title */}
                    <h3 className="text-base sm:text-lg font-bold text-black tracking-tight group-hover:text-[#C0222E] transition-colors leading-snug mb-2">
                      {model.title}
                    </h3>

                    {/* Description */}
                    {model.description && (
                      <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                        {model.description}
                      </p>
                    )}
                  </div>

                  {/* Bottom Action */}
                  <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-black group-hover:text-[#C0222E] transition-colors">
                    <span>Open 3D Model</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
