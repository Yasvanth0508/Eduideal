import React from "react";
import {
  chemicalKineticsFlashCardPages,
  ChemicalKineticsFlashCardsHub,
} from "./chemistry/chemical-kinetics/flash-cards";

const CHAPTER_FLASH_CARD_REGISTRY: Record<
  string,
  Record<string, React.ComponentType>
> = {
  chemistry: {
    "chemical-kinetics": ChemicalKineticsFlashCardsHub,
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

  if (sub === "chemistry" && ch === "chemical-kinetics") {
    return chemicalKineticsFlashCardPages[top] || null;
  }

  return null;
}
