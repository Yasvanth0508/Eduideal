import { haloFormulas, alcoholsFormulas } from "./chemistry/organic/formulas";
import { electrochemistryFormulas } from "./chemistry/electrochemistry/formulas";
import { aminesFormulas } from "./chemistry/amines/formulas";
import { biomoleculesFormulas } from "./chemistry/biomolecules/formulas";
import { mathematicsFormulas } from "./mathematics/formulas";
import { physicsFormulas } from "./physics/formulas";
import React from "react";
import {
  chemicalKineticsFormulas,
  FormulaItem,
} from "./chemistry/chemical-kinetics/formulas";
import { solutionsFormulas } from "./chemistry/solutions/formulas";
import { dAndFBlockElementsFormulas } from "./chemistry/d-and-f-block-elements/formulas";
import { coordinationCompoundsFormulas } from "./chemistry/coordination-compounds/formulas";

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
    "haloalkanes-haloarenes": haloFormulas,
    "haloalkanes-and-haloarenes": haloFormulas,
    "unit-6-haloalkanes-haloarenes": haloFormulas,
    "unit-6-haloalkanes-and-haloarenes": haloFormulas,
    "chem-c06": haloFormulas,
    "alcohols-phenols-ethers": alcoholsFormulas,
    "alcohols-phenols-and-ethers": alcoholsFormulas,
    "unit-7-alcohols-phenols-ethers": alcoholsFormulas,
    "unit-7-alcohols-phenols-and-ethers": alcoholsFormulas,
    "chem-c07": alcoholsFormulas,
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
  physics: physicsFormulas,
  mathematics: mathematicsFormulas,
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
