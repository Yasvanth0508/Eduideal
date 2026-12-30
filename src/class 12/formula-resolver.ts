import { haloFormulas, alcoholsFormulas } from "./chemistry/organic/formulas";
import { electrochemistryFormulas } from "./chemistry/electrochemistry/formulas";
import { aminesFormulas } from "./chemistry/amines/formulas";
import { biomoleculesFormulas } from "./chemistry/biomolecules/formulas";
import { mathematicsFormulas } from "./mathematics/formulas";
import { physicsFormulas } from "./physics/formulas";
import React from "react";
import dynamic from "next/dynamic";
import { Shelf as ElectrochemistryShelf } from "./chemistry/electrochemistry/formula-sheet/art";
import { Shelf as DAndFBlockElementsShelf } from "./chemistry/d-and-f-block-elements/formula-sheet/art";
import { Shelf as CoordinationCompoundsShelf } from "./chemistry/coordination-compounds/formula-sheet/art";
import { Shelf as HaloalkanesHaloarenesShelf } from "./chemistry/haloalkanes-haloarenes/formula-sheet/art";
import { Shelf as AlcoholsPhenolsEthersShelf } from "./chemistry/alcohols-phenols-ethers/formula-sheet/art";
import { Shelf as AldehydesKetonesAcidsShelf } from "./chemistry/aldehydes-ketones-acids/formula-sheet/art";
import { Shelf as AminesShelf } from "./chemistry/amines/formula-sheet/art";
import { Shelf as BiomoleculesShelf } from "./chemistry/biomolecules/formula-sheet/art";
import { Shelf as ElectricChargesAndFieldsShelf } from "./physics/electric-charges-and-fields/formula-sheet/art";
import { Shelf as ElectrostaticPotentialAndCapacitanceShelf } from "./physics/electrostatic-potential-and-capacitance/formula-sheet/art";
import { Shelf as CurrentElectricityShelf } from "./physics/current-electricity/formula-sheet/art";
import { Shelf as MovingChargesAndMagnetismShelf } from "./physics/moving-charges-and-magnetism/formula-sheet/art";
import { Shelf as MagnetismAndMatterShelf } from "./physics/magnetism-and-matter/formula-sheet/art";
import { Shelf as ElectromagneticInductionShelf } from "./physics/electromagnetic-induction/formula-sheet/art";
import { Shelf as AlternatingCurrentShelf } from "./physics/alternating-current/formula-sheet/art";
import { Shelf as ElectromagneticWavesShelf } from "./physics/electromagnetic-waves/formula-sheet/art";
import { Shelf as RayOpticsAndOpticalInstrumentsShelf } from "./physics/ray-optics-and-optical-instruments/formula-sheet/art";
import { Shelf as WaveOpticsShelf } from "./physics/wave-optics/formula-sheet/art";
import { Shelf as DualNatureOfRadiationAndMatterShelf } from "./physics/dual-nature-of-radiation-and-matter/formula-sheet/art";
import { Shelf as AtomsShelf } from "./physics/atoms/formula-sheet/art";
import { Shelf as NucleiShelf } from "./physics/nuclei/formula-sheet/art";
import { Shelf as SemiconductorElectronicsShelf } from "./physics/semiconductor-electronics/formula-sheet/art";
import { BottleShelf, KineticsShelf } from "@/components/formula-sheet/icons";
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

