import { halo, alcohols } from "./chemistry/organic/flashcards";
import { flashCardGroups as electrochemistry } from "./chemistry/electrochemistry/flashcards";
import { flashCardGroups as amines } from "./chemistry/amines/flashcards";
import { flashCardGroups as biomolecules } from "./chemistry/biomolecules/flashcards";
import { physicsFlashCards } from "./physics/flashcards";
import dynamic from "next/dynamic";
import type { FlashCardGroup } from "@/components/flash-cards";
import type { Deck } from "@/components/flash-cards/deck/types";
import { flashCardGroups as solutions } from "./chemistry/solutions/flash-cards/solutions-flash-data";
import { flashCardGroups as kinetics } from "./chemistry/chemical-kinetics/flash-cards/flash-card-groups";
import React from "react";
import {
  dAndFBlockElementsFlashCardPages,
  DAndFBlockElementsFlashCardsHub,
} from "./chemistry/d-and-f-block-elements/flash-cards";
import {
  aldehydesKetonesAcidsFlashCardPages,
  AldehydesKetonesAcidsFlashCardsHub,
} from "./chemistry/aldehydes-ketones-acids/flash-cards";

function revisionDeck(parentTitle: string, groups: FlashCardGroup[]) {
  const Hub = dynamic(() =>
    import("@/components/flash-cards").then(({ FlashCardHub }) => {
      return function ChapterHub() {
        return React.createElement(FlashCardHub, {
          title: "Flash Cards",
          parentTitle,
          groups,
        });
      };
    }),
  );
  const pages = new Map(
    groups.map(({ slug }) => [
      slug,
      dynamic(() =>
        import("@/components/flash-cards").then(({ FlashCardGroupPage }) => {
          return function TopicCards() {
            return React.createElement(FlashCardGroupPage, {
              slug,
              groups,
              parentTitle,
            });
          };
        }),
      ),
    ]),
  );
  return { Hub, pages };
}
const solutionDeck = revisionDeck("Solutions", solutions);
const kineticsDeck = revisionDeck("Chemical Kinetics", kinetics);
const electroDeck = revisionDeck("Electrochemistry", electrochemistry);
const haloDeck = revisionDeck("Haloalkanes and Haloarenes", halo);
const alcoholsDeck = revisionDeck("Alcohols, Phenols and Ethers", alcohols);
const aminesDeck = revisionDeck("Amines", amines);
const bioDeck = revisionDeck("Biomolecules", biomolecules);
const revisions = new Map([
  ["electrochemistry", electroDeck],
  ["haloalkanes-haloarenes", haloDeck],
  ["haloalkanes-and-haloarenes", haloDeck],
  ["unit-6-haloalkanes-haloarenes", haloDeck],
  ["unit-6-haloalkanes-and-haloarenes", haloDeck],
  ["chem-c06", haloDeck],
  ["alcohols-phenols-ethers", alcoholsDeck],
  ["alcohols-phenols-and-ethers", alcoholsDeck],
  ["unit-7-alcohols-phenols-ethers", alcoholsDeck],
  ["unit-7-alcohols-phenols-and-ethers", alcoholsDeck],
  ["chem-c07", alcoholsDeck],
  ["amines", aminesDeck],
  ["biomolecules", bioDeck],
  ["unit-2-electrochemistry", electroDeck],
  ["unit-9-amines", aminesDeck],
  ["unit-10-biomolecules", bioDeck],
  ["chem-c02", electroDeck],
  ["chem-c09", aminesDeck],
  ["chem-c10", bioDeck],
  ["solutions", solutionDeck],
  ["chem-c01", solutionDeck],
  ["unit-1-solutions", solutionDeck],
  ["chemical-kinetics", kineticsDeck],
  ["chem-c03", kineticsDeck],
  ["unit-3-chemical-kinetics", kineticsDeck],
]);
const physicsRevisions = new Map(
  physicsFlashCards.flatMap(({ slug, id, title, groups }) => {
    const deck = revisionDeck(title, groups);
    return [
      [slug, deck],
      [id, deck],
    ] as const;
  }),
);

