"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookOpen, ChevronDown, PencilRuler, Printer } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { findChapter, mathsChapters } from "./chapters";
import type { SheetGroup } from "./exercises";

const plain =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-semibold text-black hover:border-black";

function Group({ group, base }: { group: SheetGroup; base: string }) {
  return (
    <section className="mb-3 break-inside-avoid overflow-hidden rounded-xl border border-[#E5E5E5]">
      <h2 className="bg-[#C0222E] px-3.5 py-1.5 text-sm font-bold text-white">
        {group.title}
      </h2>
      <ul className="divide-y divide-neutral-200">
        {group.formulas.map(({ name, tex, use, studio }) => (
          <li key={name} title={use} className="px-3.5 py-2">
            <h3 className="text-[13px] font-semibold leading-4 text-neutral-600">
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
            <div className="flex flex-wrap items-center gap-x-4 leading-none text-neutral-900 [&_.katex-display]:!my-1 [&_.katex]:!text-[17px] sm:[&_.katex]:!text-[18px]">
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
  );
}

/** Tree of chapters and exercises. A click shows the formulas of one exercise. */
export function FormulaSheetView({
  chapterSlug,
  chapterName,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const wanted = useSearchParams().get("exercise");
  const chapter = findChapter(chapterSlug);
  if (!chapter) return null;
  const exercise =
    chapter.exercises.find(({ id }) => id === wanted) ?? chapter.exercises[0];
  const base = `/mathematics/${chapterSlug}`;
  const open = (event: React.MouseEvent, id: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    window.history.pushState(null, "", `?exercise=${id}`);
  };
  return (
    <div className="mx flex min-h-0 w-full flex-1 flex-col bg-white lg:flex-row print:block">
      <nav
        aria-label="Chapters and exercises"
        className="shrink-0 border-b border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 lg:w-64 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-5 print:hidden"
      >
        <p className="mb-2 hidden text-[11px] font-bold uppercase tracking-wider text-neutral-500 lg:block">
          Chapters
        </p>
        <ul className="flex gap-2 overflow-x-auto lg:block lg:space-y-1">
          {mathsChapters.map(({ slug, name, exercises }) => {
            const active = slug === chapterSlug;
            return (
              <li key={slug} className={active ? "" : "hidden lg:block"}>
                <Link
                  href={`/mathematics/${slug}/formula-sheet`}
                  aria-current={active ? "true" : undefined}
                  className={`hidden items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-bold leading-5 lg:flex ${active ? "text-black" : "text-neutral-600 hover:bg-white hover:text-black"}`}
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-[#C0222E]" />
                  <span className="flex-1">{name}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-neutral-400 ${active ? "" : "-rotate-90"}`}
                  />
                </Link>
                {active && (
                  <ul className="flex gap-2 lg:ml-[18px] lg:mt-1 lg:block lg:space-y-0.5 lg:border-l-2 lg:border-neutral-200 lg:pl-3">
                    {exercises.map(({ id, title, about }) => {
                      const here = id === exercise.id;
                      return (
                        <li key={id} className="shrink-0">
                          <a
                            href={`?exercise=${id}`}
                            onClick={(event) => open(event, id)}
                            aria-current={here ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2 text-[13px] font-semibold leading-4 transition-colors ${here ? "bg-[#C0222E] text-white" : "border border-[#E5E5E5] bg-white text-neutral-800 hover:text-[#C0222E] lg:border-0 lg:bg-transparent"}`}
                          >
                            {title}
                            <span
                              className={`mt-0.5 hidden text-[11px] font-normal lg:block ${here ? "text-white/85" : "text-neutral-500"}`}
                            >
                              {about}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="min-h-0 min-w-0 flex-1 lg:overflow-y-auto print:overflow-visible">
        <div className="mx-auto w-full max-w-[1400px] px-4 py-4 sm:px-6">
          <header className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h1 className="text-xl font-extrabold tracking-tight text-black">
              {exercise.title}
              <span className="ml-2 text-sm font-medium text-neutral-600">
                {chapterName}: {exercise.about}
              </span>
            </h1>
            <div className="flex gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className={plain}
              >
                <Printer className="h-3.5 w-3.5 text-[#C0222E]" /> Print
              </button>
              <Link
                href={`${base}/exercises?exercise=${exercise.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#a61c27]"
              >
                <PencilRuler className="h-3.5 w-3.5 text-white" /> Solve{" "}
                {exercise.title}
              </Link>
            </div>
          </header>
          <div className="gap-3 sm:columns-2 xl:columns-3 print:columns-2">
            {exercise.sheet.map((group) => (
              <Group key={group.title} group={group} base={base} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
