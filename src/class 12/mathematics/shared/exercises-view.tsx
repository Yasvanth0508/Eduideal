"use client";

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  ClipboardList,
  Eye,
  Film,
  ListChecks,
} from "lucide-react";
import Link from "next/link";
import { passage } from "../../physics/shared/lesson";
import { mathsChapters } from "./chapters";
import type { Question } from "./exercises";
import { StoryFrame } from "./frames";

const red =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C0222E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a61c27]";
const plain =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black disabled:cursor-default disabled:opacity-40";

function QuestionPage({
  question,
  title,
  count,
  go,
}: {
  question: Question;
  title: string;
  count: number;
  go: (n: number | null) => void;
}) {
  const { n, ask, options, story, steps, answer } = question;
  const [step, setStep] = useState(0);
  const [full, setFull] = useState(false);
  const [value, setValue] = useState(steps[0].at ?? story.control.initial);
  const [chosen, setChosen] = useState<number | null>(null);
  const picture = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const last = step === steps.length - 1;
  const done = full || last;
  const right = options?.findIndex((_, i) =>
    answer.startsWith(`(${"ABCD"[i]})`),
  );
  const open = (to: number) => {
    setStep(to);
    const at = steps[to].at;
    if (at !== undefined) setValue(at);
    // The new step comes to the middle of the screen.
    requestAnimationFrame(() =>
      list.current?.lastElementChild?.scrollIntoView({
        block: "center",
        behavior: "smooth",
      }),
    );
  };
  const look = (at: number) => {
    setValue(at);
    picture.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const showAll = () => {
    setFull(!full);
    const at = steps[steps.length - 1].at;
    if (!full && at !== undefined) setValue(at);
  };
  const shown = full ? steps : steps.slice(0, step + 1);
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-3">
        <button
          type="button"
          onClick={() => go(null)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-1.5 text-xs font-bold text-black transition-colors hover:bg-neutral-200/80"
        >
          <ArrowLeft className="h-4 w-4 text-[#C0222E]" /> All Questions
        </button>
        <span className="text-xs font-medium text-neutral-500">
          {title}
          <span className="mx-1.5 text-neutral-300">•</span>
          <span className="font-bold text-[#C0222E]">Question {n}</span> of{" "}
          {count}
        </span>
      </div>

      <section className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-5 sm:p-6">
        <div className="flex gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C0222E] text-sm font-bold text-white">
            {n}
          </span>
          <div className="min-w-0 flex-1 text-base font-medium leading-8 text-neutral-900 sm:text-[17px]">
            {passage(ask)}
          </div>
        </div>
        {options && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-4 sm:pl-[52px]">
            {options.map((option, i) => {
              const known = done || chosen !== null;
              const tone =
                known && i === right
                  ? "border-emerald-600 bg-emerald-50"
                  : known && i === chosen
                    ? "border-[#C0222E] bg-rose-50"
                    : "border-[#E5E5E5] bg-white";
              return (
                <button
                  key={option}
                  type="button"
                  disabled={known}
                  onClick={() => setChosen(i)}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm text-black disabled:cursor-default ${tone}`}
                >
                  <b>({"ABCD"[i]})</b> <span>{passage(option)}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* One column: question, picture, solution. */}
      <div ref={picture} className="mx-auto mt-5 max-w-2xl">
        <StoryFrame story={story} value={value} onChange={setValue} />
      </div>
      <div className="mt-8">
        <div className="min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-black">Solution</h2>
            <button
              type="button"
              onClick={showAll}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:underline"
            >
              <ListChecks className="h-4 w-4" />{" "}
              {full ? "Show step by step" : "View full solution"}
            </button>
          </div>
          <ol ref={list} className="space-y-3">
            {shown.map((item, i) => (
              <li
                key={item.title}
                className={`rounded-xl border p-4 ${!full && i === step ? "border-red-200 bg-red-50/60" : "border-[#E5E5E5] bg-white"}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C0222E] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="flex-1 text-sm font-bold text-neutral-900 sm:text-[15px]">
                    {item.title}
                  </h3>
                  {item.at !== undefined && (
                    <button
                      type="button"
                      onClick={() => look(item.at!)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-[#C0222E]"
                    >
                      <Eye className="h-3.5 w-3.5" /> See in picture
                    </button>
                  )}
                </div>
                <div className="mt-2.5 space-y-2.5 text-[15px] leading-7 text-neutral-700">
                  {passage(item.text)}
                </div>
              </li>
            ))}
          </ol>
          {done && (
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <Check className="mt-1.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div className="text-[15px] font-semibold leading-8 text-neutral-900">
                <span className="mr-1.5 text-emerald-700">Answer:</span>
                <span className="[&>p]:inline">{passage(answer)}</span>
              </div>
            </div>
          )}
          {!full && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                className={plain}
                disabled={step === 0}
                onClick={() => open(step - 1)}
              >
                Back
              </button>
              <span className="text-xs font-semibold text-neutral-500">
                Step {step + 1} of {steps.length}
              </span>
              {last ? (
                <span className="min-w-28" />
              ) : (
                <button
                  type="button"
                  className={red}
                  onClick={() => open(step + 1)}
                >
                  Next step <ArrowRight className="h-4 w-4 text-white" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <nav
        className="mt-8 flex items-center justify-between gap-3 border-t border-[#E5E5E5] pt-5"
        aria-label="Other questions"
      >
        <button
          type="button"
          className={plain}
          disabled={n === 1}
          onClick={() => go(n - 1)}
        >
          <ArrowLeft className="h-4 w-4 text-[#C0222E]" /> Question{" "}
          {Math.max(1, n - 1)}
        </button>
        <button
          type="button"
          className={done ? red : plain}
          disabled={n === count}
          onClick={() => go(n + 1)}
        >
          Question {Math.min(count, n + 1)} <ArrowRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}

/** List of all questions. A click opens the question on its own page. */
export function ExercisesView({
  chapterSlug,
  chapterName,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const search = useSearchParams();
  const chapter = mathsChapters[chapterSlug];
  const wanted = Number(search.get("question"));
  if (!chapter) return null;
  const [exercise] = chapter.exercises;
  const { questions } = exercise;
  const active = questions.find(({ n }) => n === wanted);
  // The address keeps the question, so the back button of the browser works.
  const go = (n: number | null) => {
    window.history.pushState(
      null,
      "",
      n ? `?question=${n}` : window.location.pathname,
    );
    window.scrollTo({ top: 0 });
  };
  if (active)
    return (
      <QuestionPage
        key={active.n}
        question={active}
        title={exercise.title}
        count={questions.length}
        go={go}
      />
    );
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
            {exercise.title}
          </h1>
          <p className="mt-1 text-base sm:text-lg font-normal text-neutral-800">
            {chapterName}: {exercise.about}
          </p>
        </div>
        <Link
          href={`/mathematics/${chapterSlug}/formula-sheet`}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-black hover:border-black"
        >
          <ClipboardList className="h-4 w-4 text-[#C0222E]" /> View all formulas
        </Link>
      </header>
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {questions.map(({ n, ask, story, topic }) => (
          <li key={n}>
            <a
              href={`?question=${n}`}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                event.preventDefault();
                go(n);
              }}
              className="group flex h-full flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 transition-all hover:border-black hover:shadow-md"
            >
              <span className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-[#C0222E]">
                  Question {String(n).padStart(2, "0")}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
                    {topic}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-[#C0222E]">
                    {story.model ? (
                      <Box className="h-3 w-3" />
                    ) : (
                      <Film className="h-3 w-3" />
                    )}
                    {story.model ? "3D model" : "2D frame"}
                  </span>
                </span>
              </span>
              <span className="text-[15px] leading-7 text-neutral-800">
                {passage(ask)}
              </span>
              <span className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-black transition-colors group-hover:text-[#C0222E]">
                Solve step by step{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
