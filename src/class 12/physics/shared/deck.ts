import type { FlashCardGroup } from "@/components/flash-cards";
import { physicsChapters } from "../chapters";

/** Heading, question or idea, main points, what to remember. */
type Card = [
  title: string,
  intro: string,
  points: string[],
  remember: string[],
];

const tones: FlashCardGroup["tone"][] = [
  "sky",
  "emerald",
  "amber",
  "violet",
  "rose",
  "teal",
  "orange",
  "pink",
];

/** Revision cards of one chapter: one group for each topic, in order. */
export function deck(slug: string, topics: Card[][]) {
  const chapter = physicsChapters.find((entry) => entry.slug === slug)!;
  const groups: FlashCardGroup[] = topics.map((cards, i) => ({
    slug: chapter.topics[i].slug,
    title: chapter.topics[i].title,
    tone: tones[i % tones.length],
    description: cards.map(([title]) => title).join(" · "),
    cards: cards.map(([title, intro, points, remember], j) => ({
      id: `${chapter.id}-${i + 1}-${j + 1}`,
      title,
      intro,
      points,
      remember,
    })),
  }));
  return { slug, id: chapter.id, title: chapter.title, groups };
}
