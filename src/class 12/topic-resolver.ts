import { haloTopicPages, alcoholsTopicPages } from "./chemistry/organic";
import { electrochemistryTopicPages } from "./chemistry/electrochemistry";
import { aminesTopicPages } from "./chemistry/amines";
import { biomoleculesTopicPages } from "./chemistry/biomolecules";
import { mathematicsTopicPages } from "./mathematics/topics";
import { physicsTopicPages } from "./physics/topics";
import React from "react";
import { contentRegistry } from "@/content/registry";
import { solutionsTopicPages } from "./chemistry/solutions";
import { chemicalKineticsTopicPages } from "./chemistry/chemical-kinetics";
import { dAndFBlockElementsTopicPages } from "./chemistry/d-and-f-block-elements";
import { coordinationCompoundsTopicPages } from "./chemistry/coordination-compounds";
import { aldehydesKetonesAcidsTopicPages } from "./chemistry/aldehydes-ketones-acids";

const TOPIC_REGISTRY: Record<string, Record<string, Record<string, React.ComponentType>>> = {
  chemistry: {
    "electrochemistry": electrochemistryTopicPages,
    "haloalkanes-haloarenes": haloTopicPages,
    "haloalkanes-and-haloarenes": haloTopicPages,
    "unit-6-haloalkanes-haloarenes": haloTopicPages,
    "unit-6-haloalkanes-and-haloarenes": haloTopicPages,
    "chem-c06": haloTopicPages,
    "alcohols-phenols-ethers": alcoholsTopicPages,
    "alcohols-phenols-and-ethers": alcoholsTopicPages,
    "unit-7-alcohols-phenols-ethers": alcoholsTopicPages,
    "unit-7-alcohols-phenols-and-ethers": alcoholsTopicPages,
    "chem-c07": alcoholsTopicPages,
    "amines": aminesTopicPages,
    "biomolecules": biomoleculesTopicPages,
    "unit-2-electrochemistry": electrochemistryTopicPages,
    "unit-9-amines": aminesTopicPages,
    "unit-10-biomolecules": biomoleculesTopicPages,
    "chem-c02": electrochemistryTopicPages,
    "chem-c09": aminesTopicPages,
    "chem-c10": biomoleculesTopicPages,
    "solutions": solutionsTopicPages,
    "chem-c01": solutionsTopicPages,
    "unit-1-solutions": solutionsTopicPages,
    "chemical-kinetics": chemicalKineticsTopicPages,
    "chem-c03": chemicalKineticsTopicPages,
    "unit-3-chemical-kinetics": chemicalKineticsTopicPages,
    "d-and-f-block-elements": dAndFBlockElementsTopicPages,
    "d-f-block-elements": dAndFBlockElementsTopicPages,
    "unit-4-d-and-f-block-elements": dAndFBlockElementsTopicPages,
    "chem-c04": dAndFBlockElementsTopicPages,
    "coordination-compounds": coordinationCompoundsTopicPages,
    "unit-5-coordination-compounds": coordinationCompoundsTopicPages,
    "chem-c05": coordinationCompoundsTopicPages,
    "aldehydes-ketones-acids": aldehydesKetonesAcidsTopicPages,
    "aldehydes-ketones-and-carboxylic-acids": aldehydesKetonesAcidsTopicPages,
    "unit-8-aldehydes-ketones-and-carboxylic-acids": aldehydesKetonesAcidsTopicPages,
    "unit-8-aldehydes-ketones-acids": aldehydesKetonesAcidsTopicPages,
    "chem-c08": aldehydesKetonesAcidsTopicPages,
  },
  physics: physicsTopicPages,
  mathematics: mathematicsTopicPages,
};

/**
 * Resolves the independent React page component for a given topic.
 * Returns null if no custom page is registered.
 */
export function getTopicPageComponent(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug: string
): React.ComponentType | null {
  if (!subjectSlug || !chapterSlug || !topicSlug) return null;
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();
  const top = topicSlug.toLowerCase().trim();

  // 1. Direct lookup
  let component = TOPIC_REGISTRY[sub]?.[ch]?.[top];
  if (component) return component;

  // 2. Canonical chapter lookup via contentRegistry
  const regChapter =
    contentRegistry.getChapter(sub, ch) ||
    contentRegistry.getChapterById(ch);
  if (regChapter) {
    component =
      TOPIC_REGISTRY[sub]?.[regChapter.slug]?.[top] ||
      TOPIC_REGISTRY[sub]?.[regChapter.id]?.[top];
    if (component) return component;
  }

  // 3. Robust fallback: search across all registered chapters for this subject
  for (const chapterKey of Object.keys(TOPIC_REGISTRY[sub] || {})) {
    if (TOPIC_REGISTRY[sub][chapterKey]?.[top]) {
      return TOPIC_REGISTRY[sub][chapterKey][top];
    }
  }

  return null;
}
