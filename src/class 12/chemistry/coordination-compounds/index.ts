import dynamic from "next/dynamic";
import React from "react";

export const coordinationCompoundsTopicPages: Record<string, React.ComponentType> = {
  "molecular-addition-compounds-and-types": dynamic(
    () => import("./molecular-addition-compounds-and-types")
  ),
  "important-terms": dynamic(() => import("./important-terms")),
  "types-of-ligands": dynamic(() => import("./types-of-ligands")),
  "werners-theory": dynamic(() => import("./werners-theory")),
  "effective-atomic-number-and-coordination-numbers": dynamic(
    () => import("./effective-atomic-number-and-coordination-numbers")
  ),
  "iupac-nomenclature-and-oxidation-number-calculations": dynamic(
    () => import("./iupac-nomenclature-and-oxidation-number-calculations")
  ),
  "isomerism": dynamic(() => import("./isomerism")),
  "valence-bond-theory": dynamic(() => import("./valence-bond-theory")),
  "crystal-field-theory": dynamic(() => import("./crystal-field-theory")),
  "bonding-in-carbonyls-stability-and-applications": dynamic(
    () => import("./bonding-in-carbonyls-stability-and-applications")
  ),
};

export default coordinationCompoundsTopicPages;
