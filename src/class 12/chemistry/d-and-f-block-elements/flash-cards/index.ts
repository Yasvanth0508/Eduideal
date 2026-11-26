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
          parentTitle: "d & f Block Elements",
        });
      return Page;
    })
  );

/**
 * One page per group. Slugs match topic slugs.
 */
export const dAndFBlockElementsFlashCardPages: Record<
  string,
  React.ComponentType
> = Object.fromEntries(
  flashCardGroups.map((g) => [g.slug, groupPage(g.slug)])
);

/**
 * Chapter-level hub showing all flashcard decks.
 */
export const DAndFBlockElementsFlashCardsHub = dynamic(
  () => import("./d-and-f-block-elements-hub")
);

export { flashCardGroups as dAndFBlockElementsFlashCardGroups };
