"use client";

import React, { useState, useMemo } from "react";
import {
  Calculator,
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  getChapterFormulas,
  getChapterFormulaSheet,
} from "@/class 12/formula-resolver";
import { MathFormula } from "@/components/ui/math-formula";
import type { FormulaStudioViewProps } from "../types";

/** Value of ?formula= that opens the sheet with all formulas. */
const SHEET = "formula-sheet";

/**
 * Common Formula Studio View.
 * Displays the list of authored formulas for any subject/chapter.
 * Clicking a formula opens its independent formula page with clean back navigation.
 */
export function FormulaStudioView({
  subjectSlug,
  chapterSlug,
  chapterName,
  subjectName,
  chapterOrder,
  initialFormulaSlug = null,
}: FormulaStudioViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialFormulaSlug);
  const [searchQuery, setSearchQuery] = useState("");

  const selectFormula = (slug: string | null) => {
    setSelectedSlug(slug);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (slug) url.searchParams.set("formula", slug);
      else url.searchParams.delete("formula");
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Resolves authored formulas from the chapter formulas registry
  const formulas = useMemo(() => {
    return getChapterFormulas(subjectSlug, chapterSlug);
  }, [subjectSlug, chapterSlug]);

  const sheet = useMemo(
    () => getChapterFormulaSheet(subjectSlug, chapterSlug),
    [subjectSlug, chapterSlug],
  );

  // Active formula being viewed
  const activeFormula = useMemo(() => {
    if (!selectedSlug) return null;
    return formulas.find((f) => f.slug === selectedSlug) || null;
  }, [formulas, selectedSlug]);

  // Search filter for formula list
  const filteredFormulas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return formulas;
    return formulas.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        (f.description && f.description.toLowerCase().includes(q)) ||
        (f.category && f.category.toLowerCase().includes(q)) ||
        (f.formula && f.formula.toLowerCase().includes(q))
    );
  }, [formulas, searchQuery]);

  // 1. DETAIL VIEW: If a formula or the sheet is selected, display its independent page
  const detail = selectedSlug === SHEET && sheet ? sheet : activeFormula;
  if (detail) {
    const DetailComponent = detail.component;
    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Top Back Navigation Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4 mb-8">
            <button
              type="button"
              onClick={() => selectFormula(null)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200/80 text-black text-xs font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
              <span>All Formulas</span>
            </button>

            <div className="text-right text-xs text-neutral-500 font-medium truncate">
              <span>Formula Studio</span>
              <span className="mx-1.5 text-neutral-300">•</span>
              <span className="font-semibold text-black">{chapterName}</span>
              <span className="mx-1.5 text-neutral-300">•</span>
              <span className="text-[#C0222E] font-bold">{activeFormula?.title ?? "Formula Sheet"}</span>
            </div>
          </div>

          {/* Independent Formula Component */}
          <div className="w-full">
            <DetailComponent />
          </div>
        </div>
      </div>
    );
  }

  // 2. EMPTY STATE: If neither formulas nor a sheet are authored yet for this chapter
  if (formulas.length === 0 && !sheet) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-white flex flex-col items-center justify-center p-6 sm:p-10 text-center">
        <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4">
            <Calculator className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-black mb-1.5 tracking-tight">
            Formula Studio in Preparation
          </h3>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-4">
            Interactive mathematical solvers and formulas for{" "}
            <span className="font-semibold text-black">{chapterName}</span> will appear here once authored in its formulas folder.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Formulas folder connected &bull; Ready for authored pages</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. COMMON FORMULA LISTING VIEW: Grid of all chapter formulas
  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header matching Flash Cards and Learning Hub standard */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
                Formula Studio
              </h1>
              <p className="mt-1 text-base sm:text-lg font-normal text-neutral-800">
                {chapterName}
              </p>
            </div>

            {/* Formula Search Bar */}
            <div className="relative w-full sm:w-72 shrink-0" hidden={formulas.length === 0}>
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulas..."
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
        </header>

        {/* All formulas of the chapter on one page */}
        {sheet && !searchQuery.trim() && (
          <button
            type="button"
            onClick={() => selectFormula(SHEET)}
            className="group mb-6 flex w-full cursor-pointer flex-col gap-5 rounded-2xl bg-[#C0222E] p-6 text-left text-white transition-colors hover:bg-[#a61c27] focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:gap-7"
          >
            <sheet.Art className="w-36 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block text-xl font-extrabold tracking-tight sm:text-2xl">
                Formula Sheet
              </span>
              <span className="mt-1 block text-sm text-white/90">
                Every formula of {chapterName} in one sheet. Download it as a PDF.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-bold text-[#C0222E] sm:self-center">
              Open the sheet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        )}

        {/* Formulas Grid */}
        {formulas.length === 0 ? null : filteredFormulas.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] my-6">
            <p className="text-sm text-neutral-500">
              No formulas matching &quot;{searchQuery}&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFormulas.map((formula, idx) => {
              const formulaNumber = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={formula.slug}
                  type="button"
                  onClick={() => selectFormula(formula.slug)}
                  className="group p-6 rounded-2xl bg-white border border-[#E5E5E5] hover:border-black hover:shadow-md transition-all text-left flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  <div>
                    {/* Top Row: Category or Index */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono font-bold text-[#C0222E]">
                        Formula {formulaNumber}
                      </span>
                      {formula.category && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200">
                          {formula.category}
                        </span>
                      )}
                    </div>

                    {/* Formula Title */}
                    <h3 className="text-base sm:text-lg font-bold text-black tracking-tight group-hover:text-[#C0222E] transition-colors leading-snug mb-2">
                      {formula.title}
                    </h3>

                    {/* Optional Formula Mathematical LaTeX Preview */}
                    {formula.formula && (
                      <div className="my-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200/80 text-center overflow-x-auto text-neutral-900">
                        <MathFormula expression={formula.formula} display />
                      </div>
                    )}

                    {/* Formula Description */}
                    {formula.description && (
                      <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                        {formula.description}
                      </p>
                    )}
                  </div>

                  {/* Bottom Action */}
                  <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-black group-hover:text-[#C0222E] transition-colors">
                    <span>Open Formula Solver</span>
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
