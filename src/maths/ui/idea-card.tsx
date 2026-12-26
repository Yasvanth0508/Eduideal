"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Hand, X } from "lucide-react";
import type { Idea } from "../chapters/relations-and-functions/ideas";
import { finish, useProgress } from "../lib/progress";
import { Lab } from "../visuals/labs";
import { Say, Tex } from "./text";

/** One idea: words on the left, something to play with on the right. */
export function IdeaCard({
  idea,
  no,
  examples,
}: {
  idea: Idea;
  no: number;
  examples: { n: number; href: string }[];
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const progress = useProgress();
  const { check } = idea;
  const right = chosen === check.right;
  const done = progress.done.includes(`idea:${idea.id}`);
  return (
    <section
      id={idea.id}
      className="mx-squares mx-margin scroll-mt-32 rounded-2xl border border-[var(--line)] pr-4 sm:pr-7"
    >
      <div className="relative py-6 sm:py-8">
        <span className="mx-pen mx-no top-6 sm:top-9">{no}.</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="mx-pen text-[29px] leading-9 text-[var(--blue)] sm:text-[33px]">
            {idea.title}
          </h2>
          {idea.extra && (
            <span className="rounded-full bg-[#fff0d6] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--amber)]">
              Extra, not in the board syllabus
            </span>
          )}
          {done && (
            <Check
              size={20}
              className="text-[var(--green)]"
              aria-label="Done"
            />
          )}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-9">
          <div className="min-w-0">
            <p className="border-l-4 border-[var(--marker)] pl-3.5 text-[16px] leading-7 text-[var(--soft)]">
              {idea.hook}
            </p>
            {idea.say.map((line) => (
              <p key={line} className="mt-3.5 text-[16px] leading-8">
                <Say>{line}</Say>
              </p>
            ))}
            <div className="mt-4 rounded-xl border-2 border-[var(--blue)] bg-white px-4 py-3">
              <Tex>{idea.tex}</Tex>
            </div>
            {examples.length > 0 && (
              <p className="mt-3.5 flex flex-wrap items-center gap-2 text-[14.5px] text-[var(--soft)]">
                Solved examples:
                {examples.map(({ n, href }) => (
                  <Link
                    key={n}
                    href={href}
                    className="rounded-md border border-[var(--line)] bg-white px-2.5 py-0.5 font-semibold text-[var(--blue)] hover:border-[var(--blue)]"
                  >
                    {n}
                  </Link>
                ))}
              </p>
            )}
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <p className="mb-2 flex items-start gap-2 text-[15px] font-semibold leading-6">
              <Hand size={18} className="mt-0.5 shrink-0 text-[var(--blue)]" />
              <span>
                <Say>{idea.play}</Say>
              </span>
            </p>
            <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
              <Lab name={idea.lab} />
            </div>
          </div>
          <div className="self-start rounded-xl border border-dashed border-[#a9bbd9] bg-white/80 p-4">
            <p className="text-[16px] font-semibold leading-7">
              <Say>{check.ask}</Say>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {check.options.map((option, i) => {
                const on = chosen === i;
                const good = on && i === check.right;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setChosen(i);
                      if (i === check.right) finish(`idea:${idea.id}`);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border-2 px-3.5 py-1.5 text-left text-[15px] ${good ? "border-[var(--green)] bg-[var(--green-tint)]" : on ? "border-[var(--red)] bg-[var(--red-tint)]" : "border-[var(--line)] bg-white hover:border-[var(--blue)]"}`}
                  >
                    {on &&
                      (good ? (
                        <Check
                          size={16}
                          className="shrink-0 text-[var(--green)]"
                        />
                      ) : (
                        <X size={16} className="shrink-0 text-[var(--red)]" />
                      ))}
                    <span>
                      <Say>{option}</Say>
                    </span>
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <p
                aria-live="polite"
                className={`mt-2.5 text-[15px] leading-7 ${right ? "text-[var(--green)]" : "text-[var(--ink)]"}`}
              >
                {right ? "Right. " : "Not this one. "}
                <Say>{check.why}</Say>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
