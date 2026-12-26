import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  FileText,
  Lightbulb,
  Puzzle,
  Search,
  Shuffle,
  Trophy,
} from "lucide-react";
import {
  chapter,
  exercises,
  HOME,
  slug,
  variations,
} from "@/maths/chapters/relations-and-functions";
import { examples } from "@/maths/chapters/relations-and-functions/examples";
import {
  board,
  puzzles,
  slips,
} from "@/maths/chapters/relations-and-functions/extras";
import {
  rooms,
  type Room,
} from "@/maths/chapters/relations-and-functions/ideas";
import { on } from "@/maths/chapters/relations-and-functions/tools";
import type { Picture as Spec, Show } from "@/maths/lib/types";
import { Picture } from "@/maths/visuals/picture";
import { CoverPicture } from "@/maths/ui/cover";
import { Bar, Solved } from "@/maths/ui/marks";
import { requireUser } from "@/server/authorization/session";

const triangle = on([1, 2, 3], (a, b) => a <= b);
/** One picture for each part of the chapter. */
const COVERS: Record<Room["id"], { spec: Spec; show: Show }> = {
  relations: {
    spec: triangle.picture,
    show: {
      mark: triangle.at([1, 2], [2, 3]),
      good: triangle.at([1, 3]),
    },
  },
  functions: {
    spec: {
      kind: "graph",
      f: "x^2",
      name: "x²",
      domain: "R",
      codomain: "R",
      x: [-3, 3],
      y: [-1.5, 5.5],
    },
    show: { level: 4, same: [-2, 2] },
  },
  mixed: { spec: { kind: "subsets" }, show: {} },
};

const card =
  "group relative flex h-full flex-col rounded-xl border border-[var(--line)] bg-white p-4 transition-shadow hover:border-[var(--blue)] hover:shadow-[0_6px_20px_rgba(36,86,214,0.12)]";

