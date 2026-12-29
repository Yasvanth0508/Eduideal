import React from "react";
import Link from "next/link";
import { ClipboardList, PencilRuler, Shapes } from "lucide-react";
import type { Experiment } from "../../chemistry/chemical-kinetics/formulas";
import { makeTopics, type ModelLinks } from "../../physics/shared/lesson";
import { LessonFrame, type Story } from "./frames";
import { MathRoom } from "./math-room";
import { PATTERN_CHAPTERS } from "./pattern-chapters";

const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors";

const exerciseTitle = (id: string) =>
  id === "miscellaneous" ? "Miscellaneous Exercise" : `Exercise ${id}`;

/** Topic pages of a chapter. Each topic ends with its exercises. */
export function mathsLesson({
  id,
  slug,
  notes,
  experiments,
  models,
  frames,
  exercises,
}: {
  id: string;
  slug: string;
  notes: string;
  experiments: Experiment[];
  models: ModelLinks;
  /** 2D frame of a section and one line that says what to look at. */
  frames: Record<string, [story: Story, tip: string]>;
  /** Exercises that belong to topic 1, 2, 3 … */
  exercises: string[][];
}) {
  const base = `/mathematics/${slug}`;
  const make = makeTopics(id, slug, notes, experiments, models, {
    subjectSlug: "mathematics",
    extras: Object.fromEntries(
      Object.entries(frames).map(([section, [story, tip]]) => [
        section,
        <LessonFrame key={section} story={story} tip={tip} />,
      ]),
    ),
    end: (topic) => (
      <div className="space-y-3 border-t border-neutral-200 pt-6">
        {exercises[topic - 1].map((id) => (
          <div key={id} className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`${base}/formula-sheet?exercise=${id}`}
              className={`${button} border border-[#E5E5E5] bg-white text-black hover:border-black`}
            >
              <ClipboardList className="h-4 w-4 text-[#C0222E]" />
              Formulas of {exerciseTitle(id)}
            </Link>
            {PATTERN_CHAPTERS.includes(slug) && (
              <Link
                href={`${base}/core-patterns?exercise=${id}`}
                className={`${button} border border-[#E5E5E5] bg-white text-black hover:border-black`}
              >
                <Shapes className="h-4 w-4 text-[#C0222E]" />
                Core Patterns
              </Link>
            )}
            <Link
              href={`${base}/exercises?exercise=${id}`}
              className={`${button} bg-[#C0222E] text-white hover:bg-[#a61c27]`}
            >
              <PencilRuler className="h-4 w-4 text-white" />
              Solve {exerciseTitle(id)}
            </Link>
          </div>
        ))}
      </div>
    ),
  });
  return (number: number) => {
    const Topic = make(number);
    return function MathsTopic() {
      return (
        // Tables and long formulas fit on a phone.
        <MathRoom
          still
          className="max-sm:[&_.katex-display_.katex]:!text-[15px] max-sm:[&_table]:!min-w-0 max-sm:[&_table]:!text-[13px] max-sm:[&_td]:!px-2 max-sm:[&_th]:!px-2"
        >
          <Topic />
        </MathRoom>
      );
    };
  };
}
