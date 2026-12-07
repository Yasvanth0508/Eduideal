import dynamic from "next/dynamic";
import React from "react";

export const coordinationCompoundsTopicPages: Record<string, React.ComponentType> = {
  "molecular-addition-compounds-and-double-salts": dynamic(
    () => import("./molecular-addition-compounds-and-double-salts")
  ),
  "some-important-terms": dynamic(() => import("./some-important-terms")),
  "types-of-ligands": dynamic(() => import("./types-of-ligands")),
  "ligand-names-and-charges": dynamic(
    () => import("./ligand-names-and-charges")
  ),
  "werners-theory-of-coordination-compounds": dynamic(
    () => import("./werners-theory-of-coordination-compounds")
  ),
  "effective-atomic-number-and-coordination-number": dynamic(
    () => import("./effective-atomic-number-and-coordination-number")
  ),
  "iupac-nomenclature": dynamic(() => import("./iupac-nomenclature")),
  "isomerism": dynamic(() => import("./isomerism")),
  "valence-bond-theory": dynamic(() => import("./valence-bond-theory")),
  "crystal-field-theory-colour-stability-and-applications": dynamic(
    () => import("./crystal-field-theory-colour-stability-and-applications")
  ),
};

export default coordinationCompoundsTopicPages;
