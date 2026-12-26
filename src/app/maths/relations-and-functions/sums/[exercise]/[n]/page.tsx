import Link from "next/link";
import { notFound } from "next/navigation";
import {
  bySlug,
  HOME,
  slug,
  variation,
} from "@/maths/chapters/relations-and-functions";
import { Tick } from "@/maths/ui/marks";
import { SumPlayer } from "@/maths/ui/sum-player";

export default async function SumPage({
  params,
}: {
  params: Promise<{ exercise: string; n: string }>;
}) {
  const { exercise: key, n } = await params;
  const exercise = bySlug(key);
  const at = exercise?.sums.findIndex((sum) => String(sum.n) === n) ?? -1;
  if (!exercise || at < 0) notFound();
  const sum = exercise.sums[at];
  const base = `${HOME}/sums/${key}`;
  const kind = variation(sum.variation);
  return (
    <>
      <nav
        aria-label="Sums of this exercise"
        className="mb-5 flex items-center gap-3"
      >
        <Link
          href={base}
          className="mx-pen shrink-0 text-[23px] text-[var(--blue)] hover:underline"
        >
          {exercise.name}
        </Link>
        <ol className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {exercise.sums.map((item) => (
            <li key={item.n}>
              <Link
                href={`${base}/${item.n}`}
                aria-current={item.n === sum.n ? "page" : undefined}
                aria-label={`Sum ${item.n}`}
                className={`relative flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-[13.5px] font-semibold ${item.n === sum.n ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-white text-[var(--soft)] hover:border-[var(--blue)]"}`}
              >
                {item.n}
                <span className="absolute -right-1 -top-1.5 rounded-full bg-white">
                  <Tick id={`sum:${exercise.id}/${item.n}`} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <SumPlayer
        key={`${key}/${n}`}
        sum={sum}
        id={`sum:${exercise.id}/${sum.n}`}
        before={at > 0 ? `${base}/${exercise.sums[at - 1].n}` : undefined}
        after={
          at < exercise.sums.length - 1
            ? { href: `${base}/${exercise.sums[at + 1].n}`, name: "Next sum" }
            : exercise.id === "examples"
              ? { href: HOME, name: "Contents" }
              : { href: `${HOME}/variations/${key}`, name: "Variation sheet" }
        }
        variation={{
          name: kind.name,
          href: `${HOME}/variations/${slug(kind.home)}#${kind.id}`,
        }}
      />
    </>
  );
}
