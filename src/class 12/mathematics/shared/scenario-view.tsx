import React from "react";
import { BookOpen, Eye } from "lucide-react";
import { passage } from "../../physics/shared/lesson";
import type { Scenario } from "./exercises";
import { MathRoom } from "./math-room";

const card = "rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6";
const heading = "mb-4 text-lg font-bold text-black";
const LookButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-neutral-600 hover:text-[#C0222E]"
  >
    <Eye className="h-4 w-4" /> See in picture
  </button>
);

/** The story, above the picture. */
export function ScenarioStory({ scenario }: { scenario: Scenario }) {
  return (
    <MathRoom className="mb-6 mt-2 rounded-2xl border border-[#B9D3F0] bg-[#EDF5FD] p-5 sm:p-7">
      <h2 className="mb-3 flex items-center gap-2.5 text-lg font-bold text-black">
        <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
        {scenario.title}
      </h2>
      <div className="space-y-3 text-base leading-8 text-neutral-900 sm:text-[17px]">
        {passage(scenario.story)}
      </div>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {scenario.events.map(({ tex, meaning, color }) => (
          <li
            key={tex}
            className="flex items-center gap-4 rounded-xl bg-white px-4 py-3.5 text-base font-semibold text-neutral-900"
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white [&_.katex]:!text-white"
              style={{ backgroundColor: color }}
            >
              {passage(`$${tex}$`)}
            </span>
            {meaning}
          </li>
        ))}
      </ul>
    </MathRoom>
  );
}

/** What each term means in the story, and the answer with its numbers. */
export function ScenarioTerms({
  scenario,
  look,
}: {
  scenario: Scenario;
  /** Moves the picture to the right place. */
  look: (at: number) => void;
}) {
  return (
    <MathRoom className="mt-10 space-y-10">
      <section>
        <h2 className={heading}>What each term means in the story</h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {scenario.terms.map(({ tex, meaning, count, value, color, at }) => (
            <li
              key={tex}
              className={`${card} flex flex-col border-t-4`}
              style={{ borderTopColor: color }}
            >
              <div className="text-xl text-black">{passage(`$${tex}$`)}</div>
              <div className="mt-3 flex-1 text-base leading-7 text-neutral-800">
                {passage(meaning)}
              </div>
              <p className="mt-4 text-base font-bold" style={{ color }}>
                {count}
              </p>
              <div className="mt-2 text-lg text-black">
                {passage(`$${value}$`)}
              </div>
              <LookButton onClick={() => look(at)} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className={heading}>What we have to find</h2>
        <div className="space-y-5">
          {scenario.finds.map(({ tex, ask, steps, formula, answer, at }) => (
            <article key={tex} className={card}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <div className="shrink-0 text-2xl text-black">
                  {passage(`$${tex}$`)}
                </div>
                <div className="text-base font-medium leading-8 text-neutral-900 sm:text-[17px]">
                  {passage(ask)}
                </div>
              </div>
              <h3 className="mb-3 mt-6 text-[15px] font-bold text-black">
                Count in the story
              </h3>
              <ol className="space-y-3">
                {steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-3 text-base leading-7 text-neutral-800"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-bold text-black">
                      {i + 1}
                    </span>
                    <div className="min-w-0">{passage(step)}</div>
                  </li>
                ))}
              </ol>
              <h3 className="mb-3 mt-6 text-[15px] font-bold text-black">
                Same answer with the values of the question
              </h3>
              {passage(`$$${formula}$$`)}
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-base font-semibold leading-8 text-neutral-900">
                {passage(answer)}
              </div>
              <LookButton onClick={() => look(at)} />
            </article>
          ))}
        </div>
      </section>
    </MathRoom>
  );
}
