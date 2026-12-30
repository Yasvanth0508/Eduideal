import type { Deck, DeckCard, DeckNote } from "./types";

/** A card to read: no question, only short facts. */
export interface ReadingCard
  extends Pick<DeckCard, "id" | "formula" | "ground" | "ink" | "accent" | "Art"> {
  /** Number of the topic in the chapter. */
  topic: number;
  title: string;
  /** Main idea in one line, with **key words**. */
  intro: string;
  points: (string | DeckNote)[];
  remember: string[];
  /** Formula or 3D model that the link of the card opens. */
  studio?: string;
  model?: string;
}

/** Deck of cards to read. `chapter` is the slug of the chapter. */
export function readingDeck(
  chapter: string,
  title: string,
  Token: Deck["Token"],
  cards: ReadingCard[],
  subject = "chemistry",
): Deck {
  const base = `/${subject}/${chapter}`;
  return {
    id: `${subject}-${chapter}-reading`,
    title,
    Token,
    cards: cards.map(
      ({ topic, title: name, intro, points, remember, studio, model, ...look }) => {
        const same = cards.filter((card) => card.topic === topic);
        const place = same.findIndex(({ id }) => id === look.id) + 1;
        return {
          ...look,
          topic:
            same.length > 1
              ? `Topic ${topic} · Card ${place} of ${same.length}`
              : `Topic ${topic}`,
          question: name,
          answer: intro,
          notes: points.map((point) =>
            typeof point === "string" ? { text: point } : point,
          ),
          hint: remember,
          hintLabel: "Remember",
          link: model
            ? { label: "See it in 3D", href: `${base}/3d-models?model=${model}` }
            : {
                label: "Try it in the calculator",
                href: `${base}/formula-studio?formula=${studio}`,
              },
        };
      },
    ),
  };
}
