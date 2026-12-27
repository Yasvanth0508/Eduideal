"use client";

import React from "react";
import Link from "next/link";
import { Calculator, PencilRuler, Printer } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { mathsChapters } from "./chapters";

/** All formulas of the exercise on one page. */
export function FormulaSheetView({
  chapterSlug,
  chapterName,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const chapter = mathsChapters[chapterSlug];
  const base = `/mathematics/${chapterSlug}`;
  if (!chapter) return null;
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
            Formula Sheet
          </h1>
          <p className="mt-1 text-base sm:text-lg font-normal text-neutral-800">
            {chapterName}, {chapter.exercises[0].title}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-black hover:border-black"
          >
            <Printer className="h-4 w-4 text-[#C0222E]" /> Print
          </button>
          <Link
            href={`${base}/exercises`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C0222E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#a61c27]"
          >
            <PencilRuler className="h-4 w-4 text-white" /> Solve{" "}
            {chapter.exercises[0].title}
          </Link>
        </div>
      </header>
      {chapter.sheet.map((group) => (
        <section key={group.title} className="mb-8">
          <h2 className="mb-3 text-lg font-bold text-black">{group.title}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {group.formulas.map((item) => (
              <article
                key={item.name}
                className="flex flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 break-inside-avoid"
              >
                <h3 className="text-sm font-bold text-black">{item.name}</h3>
                <div className="my-3 overflow-x-auto rounded-xl border border-neutral-200/80 bg-neutral-50 p-3 text-center text-neutral-900 [&_.katex-display]:!my-0">
                  <MathFormula expression={item.tex} display />
                </div>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <p className="text-xs leading-relaxed text-[#555555]">
                    {item.use}
                  </p>
                  {item.studio && (
                    <Link
                      href={`${base}/formula-studio?formula=${item.studio}`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:underline print:hidden"
                    >
                      <Calculator className="h-3.5 w-3.5" /> Try values
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