/** Shared frame of the illustrated decks. */
const illustrated = (load: () => Promise<Deck>) =>
  dynamic(async () => {
    const [{ RevisionDeck }, deck] = await Promise.all([
      import("@/components/flash-cards/deck/revision-deck"),
      load(),
    ]);
    return function ChapterDeck() {
      return React.createElement(RevisionDeck, { deck });
    };
  });
/** Illustrated decks of twenty cards. They take the place of the topic list. */
const DECKS: Record<string, Record<string, React.ComponentType>> = {
  chemistry: {
    solutions: illustrated(() =>
      import("./chemistry/solutions/flash-cards/deck").then(
        (file) => file.solutionsDeck,
      ),
    ),
    electrochemistry: illustrated(() =>
      import("./chemistry/electrochemistry/flash-cards/deck").then(
        (file) => file.electrochemistryDeck,
      ),
    ),
  },
};
const DECK_NAMES: Record<string, string> = {
  "chem-c01": "solutions",
  "unit-1-solutions": "solutions",
  "chem-c02": "electrochemistry",
  "unit-2-electrochemistry": "electrochemistry",
};
/** Deck of a chapter, or null while the chapter still has its topic list. */
export function getRevisionDeck(
  subjectSlug: string,
  chapterSlug: string,
): React.ComponentType | null {
  const slug = chapterSlug.toLowerCase().trim();
  return (
    DECKS[subjectSlug.toLowerCase().trim()]?.[DECK_NAMES[slug] ?? slug] ?? null
  );
}

const CHAPTER_FLASH_CARD_REGISTRY: Record<
  string,
  Record<string, React.ComponentType>
> = {
  chemistry: {
    "d-and-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "d-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "unit-4-d-and-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "chem-c04": DAndFBlockElementsFlashCardsHub,
    "aldehydes-ketones-acids": AldehydesKetonesAcidsFlashCardsHub,
    "aldehydes-ketones-and-carboxylic-acids":
      AldehydesKetonesAcidsFlashCardsHub,
    "unit-8-aldehydes-ketones-and-carboxylic-acids":
      AldehydesKetonesAcidsFlashCardsHub,
    "unit-8-aldehydes-ketones-acids": AldehydesKetonesAcidsFlashCardsHub,
    "chem-c08": AldehydesKetonesAcidsFlashCardsHub,
  },
};

/**
 * Resolves the Chapter-level Flash Cards Hub component.
 * Returns null if no flash card hub is authored yet for that chapter.
 */
export function getChapterFlashCardsComponent(
  subjectSlug: string,
  chapterSlug: string,
): React.ComponentType | null {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();

  if (sub === "physics") return physicsRevisions.get(ch)?.Hub ?? null;
  if (sub === "chemistry" && revisions.has(ch)) return revisions.get(ch)!.Hub;
  return CHAPTER_FLASH_CARD_REGISTRY[sub]?.[ch] || null;
}

/**
 * Resolves the independent Flash Card React component for a given topic.
 * Returns null if no custom flash card module is authored yet for that topic.
 */
export function getFlashCardPageComponent(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug: string,
): React.ComponentType | null {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();
  const top = topicSlug.toLowerCase().trim();

  if (sub === "physics")
    return physicsRevisions.get(ch)?.pages.get(top) ?? null;
  if (sub === "chemistry") {
    const revision = revisions.get(ch);
    if (revision) return revision.pages.get(top) ?? null;
    if (
      ch === "d-and-f-block-elements" ||
      ch === "d-f-block-elements" ||
      ch === "unit-4-d-and-f-block-elements" ||
      ch === "chem-c04"
    ) {
      return dAndFBlockElementsFlashCardPages[top] || null;
    }
    if (
      ch === "aldehydes-ketones-acids" ||
      ch === "aldehydes-ketones-and-carboxylic-acids" ||
      ch === "unit-8-aldehydes-ketones-and-carboxylic-acids" ||
      ch === "unit-8-aldehydes-ketones-acids" ||
      ch === "chem-c08"
    ) {
      return aldehydesKetonesAcidsFlashCardPages[top] || null;
    }
  }

  return null;
}
