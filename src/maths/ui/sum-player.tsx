"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Lightbulb,
  Shuffle,
  TriangleAlert,
} from "lucide-react";
import { finish } from "../lib/progress";
import type { Flag, Part, Sum, Truth } from "../lib/types";
import { Picture } from "../visuals/picture";
import { FlagInput, flagsOf, Lamps } from "./flags";
import { Say, Tex } from "./text";

/** Steps, answer and exam copy of one part. */
function PartPlayer({
  part,
  onEnd,
  options,
  last,
  next,
}: {
  part: Part;
  onEnd: () => void;
  options?: string[];
  last: boolean;
  next: () => void;
}) {
  const [step, setStep] = useState(-1);
  const [guess, setGuess] = useState<Truth>({});
  const [chosen, setChosen] = useState<number | null>(null);
  const [exam, setExam] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const { steps, truth, answer } = part;
  const ended = step === steps.length - 1;
  const now = step < 0 ? undefined : steps[step];
  const settled = useMemo(
    () =>
      steps.slice(0, step + 1).flatMap((item): Flag[] => item.settles ?? []),
    [steps, step],
  );
  // The picture keeps its last state when a step has none of its own.
  const show = now?.show ?? {};
  const go = (to: number) => {
    setStep(to);
    if (to === steps.length - 1) onEnd();
    // On a phone the picture should stay in view.
    if (window.innerWidth < 1024)
      top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  const right = options?.findIndex((_, i) =>
    answer.startsWith(`(${"ABCD"[i]})`),
  );
  const guessed = truth
    ? flagsOf(truth).filter((flag) => guess[flag] === truth[flag]).length
    : 0;
  const asked = truth
    ? flagsOf(truth).filter((flag) => guess[flag] !== undefined).length
    : 0;

  return (
    <div
      ref={top}
      className="grid scroll-mt-20 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-8"
    >
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
          <Picture spec={part.picture} show={show} />
        </div>
        <p
          aria-live="polite"
          className="mx-pen mt-1 min-h-8 px-2 text-center text-[21px] text-[var(--red)]"
        >
          {show.note}
        </p>
        {truth && <Lamps truth={truth} settled={settled} />}
      </div>

      <div className="min-w-0">
        {step < 0 ? (
          <div className="rounded-xl border border-[var(--line)] bg-white p-4 sm:p-5">
            <h2 className="mx-pen text-[24px] text-[var(--blue)]">
              First your guess
            </h2>
            <p className="mb-3 text-[14.5px] text-[var(--soft)]">
              {options
                ? "Which option do you think is right?"
                : truth
                  ? "Look at the picture. What do you think?"
                  : "Look at the picture. Have an idea in mind, then compare."}
            </p>
            {options ? (
              <div className="grid grid-cols-1 gap-2">
                {options.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={chosen === i}
                    onClick={() => setChosen(i)}
                    className={`flex items-start gap-3 rounded-lg border-2 px-3 py-2 text-left text-[15px] ${chosen === i ? "border-[var(--blue)] bg-[var(--blue-tint)]" : "border-[var(--line)]"}`}
                  >
                    <b>({"ABCD"[i]})</b>
                    <span>
                      <Say>{option}</Say>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              truth && (
                <FlagInput
                  truth={truth}
                  value={guess}
                  onChange={setGuess}
                  checked={false}
                />
              )
            )}
            <button
              type="button"
              onClick={() => go(0)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-2.5 text-[15px] font-semibold text-white"
            >
              Solve it step by step <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <ol className="mx-squares rounded-xl border border-[var(--line)] px-4 py-4 sm:px-5">
            {steps.slice(0, step + 1).map((item, i) => (
              <li
                key={i}
                className={`mx-rise pb-4 last:pb-1 ${i < step ? "max-lg:hidden" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  className="flex w-full items-baseline gap-2.5 text-left"
                >
                  <span
                    className={`mx-pen text-[22px] ${i === step ? "text-[var(--red)]" : "text-[var(--soft)]"}`}
                  >
                    {i + 1}.
                  </span>
                  <h2 className="mx-pen text-[23px] leading-7 text-[var(--blue)]">
                    {item.title}
                  </h2>
                </button>
                <div className="pl-7">
                  <p className="text-[15.5px] leading-7">
                    <Say>{item.say}</Say>
                  </p>
                  {item.math?.map((line) => (
                    <Tex key={line} className="mt-1.5 text-[1.02em]">
                      {line}
                    </Tex>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}

        {step >= 0 && (
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white px-3.5 py-2.5 text-[14.5px] font-semibold"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <span className="flex gap-1.5" aria-hidden>
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`size-2 rounded-full ${i <= step ? "bg-[var(--blue)]" : "bg-[#cfdaec]"}`}
                />
              ))}
            </span>
            {ended ? (
              <span className="min-w-28" />
            ) : (
              <button
                type="button"
                onClick={() => go(step + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-4 py-2.5 text-[14.5px] font-semibold text-white"
              >
                Next step <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}

        {ended && (
          <div className="mx-rise mt-4">
            <div className="border-b-4 border-double border-[var(--green)] pb-2">
              <p className="text-[17px] font-semibold leading-7">
                <span className="mx-pen mr-2 text-[22px] text-[var(--green)]">
                  Answer
                </span>
                <Say>{answer}</Say>
              </p>
            </div>
            {options && chosen !== null && right !== undefined && (
              <p
                className={`mt-2 text-[14.5px] font-semibold ${chosen === right ? "text-[var(--green)]" : "text-[var(--red)]"}`}
              >
                {chosen === right
                  ? "Your guess was right."
                  : `Your guess was (${"ABCD"[chosen]}). Look at the steps once more.`}
              </p>
            )}
            {asked > 0 && (
              <p className="mt-2 text-[14.5px] font-semibold text-[var(--soft)]">
                Your guess: {guessed} of {flagsOf(truth!).length} right.
              </p>
            )}
            <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)] bg-white">
              <button
                type="button"
                aria-expanded={exam}
                onClick={() => setExam(!exam)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[15.5px] font-semibold"
              >
                Write this in the exam
                <ChevronDown size={18} className={exam ? "rotate-180" : ""} />
              </button>
              {exam && (
                <ol className="mx-squares mx-margin border-t border-[var(--line)] py-3 pr-4">
                  {part.exam.map((line) => (
                    <li key={line} className="py-1 text-[15.5px] leading-8">
                      <Say>{line}</Say>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            {!last && (
              <button
                type="button"
                onClick={next}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-2.5 text-[15px] font-semibold text-white"
              >
                Next part <ArrowRight size={17} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function SumPlayer({
  sum,
  id,
  before,
  after,
  variation,
}: {
  sum: Sum;
  /** Name in the progress list, for example "sum:1.1/5". */
  id: string;
  before?: string;
  after?: { href: string; name: string };
  variation: { name: string; href: string };
}) {
  const [at, setAt] = useState(0);
  const [ended, setEnded] = useState<number[]>([]);
  const { parts } = sum;
  const all = ended.length === parts.length;
  useEffect(() => {
    if (all) finish(id);
  }, [all, id]);
  const open = (to: number) => {
    setAt(to);
    document
      .getElementById("parts")
      ?.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  return (
    <div>
      <section className="mx-squares mx-margin overflow-hidden rounded-xl border border-[var(--line)] pr-4 sm:pr-6">
        <div className="relative py-4 sm:py-5">
          <span className="mx-pen mx-no top-4 sm:top-5">{sum.n}.</span>
          <h1 className="mx-ask text-[16.5px] font-medium leading-8 sm:text-[17.5px]">
            <Say>{sum.ask}</Say>
          </h1>
        </div>
      </section>
      <p className="mt-3 flex items-start gap-2.5 rounded-xl bg-[#fff7d6] px-4 py-3 text-[15px] leading-7">
        <Lightbulb size={19} className="mt-1 shrink-0 text-[var(--amber)]" />
        <span>
          <b>Easiest way: </b>
          <Say>{sum.key}</Say>
        </span>
      </p>

      <div id="parts" className="mt-5 scroll-mt-20">
        {parts.length > 1 && (
          <div
            className="mb-4 flex gap-1.5 overflow-x-auto pb-1"
            role="group"
            aria-label="Parts of the sum"
          >
            {parts.map((part, i) => (
              <button
                key={part.id}
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg border-2 px-3.5 py-1.5 text-[14.5px] font-semibold ${i === at ? "border-[var(--blue)] bg-[var(--blue-tint)] text-[var(--blue)]" : "border-[var(--line)] bg-white text-[var(--soft)]"}`}
              >
                {part.id}
                {ended.includes(i) && (
                  <Check size={15} className="text-[var(--green)]" />
                )}
              </button>
            ))}
          </div>
        )}
        {parts[at].ask && (
          <p className="mb-4 text-[16.5px] leading-8">
            <Say>{parts[at].ask}</Say>
          </p>
        )}
        <PartPlayer
          key={at}
          part={parts[at]}
          options={sum.options}
          onEnd={() =>
            setEnded((list) => (list.includes(at) ? list : [...list, at]))
          }
          last={at === parts.length - 1}
          next={() => open(at + 1)}
        />
      </div>

      {sum.trap && (
        <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-[var(--red-tint)] px-4 py-3 text-[15px] leading-7">
          <TriangleAlert
            size={19}
            className="mt-1 shrink-0 text-[var(--red)]"
          />
          <span>
            <b>Careful: </b>
            <Say>{sum.trap}</Say>
          </span>
        </p>
      )}
      <Link
        href={variation.href}
        className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-[15px] hover:border-[var(--blue)]"
      >
        <span className="flex items-center gap-2.5">
          <Shuffle size={19} className="shrink-0 text-[var(--blue)]" />
          <span>
            Variation: <b>{variation.name}</b>. See the trick and practise with
            new numbers.
          </span>
        </span>
        <ArrowRight size={18} className="shrink-0 text-[var(--blue)]" />
      </Link>
      <nav
        className="mt-6 flex items-center justify-between gap-3"
        aria-label="Other sums"
      >
        {before ? (
          <Link
            href={before}
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)]"
          >
            <ArrowLeft size={17} /> Sum before
          </Link>
        ) : (
          <span />
        )}
        {after && (
          <Link
            href={after.href}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--blue)] px-4 py-2 text-[15px] font-semibold text-[var(--blue)]"
          >
            {after.name} <ArrowRight size={17} />
          </Link>
        )}
      </nav>
    </div>
  );
}
