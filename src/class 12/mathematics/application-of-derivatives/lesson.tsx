import React from "react";
import Link from "next/link";
import { ClipboardList, PencilRuler } from "lucide-react";
import { makeTopics } from "../../physics/shared/lesson";
import { LessonFrame } from "../shared/frames";
import { modelLinks } from "./3d-models/links";
import { chapati, pond } from "./2d-frames/circles";
import { factory, ladder, screen } from "./2d-frames/stories";
import { experiments } from "./formulas";
import notes from "./notes";

const base = "/mathematics/application-of-derivatives";
const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors";

export { modelLinks };
export const topic = makeTopics(
  "math-c06",
  "application-of-derivatives",
  notes,
  experiments,
  modelLinks,
  {
    subjectSlug: "mathematics",
    extras: {
      "1.1": (
        <LessonFrame
          story={chapati}
          tip="Roll the chapati. Each step adds a ring as long as its edge."
        />
      ),
      "1.2": (
        <LessonFrame
          story={pond}
          tip="Press play. The radius grows evenly, but watch the area."
        />
      ),
      "1.3": (
        <LessonFrame
          story={screen}
          tip="One side shrinks, one side grows. Who wins?"
        />
      ),
      "1.5": (
        <LessonFrame
          story={ladder}
          tip="Pull the foot of the ladder and watch the top."
        />
      ),
      "1.6": (
        <LessonFrame
          story={factory}
          tip="The red line is the slope: the cost of one more unit."
        />
      ),
    },
    end: (
      <div className="flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row">
        <Link
          href={`${base}/formula-sheet`}
          className={`${button} border border-[#E5E5E5] bg-white text-black hover:border-black`}
        >
          <ClipboardList className="h-4 w-4 text-[#C0222E]" />
          View all formulas of Exercise 6.1
        </Link>
        <Link
          href={`${base}/exercises`}
          className={`${button} bg-[#C0222E] text-white hover:bg-[#a61c27]`}
        >
          <PencilRuler className="h-4 w-4 text-white" />
          Solve Exercise 6.1
        </Link>
      </div>
    ),
  },
);
