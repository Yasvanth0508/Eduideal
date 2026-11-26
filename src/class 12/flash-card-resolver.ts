import React from "react";
import {
  chemicalKineticsFlashCardPages,
  ChemicalKineticsFlashCardsHub,
} from "./chemistry/chemical-kinetics/flash-cards";
import {
  dAndFBlockElementsFlashCardPages,
  DAndFBlockElementsFlashCardsHub,
} from "./chemistry/d-and-f-block-elements/flash-cards";
import {
  aldehydesKetonesAcidsFlashCardPages,
  AldehydesKetonesAcidsFlashCardsHub,
} from "./chemistry/aldehydes-ketones-acids/flash-cards";

const CHAPTER_FLASH_CARD_REGISTRY: Record<
  string,
  Record<string, React.ComponentType>
> = {
  chemistry: {
    "chemical-kinetics": ChemicalKineticsFlashCardsHub,
    "d-and-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "d-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "unit-4-d-and-f-block-elements": DAndFBlockElementsFlashCardsHub,
    "chem-c04": DAndFBlockElementsFlashCardsHub,
    "aldehydes-ketones-acids": AldehydesKetonesAcidsFlashCardsHub,
    "aldehydes-ketones-and-carboxylic-acids": AldehydesKetonesAcidsFlashCardsHub,
    "unit-8-aldehydes-ketones-and-carboxylic-acids": AldehydesKetonesAcidsFlashCardsHub,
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
  chapterSlug: string
): React.ComponentType | null {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();

  return CHAPTER_FLASH_CARD_REGISTRY[sub]?.[ch] || null;
}

/**
 * Resolves the independent Flash Card React component for a given topic.
 * Returns null if no custom flash card module is authored yet for that topic.
 */
export function getFlashCardPageComponent(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug: string
): React.ComponentType | null {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();
  const top = topicSlug.toLowerCase().trim();

  if (sub === "chemistry") {
    if (ch === "chemical-kinetics" || ch === "chem-c03" || ch === "unit-3-chemical-kinetics") {
      return chemicalKineticsFlashCardPages[top] || null;
    }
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