type FormulaSheet = Pick<FormulaItem, "component"> & {
  /** White drawing on the red tile of the studio. */
  Art: React.ComponentType<{ className?: string }>;
};
/** The same sheet under every address of the chapter. */
const sheetFor = (
  slugs: string[],
  Art: FormulaSheet["Art"],
  load: () => Promise<{ default: React.ComponentType }>,
): Record<string, FormulaSheet> => {
  const sheet = { component: dynamic(load), Art };
  return Object.fromEntries(slugs.map((slug) => [slug, sheet]));
};
/** Sheets with all formulas of a chapter. */
const CHAPTER_FORMULA_SHEETS: Record<string, Record<string, FormulaSheet>> = {
  chemistry: {
    ...sheetFor(
      ["solutions", "chem-c01", "unit-1-solutions"],
      BottleShelf,
      () => import("./chemistry/solutions/formula-sheet"),
    ),
    ...sheetFor(
      ["chemical-kinetics", "chem-c03", "unit-3-chemical-kinetics"],
      KineticsShelf,
      () => import("./chemistry/chemical-kinetics/formula-sheet"),
    ),
    ...sheetFor(
      ["electrochemistry", "chem-c02", "unit-2-electrochemistry"],
      ElectrochemistryShelf,
      () => import("./chemistry/electrochemistry/formula-sheet"),
    ),
    ...sheetFor(
      ["d-and-f-block-elements", "d-f-block-elements", "unit-4-d-and-f-block-elements", "chem-c04"],
      DAndFBlockElementsShelf,
      () => import("./chemistry/d-and-f-block-elements/formula-sheet"),
    ),
    ...sheetFor(
      ["coordination-compounds", "unit-5-coordination-compounds", "chem-c05"],
      CoordinationCompoundsShelf,
      () => import("./chemistry/coordination-compounds/formula-sheet"),
    ),
    ...sheetFor(
      ["haloalkanes-haloarenes", "haloalkanes-and-haloarenes", "unit-6-haloalkanes-haloarenes", "unit-6-haloalkanes-and-haloarenes", "chem-c06"],
      HaloalkanesHaloarenesShelf,
      () => import("./chemistry/haloalkanes-haloarenes/formula-sheet"),
    ),
    ...sheetFor(
      ["alcohols-phenols-ethers", "alcohols-phenols-and-ethers", "unit-7-alcohols-phenols-ethers", "unit-7-alcohols-phenols-and-ethers", "chem-c07"],
      AlcoholsPhenolsEthersShelf,
      () => import("./chemistry/alcohols-phenols-ethers/formula-sheet"),
    ),
    ...sheetFor(
      ["aldehydes-ketones-acids", "aldehydes-ketones-and-carboxylic-acids", "unit-8-aldehydes-ketones-and-carboxylic-acids", "unit-8-aldehydes-ketones-acids", "chem-c08"],
      AldehydesKetonesAcidsShelf,
      () => import("./chemistry/aldehydes-ketones-acids/formula-sheet"),
    ),
    ...sheetFor(
      ["amines", "unit-9-amines", "chem-c09"],
      AminesShelf,
      () => import("./chemistry/amines/formula-sheet"),
    ),
    ...sheetFor(
      ["biomolecules", "unit-10-biomolecules", "chem-c10"],
      BiomoleculesShelf,
      () => import("./chemistry/biomolecules/formula-sheet"),
    ),
  },
  physics: {
    ...sheetFor(
      ["electric-charges-and-fields", "phys-c01"],
      ElectricChargesAndFieldsShelf,
      () => import("./physics/electric-charges-and-fields/formula-sheet"),
    ),
    ...sheetFor(
      ["electrostatic-potential-and-capacitance", "phys-c02"],
      ElectrostaticPotentialAndCapacitanceShelf,
      () => import("./physics/electrostatic-potential-and-capacitance/formula-sheet"),
    ),
    ...sheetFor(
      ["current-electricity", "phys-c03"],
      CurrentElectricityShelf,
      () => import("./physics/current-electricity/formula-sheet"),
    ),
    ...sheetFor(
      ["moving-charges-and-magnetism", "phys-c04"],
      MovingChargesAndMagnetismShelf,
      () => import("./physics/moving-charges-and-magnetism/formula-sheet"),
    ),
    ...sheetFor(
      ["magnetism-and-matter", "phys-c05"],
      MagnetismAndMatterShelf,
      () => import("./physics/magnetism-and-matter/formula-sheet"),
    ),
    ...sheetFor(
      ["electromagnetic-induction", "phys-c06"],
      ElectromagneticInductionShelf,
      () => import("./physics/electromagnetic-induction/formula-sheet"),
    ),
    ...sheetFor(
      ["alternating-current", "phys-c07"],
      AlternatingCurrentShelf,
      () => import("./physics/alternating-current/formula-sheet"),
    ),
    ...sheetFor(
      ["electromagnetic-waves", "phys-c08"],
      ElectromagneticWavesShelf,
      () => import("./physics/electromagnetic-waves/formula-sheet"),
    ),
    ...sheetFor(
      ["ray-optics-and-optical-instruments", "phys-c09"],
      RayOpticsAndOpticalInstrumentsShelf,
      () => import("./physics/ray-optics-and-optical-instruments/formula-sheet"),
    ),
    ...sheetFor(
      ["wave-optics", "phys-c10"],
      WaveOpticsShelf,
      () => import("./physics/wave-optics/formula-sheet"),
    ),
    ...sheetFor(
      ["dual-nature-of-radiation-and-matter", "phys-c11"],
      DualNatureOfRadiationAndMatterShelf,
      () => import("./physics/dual-nature-of-radiation-and-matter/formula-sheet"),
    ),
    ...sheetFor(
      ["atoms", "phys-c12"],
      AtomsShelf,
      () => import("./physics/atoms/formula-sheet"),
    ),
    ...sheetFor(
      ["nuclei", "phys-c13"],
      NucleiShelf,
      () => import("./physics/nuclei/formula-sheet"),
    ),
    ...sheetFor(
      ["semiconductor-electronics", "phys-c14"],
      SemiconductorElectronicsShelf,
      () => import("./physics/semiconductor-electronics/formula-sheet"),
    ),
    // next chapter
  },
};

/** Formula sheet of a chapter, or null while the chapter has none. */
export function getChapterFormulaSheet(
  subjectSlug: string,
  chapterSlug: string,
): FormulaSheet | null {
  const sheets = CHAPTER_FORMULA_SHEETS[subjectSlug.toLowerCase().trim()];
  return sheets?.[chapterSlug.toLowerCase().trim()] ?? null;
}
