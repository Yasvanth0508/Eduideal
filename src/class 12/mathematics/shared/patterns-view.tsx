"use client";

import React, { use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  PencilRuler,
  Printer,
  TriangleAlert,
} from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { passage } from "../../physics/shared/lesson";
import { MathRoom } from "./math-room";
import { outlineOf } from "./books";
import type { ExerciseInfo, Pattern } from "./exercises";

const plain =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black";
const page = "mx w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10";

const heading = "text-xs font-bold uppercase tracking-wider text-neutral-500";

/** One pattern: recognise it, do the steps, see them with numbers. */
function PatternCard({
  pattern: { name, spot, rule, steps, example, answer, trap, questions },
  at,
  link,
}: {
  pattern: Pattern;
  at: number;
  /** Address of a question. */
  link: (n: number) => string;
}) {
  return (
    <section
      id={`pattern-${at}`}
      className="scroll-mt-24 break-inside-avoid rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-8"
    >
      <h2 className="flex items-start gap-3.5 text-xl font-bold leading-8 text-black sm:text-2xl sm:leading-9">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C0222E] text-base font-bold text-white">
          {at}
        </span>
        {name}
      </h2>

      <h3 className={`${heading} mt-6`}>Recognise it</h3>
      <ul className="mt-2.5 space-y-2">
        {spot.map((sign) => (
          <li
            key={sign}
            className="flex items-start gap-2.5 text-base leading-7 text-neutral-800"
          >
            <Eye className="mt-1.5 h-4 w-4 shrink-0 text-[#C0222E]" />
            <span className="min-w-0">{passage(sign)}</span>
          </li>
        ))}
      </ul>

      <h3 className={`${heading} mt-6`}>Key formula</h3>
      <div className="mt-2.5 space-y-3 overflow-x-auto overflow-y-hidden rounded-xl border border-red-200 bg-red-50/60 px-3 py-4 text-neutral-900 [&_.katex-display]:!my-0 [&_.katex]:!text-[17px] sm:[&_.katex]:!text-[23px]">
        {rule.split(/,\\quad\s*/).map((part) => (
          <MathFormula
            key={part}
            expression={part}
            display
            className="!my-0 !p-0"
          />
        ))}
      </div>

      <h3 className={`${heading} mt-6`}>Do these steps</h3>
      <div className="mt-2.5 rounded-xl border border-[#E5E5E5]">
        <div className="rounded-t-xl border-b border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 text-[15px] leading-8 text-neutral-800">
          <span className="mr-1.5 font-bold text-black">Example:</span>
          <span className="[&>p]:inline">{passage(example)}</span>
        </div>
        <ol className="divide-y divide-neutral-100">
          {steps.map(([todo, tex], i) => (
            <li
              key={todo}
              className="grid grid-cols-1 items-center gap-x-6 gap-y-2 px-4 py-3.5 sm:grid-cols-2"
            >
              <span className="flex items-start gap-3 text-base font-medium leading-7 text-neutral-900">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C0222E] text-xs font-bold text-white">
                  {i + 1}
                </span>
                {todo}
              </span>
              <span className="min-w-0 overflow-x-auto overflow-y-hidden py-1 pl-9 text-left text-neutral-900 sm:pl-0 [&_.katex]:!text-[16px] sm:[&_.katex]:!text-[18px]">
                {passage(`$\\displaystyle ${tex}$`)}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex items-start gap-2.5 rounded-b-xl border-t border-emerald-200 bg-emerald-50 px-4 py-3 text-base font-semibold leading-8 text-neutral-900">
          <Check className="mt-1.5 h-5 w-5 shrink-0 text-emerald-700" />
          <span className="min-w-0 [&>p]:inline">{passage(answer)}</span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-neutral-900">
        <TriangleAlert className="mt-1 h-5 w-5 shrink-0 text-amber-600" />
        <span className="min-w-0">
          <span className="mr-1.5 font-bold">Careful:</span>
          <span className="[&>p]:inline">{passage(trap)}</span>
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 print:hidden">
        <span className="mr-1 text-sm font-semibold text-neutral-700">
          Try it in
        </span>
        {questions.map((n) => (
          <Link
            key={n}
            href={link(n)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-sm font-semibold text-black transition-colors hover:border-[#C0222E] hover:text-[#C0222E]"
          >
            Question {n}
          </Link>
        ))}
      </div>
    </section>
  );
}

/** All patterns of one exercise. The short list on top is for quick revision. */
function Patterns({
  exercise: { id, title, about, patterns = [] },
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
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          {title} Core Patterns
        </h1>
        <p className="mt-2 text-lg text-neutral-800">{about}</p>
      </header>
      <nav
        aria-label="Patterns at a glance"
        className="mb-10 rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 sm:p-6"
      >
        <h2 className="mb-3 text-lg font-bold text-black">
          {patterns.length} patterns solve all questions of this exercise
        </h2>
        <ol className="space-y-2">
          {patterns.map(({ name, questions }, i) => (
            <li key={name}>
              <a
                href={`#pattern-${i + 1}`}
                className="group flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-base font-semibold leading-6 text-black transition-colors hover:border-black"
              >
                <span className="w-5 shrink-0 font-bold text-[#C0222E]">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">{name}</span>
                <span className="shrink-0 text-sm font-medium text-neutral-500">
                  Q {questions.join(", ")}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <MathRoom className="space-y-6 sm:space-y-8">
        {patterns.map((pattern, i) => (
          <PatternCard
            key={pattern.name}
            pattern={pattern}
            at={i + 1}
            link={(n) => `${base}/exercises?exercise=${id}&question=${n}`}
          />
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

/** First the exercises of this chapter. A click opens the patterns of one. */
export function PatternsView({
  chapterSlug,
  chapterName,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const wanted = useSearchParams().get("exercise");
  const outline = use(outlineOf(chapterSlug));
  if (!outline) return null;
  const exercises = outline.filter(({ patterns }) => patterns);
  const exercise = exercises.find(({ id }) => id === wanted);
  // The address keeps the exercise, so the back button of the browser works.
  const visit = (to: string) => {
    window.history.pushState(null, "", to);
    window.scrollTo({ top: 0 });
  };
  if (exercise)
    return (
      <Patterns
        exercise={exercise}
        base={`/mathematics/${chapterSlug}`}
        back={() => visit(window.location.pathname)}
      />
    );
  return (
    <div className={page}>
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          Core Patterns
        </h1>
        <p className="mt-2 text-lg text-neutral-800">
          {chapterName}: recognise the pattern, do the steps, get the answer
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        {exercises.map(({ id, title, about, patterns = [], count }) => (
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
                <span className="mt-3 block text-sm font-semibold text-[#C0222E]">
                  {patterns.length} patterns for {count} questions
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
