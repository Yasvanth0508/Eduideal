import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  bySlug,
  collections,
  HOME,
  slug,
  variation,
} from "@/maths/chapters/relations-and-functions";
import { Tabs, Title } from "@/maths/ui/chapter-nav";
import { Tick } from "@/maths/ui/marks";
import { Say } from "@/maths/ui/text";

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ exercise: string }>;
}) {
  const { exercise: key } = await params;
  const exercise = bySlug(key);
  if (!exercise) notFound();
  return (
    <>
      <Tabs
        here={exercise.id}
        list={collections.map(({ id, name }) => ({
          id,
          name,
          href: `${HOME}/sums/${slug(id)}`,
        }))}
      />
      <Title about={exercise.about}>{exercise.name}</Title>
      <ol className="mx-squares mx-margin overflow-hidden rounded-2xl border border-[var(--line)]">
        {exercise.sums.map((sum) => (
          <li
            key={sum.n}
            className="-ml-[38px] border-b border-[var(--line)] last:border-0 sm:-ml-16"
          >
            <Link
              href={`${HOME}/sums/${key}/${sum.n}`}
              className="group relative flex items-center gap-4 py-3.5 pl-[38px] pr-4 hover:bg-[#eaf0ffb3] sm:pl-16 sm:pr-6"
            >
              <span className="mx-pen mx-no !left-0 top-3">{sum.n}</span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[15.5px] leading-7">
                  <Say>{sum.ask}</Say>
                </span>
                <span className="mt-0.5 block text-[13px] text-[var(--soft)]">
                  {sum.parts.length > 1 && `${sum.parts.length} parts, `}
                  type: <Say>{variation(sum.variation).name}</Say>
                </span>
              </span>
              <Tick id={`sum:${exercise.id}/${sum.n}`} />
              <ArrowRight size={18} className="shrink-0 text-[var(--blue)]" />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
