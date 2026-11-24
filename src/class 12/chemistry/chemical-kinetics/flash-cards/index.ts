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
          parentTitle: "Chemical Kinetics",
        });
      return Page;
    })
  );

/**
 * One page per group. Slugs match the topic slugs, so a route like
 * /chemical-kinetics/<topic-slug>/flash-cards finds its own group.
 * "rate-of-reaction" still works as before.
 */
export const chemicalKineticsFlashCardPages: Record<
  string,
  React.ComponentType
> = Object.fromEntries(
  flashCardGroups.map((g) => [g.slug, groupPage(g.slug)])
);

/** Page that lists all groups. Open a group to see its cards. */
export const ChemicalKineticsFlashCardsHub = dynamic(
  () => import("./chemical-kinetics-hub")
);

export { flashCardGroups as chemicalKineticsFlashCardGroups };
