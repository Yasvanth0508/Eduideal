import { electrochemistryFormulas } from "./chemistry/electrochemistry/formulas";
import { aminesFormulas } from "./chemistry/amines/formulas";
import { biomoleculesFormulas } from "./chemistry/biomolecules/formulas";
import React from "react";
import {
  chemicalKineticsFormulas,
  FormulaItem,
} from "./chemistry/chemical-kinetics/formulas";
import { solutionsFormulas } from "./chemistry/solutions/formulas";
import { dAndFBlockElementsFormulas } from "./chemistry/d-and-f-block-elements/formulas";
import { coordinationCompoundsFormulas } from "./chemistry/coordination-compounds/formulas";
import { physicsChapter1Formulas } from "./physics/electric-charges-and-fields/formulas";

export type { FormulaItem };

/**
 * Registry of chapter-level formulas across all subjects and chapters.
 */
const CHAPTER_FORMULA_REGISTRY: Record<
  string,
  Record<string, FormulaItem[]>
> = {
  chemistry: {
    "electrochemistry": electrochemistryFormulas,
    "amines": aminesFormulas,
    "biomolecules": biomoleculesFormulas,
    "unit-2-electrochemistry": electrochemistryFormulas,
    "unit-9-amines": aminesFormulas,
    "unit-10-biomolecules": biomoleculesFormulas,
    "chem-c02": electrochemistryFormulas,
    "chem-c09": aminesFormulas,
    "chem-c10": biomoleculesFormulas,
    "solutions": solutionsFormulas,
    "chem-c01": solutionsFormulas,
    "unit-1-solutions": solutionsFormulas,
    "chemical-kinetics": chemicalKineticsFormulas,
    "d-and-f-block-elements": dAndFBlockElementsFormulas,
    "d-f-block-elements": dAndFBlockElementsFormulas,
    "unit-4-d-and-f-block-elements": dAndFBlockElementsFormulas,
    "chem-c04": dAndFBlockElementsFormulas,
    "coordination-compounds": coordinationCompoundsFormulas,
    "unit-5-coordination-compounds": coordinationCompoundsFormulas,
    "chem-c05": coordinationCompoundsFormulas,
  },
  physics: {
    "electric-charges-and-fields": physicsChapter1Formulas,
    "unit-1-electric-charges-and-fields": physicsChapter1Formulas,
    "phy-c01": physicsChapter1Formulas,
  },
};

/**
 * Resolves the list of authored formula items for a given subject and chapter.
 * Returns an empty array if no formulas are authored yet for that chapter.
 */
export function getChapterFormulas(
  subjectSlug: string,
  chapterSlug: string
): FormulaItem[] {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();

  return CHAPTER_FORMULA_REGISTRY[sub]?.[ch] || [];
}
