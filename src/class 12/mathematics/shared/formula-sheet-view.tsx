"use client";

import React from "react";
import Link from "next/link";
import { PencilRuler, Printer } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { mathsChapters } from "./chapters";

/** All formulas of the exercise at one glance: one column for each group. */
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
  const [exercise] = chapter.exercises;
  return (
    <div className="min-h-0 w-full flex-1 overflow-y-auto bg-white print:overflow-visible">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 className="text-xl font-extrabold tracking-tight text-black">
            Formula Sheet
            <span className="ml-2 text-sm font-medium text-neutral-600">
              {chapterName}, {exercise.title}
            </span>
          </h1>
          <div className="flex gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-semibold text-black hover:border-black"
            >
              <Printer className="h-3.5 w-3.5 text-[#C0222E]" /> Print
            </button>
            <Link
              href={`${base}/exercises`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#a61c27]"
            >
              <PencilRuler className="h-3.5 w-3.5 text-white" /> Solve{" "}
              {exercise.title}
            </Link>
          </div>
        </header>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2">
          {chapter.sheet.map((group) => (
            <section
              key={group.title}
              className="break-inside-avoid overflow-hidden rounded-xl border border-[#E5E5E5]"
            >
              <h2 className="bg-[#C0222E] px-3 py-1.5 text-[13px] font-bold text-white">
                {group.title}
              </h2>
              <ul className="divide-y divide-neutral-200">
                {group.formulas.map(({ name, tex, use, studio }) => (
                  <li
                    key={name}
                    title={use}
                    className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-x-2 px-3 py-1.5 sm:block"
                  >
                    <h3 className="text-xs font-semibold leading-4 text-neutral-600">
                      {studio ? (
                        <Link
                          href={`${base}/formula-studio?formula=${studio}`}
                          className="hover:text-[#C0222E] hover:underline"
                        >
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 text-[13px] leading-none min-[1440px]:text-[15px] text-neutral-900 [&_.katex-display]:!my-0.5">
                      {tex.split(/,\\quad\s*/).map((part) => (
                        <MathFormula
                          key={part}
                          expression={part}
                          display
                          className="!my-0 !w-auto !p-0"
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
