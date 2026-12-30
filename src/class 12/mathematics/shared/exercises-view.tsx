"use client";

import React, { use, useRef, useState } from "react";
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
  Shapes,
} from "lucide-react";
import Link from "next/link";
import { MathFormula } from "@/components/ui/math-formula";
import { passage } from "../../physics/shared/lesson";
import { exerciseOf, outlineOf } from "./books";
import {
  partsOf,
  type Detail,
  type Exercise,
  type Part,
  type Question,
} from "./exercises";
import { MathRoom } from "./math-room";
import { StoryFrame } from "./frames";
import { ScenarioStory, ScenarioTerms } from "./scenario-view";

const red =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C0222E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a61c27]";
const plain =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black disabled:cursor-default disabled:opacity-40";

const small =
  "inline-flex items-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-black hover:border-black";

/** Row of buttons where one is chosen. */
function Tabs<T>({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: [value: T, name: React.ReactNode][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map(([item, name], i) => (
        <button
          key={i}
          type="button"
          aria-pressed={item === value}
          onClick={() => onChange(item)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors ${item === value ? "border-[#C0222E] bg-[#C0222E] text-white" : "border-[#E5E5E5] bg-white text-black hover:border-black"}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

/** Formulas and letters of a detailed solution. */
function Basics({ formulas, letters }: Detail) {
  return (
    <div className="mb-4 space-y-4">
      <section className="rounded-xl border border-[#E5E5E5] bg-white p-4 sm:p-5">
        <h3 className="mb-3 text-[15px] font-bold text-black">
          Formulas we use
        </h3>
        <ul className="space-y-3">
          {formulas.map(([tex, say]) => (
            <li key={tex} className="rounded-lg bg-[#FAFAFA] px-3 py-3">
              <div className="space-y-2.5 overflow-x-auto overflow-y-hidden py-1 text-neutral-900 [&_.katex-display]:!my-0 [&_.katex]:!text-[15px] sm:[&_.katex]:!text-[19px]">
                {tex.split(/,\\quad\s*/).map((piece) => (
                  <MathFormula
                    key={piece}
                    expression={piece}
                    display
                    className="!my-0 !p-0"
                  />
                ))}
              </div>
              <p className="mt-2 text-center text-sm leading-6 text-neutral-600">
                {say}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-xl border border-[#E5E5E5] bg-white p-4 sm:p-5">
        <h3 className="mb-2 text-[15px] font-bold text-black">
          What each letter means
        </h3>
        <dl className="divide-y divide-neutral-100">
          {letters.map(([tex, meaning]) => (
            <div
              key={tex}
              className="flex flex-col gap-x-4 py-2 text-[15px] leading-7 sm:flex-row"
            >
              <dt className="shrink-0 text-neutral-900 sm:w-44">
                {passage(`$\\displaystyle ${tex}$`)}
              </dt>
              <dd className="min-w-0 text-neutral-700">{passage(meaning)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

/** Picture and solution of one sum, or of one part of it. */
function PartView({
  part,
  deep,
  setDeep,
  onDone,
  next,
}: {
  part: Part;
  /** Shows the detailed solution. */
  deep: boolean;
  setDeep: (deep: boolean) => void;
  onDone: () => void;
  /** Opens the next part. */
  next?: { label: string; open: () => void };
}) {
  const { story, solid, ways, answer, label, ask, scenario } = part;
  const [wayAt, setWay] = useState(0);
  const { idea, detail } = ways[wayAt];
  const stepsOf = (to: number, deeper: boolean) =>
    (deeper && ways[to].detail?.steps) || ways[to].steps;
  const steps = stepsOf(wayAt, deep);
  const [step, setStep] = useState(0);
  const [full, setFull] = useState(false);
  const [space, setSpace] = useState(false);
  // A story begins at its beginning.
  const [value, setValue] = useState(
    (scenario ? undefined : steps[0].at) ?? story.control.initial,
  );
  const picture = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const last = step === steps.length - 1;
  const done = full || last;
  /** A model may have its own slider. Then both sliders move together. */
  const place = (at: number, model = space) => {
    if (!model || !solid || solid.control === story.control) return at;
    const [from, to] = [story.control, solid.control];
    const part = (at - from.min) / (from.max - from.min);
    return to.min + part * (to.max - to.min);
  };
  const show = (at?: number) => at !== undefined && setValue(place(at));
  const open = (to: number) => {
    setStep(to);
    show(steps[to].at);
    if (to === steps.length - 1) onDone();
    // The new step comes to the middle of the screen.
    requestAnimationFrame(() =>
      list.current?.lastElementChild?.scrollIntoView({
        block: "center",
        behavior: "smooth",
      }),
    );
  };
  const choose = (to: number) => {
    setWay(to);
    setStep(0);
    show(stepsOf(to, deep)[0].at);
  };
  const change = (to: boolean) => {
    setDeep(to);
    setStep(0);
    show(stepsOf(wayAt, to)[0].at);
  };
  const look = (at: number) => {
    setValue(place(at));
    picture.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const showAll = () => {
    setFull(!full);
    if (full) return;
    show(steps[steps.length - 1].at);
    onDone();
  };
  const shown = full ? steps : steps.slice(0, step + 1);
  return (
    <>
      {label && ask && (
        <MathRoom className="mt-4 text-center text-lg font-semibold leading-9 text-neutral-900">
          {passage(ask)}
        </MathRoom>
      )}
      {scenario && <ScenarioStory scenario={scenario} />}
      <div
        ref={picture}
        className={`-mx-2 mt-4 sm:mx-auto ${story.plain && !space ? "max-w-4xl" : "max-w-2xl"}`}
      >
        {solid && (
          <div className="mb-3 flex justify-center">
            <Tabs
              label="Picture"
              value={space}
              onChange={(to) => {
                setSpace(to);
                if (solid.control !== story.control)
                  setValue(place(steps[step].at ?? story.control.initial, to));
              }}
              items={[
                [
                  false,
                  <React.Fragment key="2d">
                    <Film className="h-3.5 w-3.5" /> 2D frame
                  </React.Fragment>,
                ],
                [
                  true,
                  <React.Fragment key="3d">
                    <Box className="h-3.5 w-3.5" /> 3D model
                  </React.Fragment>,
                ],
              ]}
            />
          </div>
        )}
        <StoryFrame
          key={String(space)}
          story={space && solid ? solid : story}
          value={value}
          onChange={setValue}
        />
      </div>
      {scenario && <ScenarioTerms scenario={scenario} look={look} />}
      <MathRoom className={scenario ? "mt-10" : "mt-8"}>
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
        {ways.length > 1 && (
          <Tabs
            label="Approaches"
            value={wayAt}
            onChange={choose}
            items={ways.map((w, i) => [i, `Approach ${i + 1}: ${w.name}`])}
          />
        )}
        {detail && (
          <div
            role="group"
            aria-label="Type of solution"
            className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1"
          >
            {(
              [
                [false, "Short solution", "For quick reading"],
                [true, "Detailed solution", "Every small step"],
              ] as const
            ).map(([kind, name, about]) => (
              <button
                key={name}
                type="button"
                aria-pressed={kind === deep}
                onClick={() => change(kind)}
                className={`cursor-pointer rounded-lg px-2 py-2.5 text-center transition-colors ${kind === deep ? "bg-white text-[#C0222E] shadow-sm" : "text-neutral-700 hover:bg-white/60"}`}
              >
                <span className="block text-sm font-bold">{name}</span>
                <span className="block text-xs text-neutral-600">{about}</span>
              </button>
            ))}
          </div>
        )}
        <div className="mb-4 mt-3 border-l-4 border-[#C0222E] pl-3 text-[15px] leading-7 text-neutral-700">
          {passage(idea)}
        </div>
        {deep && detail && <Basics {...detail} />}
        <ol ref={list} className="space-y-3">
          {shown.map((item, i) => (
            <li
              key={`${wayAt}-${deep}-${i}`}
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
              <div className="mt-2.5 space-y-2.5 text-[15px] leading-7 text-neutral-700 [&_table]:!min-w-0 max-sm:[&_.katex-display_.katex]:!text-[15px] max-sm:[&_.overflow-x-auto]:!px-2 max-sm:[&_table]:!text-[13px] max-sm:[&_td]:!px-2 max-sm:[&_th]:!px-2">
                {passage(item.text)}
              </div>
            </li>
          ))}
        </ol>
        {done && (
          <div className="mt-3 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <Check className="mt-1.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="min-w-0 text-[15px] font-semibold leading-8 text-neutral-900">
              <span className="mr-1.5 text-emerald-700">Answer:</span>
              <span className="[&>p]:inline">{passage(answer)}</span>
            </div>
          </div>
        )}
        {done && next && (
          <div className="mt-4 flex justify-end">
            <button type="button" className={red} onClick={next.open}>
              Part {next.label} <ArrowRight className="h-4 w-4 text-white" />
            </button>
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
      </MathRoom>
    </>
  );
}

function QuestionPage({
  question,
  title,
  count,
  deep,
  setDeep,
  patterns,
  go,
}: {
  /** Core patterns that solve this question. */
  patterns: { name: string; href: string }[];
  deep: boolean;
  setDeep: (deep: boolean) => void;
  question: Question;
  title: string;
  count: number;
  go: (n: number | null) => void;
}) {
  const { n, ask, options } = question;
  const parts = partsOf(question);
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const part = parts[at];
  const right = options?.map((_, i) => part.answer.includes(`(${"ABCD"[i]})`));
  const openPart = (to: number) => {
    setAt(to);
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  const following = parts[at + 1];
  return (
    <div className="mx w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-3">
        <button
          type="button"
          onClick={() => go(null)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-1.5 text-xs font-bold text-black transition-colors hover:bg-neutral-200/80"
        >
          <ArrowLeft className="h-4 w-4 text-[#C0222E]" /> All Questions
        </button>
        <span className="text-right text-xs font-medium text-neutral-500">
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
          <MathRoom className="min-w-0 flex-1 space-y-2 text-base font-medium leading-8 text-neutral-900 max-sm:[&_.katex-display_.katex]:!text-[14px] [&_table]:!min-w-0 max-sm:[&_table]:!text-[12px] max-sm:[&_td]:!px-1.5 max-sm:[&_th]:!px-1.5 sm:text-[17px]">
            {passage(ask)}
          </MathRoom>
        </div>
        {options && (
          <MathRoom className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:pl-[52px] lg:grid-cols-4">
            {options.map((option, i) => {
              const known = done || chosen !== null;
              const tone =
                known && right?.[i]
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
          </MathRoom>
        )}
        {patterns.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E5E5E5] pt-3.5 sm:ml-[52px]">
            <span className="text-xs font-semibold text-neutral-600">
              Core pattern:
            </span>
            {patterns.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-[#C0222E] hover:border-[#C0222E]"
              >
                <Shapes className="h-3.5 w-3.5" /> {name}
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* One column: question, picture, solution. */}
      <div ref={top} className="scroll-mt-20 pt-5">
        {parts.length > 1 && (
          <div className="flex justify-center">
            <Tabs
              label="Parts of the question"
              value={at}
              onChange={setAt}
              items={parts.map((p, i) => [i, p.label])}
            />
          </div>
        )}
        <PartView
          key={at}
          part={part}
          deep={deep}
          setDeep={setDeep}
          onDone={() => setDone(true)}
          next={
            following && {
              label: following.label ?? "",
              open: () => openPart(at + 1),
            }
          }
        />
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
          className={plain}
          disabled={n === count}
          onClick={() => go(n + 1)}
        >
          Question {Math.min(count, n + 1)}{" "}
          <ArrowRight className="h-4 w-4 text-[#C0222E]" />
        </button>
      </nav>
    </div>
  );
}

/** All exercises of a chapter. A click opens a question on its own page. */
export function ExercisesView({
  chapterSlug,
}: {
  chapterSlug: string;
  chapterName: string;
}) {
  const search = useSearchParams();
  // The chosen type of solution stays for the next questions.
  const [deep, setDeep] = useState(false);
  const outline = use(outlineOf(chapterSlug));
  const wantedId = search.get("exercise");
  const info = outline?.find(({ id }) => id === wantedId) ?? outline?.[0];
  const exercise: Exercise | null = use(
    exerciseOf(chapterSlug, info?.id ?? ""),
  );
  if (!outline || !exercise) return null;
  const { id, questions } = exercise;
  const wanted = Number(search.get("question"));
  const active = questions.find(({ n }) => n === wanted);
  const patternPage = `/mathematics/${chapterSlug}/core-patterns?exercise=${id}`;
  const address = (n: number | null) =>
    `?exercise=${id}${n ? `&question=${n}` : ""}`;
  // The address keeps the question, so the back button of the browser works.
  const visit = (to: string) => {
    window.history.pushState(null, "", to);
    window.scrollTo({ top: 0 });
  };
  if (active)
    return (
      <QuestionPage
        key={`${id}-${active.n}`}
        question={active}
        title={exercise.title}
        count={questions.length}
        deep={deep}
        setDeep={setDeep}
        patterns={(exercise.patterns ?? []).flatMap(
          ({ name, questions: list }, i) =>
            list.includes(active.n)
              ? [{ name, href: `${patternPage}#pattern-${i + 1}` }]
              : [],
        )}
        go={(n) => visit(address(n))}
      />
    );
  return (
    <div className="mx w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
            {exercise.title}
          </h1>
          <p className="mt-1 text-base sm:text-lg font-normal text-neutral-800">
            {exercise.about}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {exercise.patterns && (
            <Link href={patternPage} className={small}>
              <Shapes className="h-4 w-4 text-[#C0222E]" /> Core patterns
            </Link>
          )}
          <Link
            href={`/mathematics/${chapterSlug}/formula-sheet?exercise=${id}`}
            className={small}
          >
            <ClipboardList className="h-4 w-4 text-[#C0222E]" /> View all
            formulas
          </Link>
        </div>
      </header>
      <div className="mb-6">
        <Tabs
          label="Exercises"
          value={id}
          onChange={(to) => visit(`?exercise=${to}`)}
          items={outline.map((e) => [e.id, e.title])}
        />
      </div>
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {questions.map((question) => {
          const { n, ask, topic } = question;
          const parts = partsOf(question);
          return (
            <li key={n}>
              <a
                href={address(n)}
                onClick={(event) => {
                  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                  event.preventDefault();
                  visit(address(n));
                }}
                className="group flex h-full flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 transition-all hover:border-black hover:shadow-md"
              >
                <span className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#C0222E]">
                    Question {String(n).padStart(2, "0")}
                  </span>
                  <span className="flex flex-wrap items-center justify-end gap-1.5">
                    <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
                      {topic}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-[#C0222E]">
                      <Film className="h-3 w-3" /> 2D
                      {parts.some(({ solid }) => solid) && (
                        <>
                          <Box className="ml-1 h-3 w-3" /> 3D
                        </>
                      )}
                    </span>
                  </span>
                </span>
                <span className="space-y-1.5 text-[15px] leading-7 text-neutral-800">
                  {passage(ask)}
                  {parts.length > 1 && (
                    <span className="flex flex-wrap gap-x-5 gap-y-1">
                      {parts.map((part) => (
                        <span key={part.label} className="flex gap-1.5">
                          {part.label} {passage(part.ask ?? "")}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
                <span className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-black transition-colors group-hover:text-[#C0222E]">
                  Solve step by step{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
