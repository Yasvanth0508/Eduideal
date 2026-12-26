import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { HOME, slug } from "@/maths/chapters/relations-and-functions";
import { rooms } from "@/maths/chapters/relations-and-functions/ideas";
import { Tabs, Title } from "@/maths/ui/chapter-nav";
import { IdeaCard } from "@/maths/ui/idea-card";

export default async function IdeasPage({
  params,
}: {
  params: Promise<{ room: string }>;
}) {
  const { room: id } = await params;
  const room = rooms.find((item) => item.id === id);
  if (!room) notFound();
  const before = rooms
    .slice(0, rooms.indexOf(room))
    .reduce((sum, { ideas }) => sum + ideas.length, 0);
  return (
    <>
      <Tabs
        here={id}
        list={rooms.map((item) => ({
          id: item.id,
          name: item.name,
          href: `${HOME}/ideas/${item.id}`,
        }))}
      />
      <Title about={room.about}>{room.name}</Title>
      <div className="grid grid-cols-1 gap-7">
        {room.ideas.map((idea, i) => (
          <IdeaCard
            key={idea.id}
            idea={idea}
            no={before + i + 1}
            examples={idea.examples.map((n) => ({
              n,
              href: `${HOME}/sums/examples/${n}`,
            }))}
          />
        ))}
      </div>
      <Link
        href={`${HOME}/sums/${slug(room.exercise)}`}
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-3 text-[15.5px] font-semibold text-white"
      >
        Now solve the sums <ArrowRight size={18} />
      </Link>
    </>
  );
}