export default async function Contents() {
  const user = await requireUser();
  const more = [
    {
      name: "Solved examples",
      about: "All 26 examples of the chapter, drawn step by step.",
      href: `${HOME}/sums/examples`,
      icon: BookOpenCheck,
      bar: (
        <Bar
          ids={examples.sums.map(({ n }) => `sum:examples/${n}`)}
          unit="examples"
        />
      ),
    },
    {
      name: "Proof puzzles",
      about: "The lines of a proof are mixed up. Put them in order.",
      href: `${HOME}/practice/proofs`,
      icon: Puzzle,
      bar: <Bar ids={puzzles.map(({ id }) => `puzzle:${id}`)} unit="proofs" />,
    },
    {
      name: "Find the slip",
      about: "A solution looks fine, but one line is wrong. Which one?",
      href: `${HOME}/practice/slips`,
      icon: Search,
      bar: <Bar ids={slips.map(({ id }) => `slip:${id}`)} unit="found" />,
    },
    {
      name: "Board corner",
      about: "MCQ, assertion and reason, long answer, case study. With marks.",
      href: `${HOME}/practice/board`,
      icon: Trophy,
      bar: <Bar ids={board.map(({ id }) => `board:${id}`)} unit="questions" />,
    },
    {
      name: "Chapter formula sheet",
      about: "Everything on one sheet for the evening before the exam.",
      href: `${HOME}/formulas/chapter`,
      icon: FileText,
      bar: null,
    },
  ];
  return (
    <>
      <section className="mx-squares overflow-hidden rounded-2xl border border-[var(--line)]">
        <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-10">
          <div>
            {/* The label on the cover of a school notebook. */}
            <div className="rounded-lg border-[3px] border-double border-[var(--red)] bg-white px-5 py-4 sm:px-7 sm:py-6">
              <h1 className="mx-pen text-[42px] leading-[1.05] sm:text-[58px]">
                {chapter.title}
              </h1>
              <dl className="mt-4 grid grid-cols-1 gap-1.5 text-[15px]">
                {[
                  ["Name", user.name],
                  ["Subject", chapter.subject],
                  ["Chapter", String(chapter.number)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-end gap-3 border-b border-dotted border-[#9fb0cd] pb-0.5"
                  >
                    <dt className="w-20 text-[13px] text-[var(--soft)]">
                      {label}
                    </dt>
                    <dd className="mx-pen text-[21px] leading-7 text-[var(--blue)]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-5 max-w-xl text-[16.5px] leading-8">
              First play with the idea. Then solve the sums of the exercise step
              by step. Then learn its variations. At the end keep the formula
              sheet.
            </p>
            <Link
              href={`${HOME}/ideas/relations`}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-3 text-[15.5px] font-semibold text-white"
            >
              Start with the first idea <ArrowRight size={18} />
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
            <CoverPicture />
          </div>
        </div>
      </section>

      {rooms.map((room, i) => {
        const exercise = exercises.find(({ id }) => id === room.exercise)!;
        const own = variations.filter(({ home }) => home === exercise.id);
        const key = slug(exercise.id);
        const stops = [
          {
            name: "Ideas",
            icon: Lightbulb,
            href: `${HOME}/ideas/${room.id}`,
            about: room.about,
            bar: (
              <Bar
                ids={room.ideas.map(({ id }) => `idea:${id}`)}
                unit="ideas"
              />
            ),
          },
          {
            name: exercise.name,
            icon: Calculator,
            href: `${HOME}/sums/${key}`,
            about: `All ${exercise.sums.length} sums, each with its picture.`,
            bar: (
              <Bar
                ids={exercise.sums.map(({ n }) => `sum:${exercise.id}/${n}`)}
                unit="sums"
              />
            ),
          },
          {
            name: "Variation sheet",
            icon: Shuffle,
            href: `${HOME}/variations/${key}`,
            about:
              "How to spot each type, its trick, and new sums without end.",
            bar: (
              <Solved ids={own.map(({ id }) => id)} unit="new sums solved" />
            ),
          },
          {
            name: "Formula sheet",
            icon: FileText,
            href: `${HOME}/formulas/${key}`,
            about: "Only what this exercise needs. Ready to print.",
            bar: null,
          },
        ];
        return (
          <section
            key={room.id}
            className="mx-squares mt-8 grid grid-cols-1 items-center gap-5 rounded-2xl border border-[var(--line)] p-4 sm:p-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8"
          >
            <div>
              <h2 className="mx-pen flex items-baseline gap-3 text-[33px]">
                <span className="text-[var(--red)]">{"ABC"[i]}.</span>
                {room.name}
              </h2>
              <div inert className="mx-thumb mt-1 max-w-[250px] max-lg:hidden">
                <Picture {...COVERS[room.id]} controls={false} />
              </div>
            </div>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {stops.map(({ name, icon: Icon, href, about, bar }, k) => (
                <li key={name}>
                  <Link href={href} className={card}>
                    <h3 className="flex items-center gap-2.5 text-[17px] font-bold">
                      <span className="mx-pen flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--red)] text-[20px] text-[var(--red)]">
                        {k + 1}
                      </span>
                      {name}
                      <Icon size={19} className="ml-auto text-[var(--blue)]" />
                    </h3>
                    <p className="mt-2 text-[14px] leading-6 text-[var(--soft)]">
                      {about}
                    </p>
                    <div className="mt-auto">{bar}</div>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <section className="mt-10">
        <h2 className="mx-pen mb-3 text-[31px]">For the whole chapter</h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {more.map(({ name, about, href, icon: Icon, bar }) => (
            <li key={name}>
              <Link href={href} className={card}>
                <Icon size={22} className="text-[var(--red)]" />
                <h3 className="mt-2.5 text-[16.5px] font-bold">{name}</h3>
                <p className="mt-1 text-[14px] leading-6 text-[var(--soft)]">
                  {about}
                </p>
                <div className="mt-auto">{bar}</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
