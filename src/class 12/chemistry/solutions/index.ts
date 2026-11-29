import dynamic from "next/dynamic";
import React from "react";

export const solutionsTopicPages: Record<string, React.ComponentType> = {
  "introduction-to-solutions": dynamic(
    () => import("./introduction-to-solutions")
  ),
  "types-of-solutions": dynamic(() => import("./types-of-solutions")),
  "concentration-of-solutions": dynamic(
    () => import("./concentration-of-solutions")
  ),
  "mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction": dynamic(
    () => import("./mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction")
  ),
  "normality-and-equivalent-mass": dynamic(
    () => import("./normality-and-equivalent-mass")
  ),
  "solubility": dynamic(() => import("./solubility")),
  "solubility-of-gases-and-henrys-law": dynamic(
    () => import("./solubility-of-gases-and-henrys-law")
  ),
  "vapour-pressure-and-raoults-law": dynamic(
    () => import("./vapour-pressure-and-raoults-law")
  ),
  "ideal-and-non-ideal-solutions": dynamic(
    () => import("./ideal-and-non-ideal-solutions")
  ),
  "colligative-properties-osmotic-pressure-and-abnormal-molar-mass": dynamic(
    () =>
      import("./colligative-properties-osmotic-pressure-and-abnormal-molar-mass")
  ),
};

export default solutionsTopicPages;
