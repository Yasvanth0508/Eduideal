import { mathematics3DModels } from "./mathematics/models";
import { physics3DModels } from "./physics/models";
import React from "react";
import {
  aldehydesKetonesAcids3DModels,
  Model3DItem,
} from "./chemistry/aldehydes-ketones-acids/3d-models";
import { solutions3DModels } from "./chemistry/solutions/3d-models";
import { halo3DModels } from "./chemistry/haloalkanes-haloarenes/3d-models";
import { alcohols3DModels } from "./chemistry/alcohols-phenols-ethers/3d-models";
import { amines3DModels } from "./chemistry/amines/3d-models";
import { biomolecules3DModels } from "./chemistry/biomolecules/3d-models";
import { electrochemistry3DModels } from "./chemistry/electrochemistry/3d-models";
import { chemicalKinetics3DModels } from "./chemistry/chemical-kinetics/3d-models";
import { dAndFBlockElements3DModels } from "./chemistry/d-and-f-block-elements/3d-models";
import { coordinationCompounds3DModels } from "./chemistry/coordination-compounds/3d-models";

export type { Model3DItem };

/**
 * Registry of chapter-level 3D models across all subjects and chapters.
 */
const CHAPTER_3D_MODEL_REGISTRY: Record<
  string,
  Record<string, Model3DItem[]>
> = {
  chemistry: {
    "solutions": solutions3DModels,
    "chem-c01": solutions3DModels,
    "unit-1-solutions": solutions3DModels,
    "haloalkanes-haloarenes": halo3DModels,
    "haloalkanes-and-haloarenes": halo3DModels,
    "unit-6-haloalkanes-haloarenes": halo3DModels,
    "unit-6-haloalkanes-and-haloarenes": halo3DModels,
    "chem-c06": halo3DModels,
    "alcohols-phenols-ethers": alcohols3DModels,
    "alcohols-phenols-and-ethers": alcohols3DModels,
    "unit-7-alcohols-phenols-ethers": alcohols3DModels,
    "unit-7-alcohols-phenols-and-ethers": alcohols3DModels,
    "chem-c07": alcohols3DModels,
    "amines": amines3DModels,
    "chem-c09": amines3DModels,
    "unit-9-amines": amines3DModels,
    "biomolecules": biomolecules3DModels,
    "chem-c10": biomolecules3DModels,
    "unit-10-biomolecules": biomolecules3DModels,
    "electrochemistry": electrochemistry3DModels,
    "chem-c02": electrochemistry3DModels,
    "unit-2-electrochemistry": electrochemistry3DModels,
    "chemical-kinetics": chemicalKinetics3DModels,
    "chem-c03": chemicalKinetics3DModels,
    "unit-3-chemical-kinetics": chemicalKinetics3DModels,
    "d-and-f-block-elements": dAndFBlockElements3DModels,
    "d-f-block-elements": dAndFBlockElements3DModels,
    "unit-4-d-and-f-block-elements": dAndFBlockElements3DModels,
    "chem-c04": dAndFBlockElements3DModels,
    "coordination-compounds": coordinationCompounds3DModels,
    "unit-5-coordination-compounds": coordinationCompounds3DModels,
    "chem-c05": coordinationCompounds3DModels,
    "aldehydes-ketones-acids": aldehydesKetonesAcids3DModels,
    "aldehydes-ketones-and-carboxylic-acids": aldehydesKetonesAcids3DModels,
    "unit-8-aldehydes-ketones-and-carboxylic-acids": aldehydesKetonesAcids3DModels,
    "unit-8-aldehydes-ketones-acids": aldehydesKetonesAcids3DModels,
    "chem-c08": aldehydesKetonesAcids3DModels,
  },
  physics: physics3DModels,
  mathematics: mathematics3DModels,
};

/**
 * Resolves the list of authored 3D models for a given subject and chapter.
 * Returns an empty array if no 3D models are authored yet for that chapter.
 */
export function getChapter3DModels(
  subjectSlug: string,
  chapterSlug: string
): Model3DItem[] {
  const sub = subjectSlug.toLowerCase().trim();
  const ch = chapterSlug.toLowerCase().trim();

  return CHAPTER_3D_MODEL_REGISTRY[sub]?.[ch] || [];
}
