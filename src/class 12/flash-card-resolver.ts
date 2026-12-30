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
/** Illustrated decks. They take the place of the topic list. */
const DECKS: Record<string, Record<string, React.ComponentType>> = {
  chemistry: {
    solutions: illustrated(() =>
      import("./chemistry/solutions/flash-cards/deck").then(
        (file) => file.solutionsDeck,
      ),
    ),
    electrochemistry: illustrated(() =>
      import("./chemistry/electrochemistry/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "d-and-f-block-elements": illustrated(() =>
      import("./chemistry/d-and-f-block-elements/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "coordination-compounds": illustrated(() =>
      import("./chemistry/coordination-compounds/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "haloalkanes-haloarenes": illustrated(() =>
      import("./chemistry/haloalkanes-haloarenes/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "alcohols-phenols-ethers": illustrated(() =>
      import("./chemistry/alcohols-phenols-ethers/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "aldehydes-ketones-acids": illustrated(() =>
      import("./chemistry/aldehydes-ketones-acids/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "amines": illustrated(() =>
      import("./chemistry/amines/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "biomolecules": illustrated(() =>
      import("./chemistry/biomolecules/flash-cards/deck").then(
        (file) => file.deck,
      ),
    ),
    "chemical-kinetics": illustrated(() =>
      import("./chemistry/chemical-kinetics/flash-cards/deck").then(
        (file) => file.kineticsDeck,
      ),
    ),
  },
  physics: {
    "electric-charges-and-fields": illustrated(() =>
      import("./physics/electric-charges-and-fields/flash-cards/deck").then((file) => file.deck),
    ),
    "electrostatic-potential-and-capacitance": illustrated(() =>
      import("./physics/electrostatic-potential-and-capacitance/flash-cards/deck").then((file) => file.deck),
    ),
    "current-electricity": illustrated(() =>
      import("./physics/current-electricity/flash-cards/deck").then((file) => file.deck),
    ),
    "moving-charges-and-magnetism": illustrated(() =>
      import("./physics/moving-charges-and-magnetism/flash-cards/deck").then((file) => file.deck),
    ),
    "magnetism-and-matter": illustrated(() =>
      import("./physics/magnetism-and-matter/flash-cards/deck").then((file) => file.deck),
    ),
    "electromagnetic-induction": illustrated(() =>
      import("./physics/electromagnetic-induction/flash-cards/deck").then((file) => file.deck),
    ),
    "alternating-current": illustrated(() =>
      import("./physics/alternating-current/flash-cards/deck").then((file) => file.deck),
    ),
    "electromagnetic-waves": illustrated(() =>
      import("./physics/electromagnetic-waves/flash-cards/deck").then((file) => file.deck),
    ),
    "ray-optics-and-optical-instruments": illustrated(() =>
      import("./physics/ray-optics-and-optical-instruments/flash-cards/deck").then((file) => file.deck),
    ),
    "wave-optics": illustrated(() =>
      import("./physics/wave-optics/flash-cards/deck").then((file) => file.deck),
    ),
    "dual-nature-of-radiation-and-matter": illustrated(() =>
      import("./physics/dual-nature-of-radiation-and-matter/flash-cards/deck").then((file) => file.deck),
    ),
    "atoms": illustrated(() =>
      import("./physics/atoms/flash-cards/deck").then((file) => file.deck),
    ),
    "nuclei": illustrated(() =>
      import("./physics/nuclei/flash-cards/deck").then((file) => file.deck),
    ),
    "semiconductor-electronics": illustrated(() =>
      import("./physics/semiconductor-electronics/flash-cards/deck").then((file) => file.deck),
    ),
    // next chapter
  },
};
const DECK_NAMES: Record<string, string> = {
  "chem-c01": "solutions",
  "unit-1-solutions": "solutions",
  "chem-c02": "electrochemistry",
  "unit-2-electrochemistry": "electrochemistry",
  "chem-c03": "chemical-kinetics",
  "unit-3-chemical-kinetics": "chemical-kinetics",
  "phys-c14": "semiconductor-electronics",
  "phys-c13": "nuclei",
  "phys-c12": "atoms",
  "phys-c11": "dual-nature-of-radiation-and-matter",
  "phys-c10": "wave-optics",
  "phys-c09": "ray-optics-and-optical-instruments",
  "phys-c08": "electromagnetic-waves",
  "phys-c07": "alternating-current",
  "phys-c06": "electromagnetic-induction",
  "phys-c05": "magnetism-and-matter",
  "phys-c04": "moving-charges-and-magnetism",
  "phys-c03": "current-electricity",
  "phys-c02": "electrostatic-potential-and-capacitance",
  "phys-c01": "electric-charges-and-fields",
  "unit-10-biomolecules": "biomolecules",
  "chem-c10": "biomolecules",
  "unit-9-amines": "amines",
  "chem-c09": "amines",
  "aldehydes-ketones-and-carboxylic-acids": "aldehydes-ketones-acids",
  "unit-8-aldehydes-ketones-and-carboxylic-acids": "aldehydes-ketones-acids",
  "unit-8-aldehydes-ketones-acids": "aldehydes-ketones-acids",
  "chem-c08": "aldehydes-ketones-acids",
  "alcohols-phenols-and-ethers": "alcohols-phenols-ethers",
  "unit-7-alcohols-phenols-ethers": "alcohols-phenols-ethers",
  "unit-7-alcohols-phenols-and-ethers": "alcohols-phenols-ethers",
  "chem-c07": "alcohols-phenols-ethers",
  "haloalkanes-and-haloarenes": "haloalkanes-haloarenes",
  "unit-6-haloalkanes-haloarenes": "haloalkanes-haloarenes",
  "unit-6-haloalkanes-and-haloarenes": "haloalkanes-haloarenes",
  "chem-c06": "haloalkanes-haloarenes",
  "unit-5-coordination-compounds": "coordination-compounds",
  "chem-c05": "coordination-compounds",
  "d-f-block-elements": "d-and-f-block-elements",
  "unit-4-d-and-f-block-elements": "d-and-f-block-elements",
  "chem-c04": "d-and-f-block-elements",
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
