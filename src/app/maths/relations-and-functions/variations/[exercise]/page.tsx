import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, TriangleAlert } from "lucide-react";
import {
  bySlug,
  exercises,
  HOME,
  slug,
  sumsOf,
  variations,
} from "@/maths/chapters/relations-and-functions";
import { Tabs, Title } from "@/maths/ui/chapter-nav";
import { Spotter } from "@/maths/ui/spotter";
import { Say, Tex } from "@/maths/ui/text";
import { Trainer } from "@/maths/ui/trainer";
import type { Picture as Spec, Show, Sum } from "@/maths/lib/types";
import { Picture } from "@/maths/visuals/picture";

/** The most telling moment of a sum, as a small picture. */
function thumb(sum: Sum, first: boolean): { spec: Spec; show?: Show } {
  const part = first ? sum.parts[0] : sum.parts.at(-1)!;
  const shows = part.steps.flatMap(({ show }) => (show ? [show] : []));
  const telling = shows.find(
    (show) =>
      show.miss ||
      show.same ||
      show.clash ||
      show.lonely ||
      show.points?.length,
  );
  return { spec: part.picture, show: telling ?? shows.at(-1) };
}

export default async function VariationPage({
  params,
}: {
  params: Promise<{ exercise: string }>;
}) {
  const { exercise: key } = await params;
  const exercise = bySlug(key);
  const list = variations.filter(({ home }) => home === exercise?.id);
  if (!exercise || !list.length) notFound();
  // Sums and examples in a mixed order, so that neighbours differ in type.
  const spots = list
    .flatMap((kind) =>
      sumsOf(kind.id).map(({ exercise: from, n }, i) => ({
        kind,
        sum: from.sums.find((sum) => sum.n === n)!,
        i,
      })),
    )
    .sort((p, q) => p.i - q.i)
    .map(({ kind, sum }) => ({
      ask:
        sum.parts[0].ask && sum.ask.length < 90
          ? `${sum.ask} ${sum.parts[0].ask}`
          : sum.ask,
      right: kind.id,
      clue: `${kind.name}: ${kind.about}`,
    }));
  return (
    <>
      <Tabs
        here={exercise.id}
        list={exercises.map(({ id, name }) => ({
          id,
          name,
          href: `${HOME}/variations/${slug(id)}`,
        }))}
      />
      <Title
        about={`The sums of ${exercise.name} look different, but there are only ${list.length} types. Learn to spot the type, and you know the way.`}
      >
        Variation sheet
      </Title>

      <section
        aria-label="Find the type"
        className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white"
      >
        <div className="hidden grid-cols-[1.25fr_1fr] gap-5 border-b-2 border-[var(--ink)] px-5 py-2.5 text-[13.5px] font-bold sm:grid">
          <span>You see this in the question</span>
          <span>Then it is this type</span>
        </div>
        <ol>
          {list.map((kind, i) => (
            <li
              key={kind.id}
              className="border-b border-[var(--line)] last:border-0"
            >
              <a
                href={`#${kind.id}`}
                className="grid grid-cols-1 gap-x-5 gap-y-1 px-4 py-3 hover:bg-[var(--blue-tint)] sm:grid-cols-[1.25fr_1fr] sm:px-5"
              >
                <span className="flex flex-wrap gap-1.5">
                  {kind.spot.map((word) => (
                    <span
                      key={word}
                      className="rounded-md bg-[#fff3c4] px-2 py-0.5 text-[14px] leading-6"
                    >
                      <Say>{word}</Say>
                    </span>
                  ))}
                </span>
                <span className="flex items-start gap-2">
                  <span className="mx-pen text-[21px] leading-7 text-[var(--red)]">
                    {i + 1}.
                  </span>
                  <span className="text-[15px] font-semibold leading-7">
                    <Say>{kind.name}</Say>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6">
        <Spotter
          list={spots}
          names={list.map(({ id, name }) => ({ id, name }))}
        />
      </div>

      {list.map((kind, i) => {
        const sums = sumsOf(kind.id);
        return (
          <section
            key={kind.id}
            id={kind.id}
            className="mx-squares mx-margin mt-8 scroll-mt-20 rounded-2xl border border-[var(--line)] pr-4 sm:pr-7"
          >
            <div className="relative py-6 sm:py-7">
              <span className="mx-pen mx-no top-6 sm:top-8">{i + 1}.</span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="mx-pen text-[28px] leading-9 text-[var(--blue)] sm:text-[32px]">
                  <Say>{kind.name}</Say>
                </h2>
                {kind.board && (
                  <span className="rounded-full bg-[var(--green-tint)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--green)]">
                    Worth extra practice
                  </span>
                )}
                {kind.extra && (
                  <span className="rounded-full bg-[#fff0d6] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--amber)]">
                    Extra, not in the board syllabus
                  </span>
                )}
              </div>
              <p className="mt-1 text-[16px] leading-7 text-[var(--soft)]">
                <Say>{kind.about}</Say>
              </p>
              <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_230px] lg:gap-7">
                <div>
                  <h3 className="text-[15px] font-bold">The way</h3>
                  <ol className="mt-1.5 grid grid-cols-1 gap-1.5">
                    {kind.plan.map((line, k) => (
                      <li
                        key={line}
                        className="flex gap-2.5 text-[15.5px] leading-7"
                      >
                        <span className="mx-pen text-[19px] text-[var(--red)]">
                          {k + 1}
                        </span>
                        <span>
                          <Say>{line}</Say>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="text-[15px] font-bold">Formulas you need</h3>
                  <div className="mt-1.5 grid grid-cols-1 gap-2">
                    {kind.tools.map((line) => (
                      <Tex
                        key={line}
                        className="rounded-lg border border-[var(--line)] bg-white px-3 py-1.5 text-[0.95em]"
                      >
                        {line}
                      </Tex>
                    ))}
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-[15px] leading-7">
                    <TriangleAlert
                      size={18}
                      className="mt-1 shrink-0 text-[var(--red)]"
                    />
                    <span>
                      <Say>{kind.trap}</Say>
                    </span>
                  </p>
                </div>
                <div
                  inert
                  className="mx-thumb self-start overflow-hidden rounded-lg border border-[var(--line)] bg-white max-lg:hidden"
                >
                  <Picture
                    {...thumb(
                      sums[0].exercise.sums.find(({ n }) => n === sums[0].n)!,
                      kind.id === "linear",
                    )}
                    controls={false}
                  />
                </div>
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-2 text-[14.5px] text-[var(--soft)]">
                In the book:
                {sums.map(({ exercise: from, n }) => (
                  <Link
                    key={`${from.id}/${n}`}
                    href={`${HOME}/sums/${slug(from.id)}/${n}`}
                    className="rounded-md border border-[var(--line)] bg-white px-2.5 py-0.5 font-semibold text-[var(--blue)] hover:border-[var(--blue)]"
                  >
                    {from.id === "examples"
                      ? "Example"
                      : from.id === "misc"
                        ? "Misc."
                        : `Ex. ${from.id}, sum`}{" "}
                    {n}
                  </Link>
                ))}
              </p>
              <div className="mt-5">
                <Trainer id={kind.id} />
              </div>
            </div>
          </section>
        );
      })}
      <Link
        href={`${HOME}/formulas/${key}`}
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-3 text-[15.5px] font-semibold text-white"
      >
        Formula sheet of this exercise <ArrowRight size={18} />
      </Link>
    </>
  );
}
