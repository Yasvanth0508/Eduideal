"use client";

import React, { use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  PencilRuler,
  Printer,
} from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { MathRoom } from "./math-room";
import { outlineOf } from "./books";
import type { ExerciseInfo, SheetGroup } from "./exercises";

const plain =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black";
const page = "mx w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10";

function Formula({
  item: { name, tex, use, studio },
  base,
}: {
  item: SheetGroup["formulas"][number];
  base: string;
}) {
  const parts = tex.split(/,\\quad\s*/);
  // A very long formula gets a slightly smaller size, so that it stays whole.
  const long = Math.max(...parts.map(({ length }) => length)) > 44;
  return (
    <li className="flex min-w-0 break-inside-avoid flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-7 lg:last:odd:col-span-2">
      <h3 className="text-base font-bold leading-6 text-neutral-900 sm:text-lg">
        {name}
      </h3>
      <div
        className={`my-5 flex flex-1 flex-col justify-center gap-5 overflow-x-auto overflow-y-hidden py-1 text-neutral-900 [&_.katex-display]:!my-0 ${long ? "[&_.katex]:!text-[16px] sm:[&_.katex]:!text-[24px]" : "[&_.katex]:!text-[20px] sm:[&_.katex]:!text-[26px]"}`}
      >
        {parts.map((part) => (
          <MathFormula
            key={part}
            expression={part}
            display
            className="!my-0 !p-0"
          />
        ))}
      </div>
      <p className="text-[15px] leading-6 text-neutral-600">{use}</p>
      {studio && (
        <Link
          href={`${base}/formula-studio?formula=${studio}`}
          className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#C0222E] hover:underline print:hidden"
        >
          <Calculator className="h-4 w-4" /> Try it in Formula Studio
        </Link>
      )}
    </li>
  );
}

/** All formulas of one exercise, topic by topic. */
function Sheet({
  exercise: { id, title, about, sheet },
  base,
  back,
}: {
  exercise: ExerciseInfo;
  base: string;
  back: () => void;
}) {
  return (
    <div className={page}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4 print:hidden">
        <button
          type="button"
          onClick={back}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-neutral-200/80"
        >
          <ArrowLeft className="h-4 w-4 text-[#C0222E]" /> All Exercises
        </button>
        <button type="button" onClick={() => window.print()} className={plain}>
          <Printer className="h-4 w-4 text-[#C0222E]" /> Print
        </button>
      </div>
      <header className="mb-10 sm:mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          {title} Formulas
        </h1>
        <p className="mt-2 text-lg text-neutral-800">{about}</p>
      </header>
      <MathRoom className="space-y-12 sm:space-y-16">
        {sheet.map((group, i) => (
          <section key={group.title}>
            <h2 className="mb-5 flex items-center gap-3.5 text-xl font-bold text-black sm:mb-6 sm:text-2xl">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C0222E] text-base font-bold text-white">
                {i + 1}
              </span>
              {group.title}
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
              {group.formulas.map((item) => (
                <Formula key={item.name} item={item} base={base} />
              ))}
            </ul>
          </section>
        ))}
      </MathRoom>
      <div className="mt-12 flex flex-col gap-3 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:justify-between print:hidden">
        <button type="button" onClick={back} className={plain}>
          <ArrowLeft className="h-4 w-4 text-[#C0222E]" /> All Exercises
        </button>
        <Link
          href={`${base}/exercises?exercise=${id}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C0222E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a61c27]"
        >
          <PencilRuler className="h-4 w-4 text-white" /> Solve {title}
        </Link>
      </div>
    </div>
  );
}

/** First the exercises of this chapter. A click opens the formulas of one. */
export function FormulaSheetView({
  chapterSlug,
  chapterName,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const wanted = useSearchParams().get("exercise");
  const outline = use(outlineOf(chapterSlug));
  if (!outline) return null;
  const exercise = outline.find(({ id }) => id === wanted);
  // The address keeps the exercise, so the back button of the browser works.
  const visit = (to: string) => {
    window.history.pushState(null, "", to);
    window.scrollTo({ top: 0 });
  };
  if (exercise)
    return (
      <Sheet
        exercise={exercise}
        base={`/mathematics/${chapterSlug}`}
        back={() => visit(window.location.pathname)}
      />
    );
  return (
    <div className={page}>
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          Formula Sheet
        </h1>
        <p className="mt-2 text-lg text-neutral-800">
          {chapterName}: choose an exercise
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        {outline.map(({ id, title, about }) => (
          <li key={id}>
            <a
              href={`?exercise=${id}`}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                event.preventDefault();
                visit(`?exercise=${id}`);
              }}
              className="group flex h-full items-center justify-between gap-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 transition-all hover:border-black hover:shadow-md sm:p-8"
            >
              <span>
                <span className="block text-xl font-bold text-black sm:text-2xl">
                  {title}
                </span>
                <span className="mt-1.5 block text-base leading-6 text-neutral-600">
                  {about}
                </span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-[#C0222E] transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
