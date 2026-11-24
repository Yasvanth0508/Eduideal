import dynamic from "next/dynamic";
import React from "react";
import { flashCardGroups } from "./flash-card-groups";

const groupPage = (slug: string): React.ComponentType =>
  dynamic(() =>
    import("@/components/flash-cards").then((m) => {
      const Page = () =>
        React.createElement(m.FlashCardGroupPage, {
          slug,
          groups: flashCardGroups,
          parentTitle: "Aldehydes, Ketones and Carboxylic Acids",
        });
      return Page;
    })
  );

/**
 * One page per group. Slugs match topic slugs.
 */
export const aldehydesKetonesAcidsFlashCardPages: Record<
  string,
  React.ComponentType
> = Object.fromEntries(
  flashCardGroups.map((g) => [g.slug, groupPage(g.slug)])
);

// Shorter slug alias for topic 10
if (
  aldehydesKetonesAcidsFlashCardPages[
    "integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map"
  ]
) {
  aldehydesKetonesAcidsFlashCardPages[
    "integrated-problem-solving-identification-of-unknown-compounds"
  ] =
    aldehydesKetonesAcidsFlashCardPages[
      "integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map"
    ];
}

/**
 * Chapter-level hub showing all flashcard decks.
 */
export const AldehydesKetonesAcidsFlashCardsHub = dynamic(
  () => import("./aldehydes-ketones-acids-hub")
);

export { flashCardGroups as aldehydesKetonesAcidsFlashCardGroups };
