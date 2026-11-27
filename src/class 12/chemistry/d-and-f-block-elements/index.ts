import dynamic from "next/dynamic";
import React from "react";

export const dAndFBlockElementsTopicPages: Record<string, React.ComponentType> = {
  "position-classification-and-electronic-configuration": dynamic(
    () => import("./position-classification-and-electronic-configuration")
  ),
  "physical-properties-and-periodic-trends": dynamic(
    () => import("./physical-properties-and-periodic-trends")
  ),
  "oxidation-states-and-disproportionation": dynamic(
    () => import("./oxidation-states-and-disproportionation")
  ),
  "standard-electrode-potentials-and-redox-stability": dynamic(
    () => import("./standard-electrode-potentials-and-redox-stability")
  ),
  "magnetism-colour-complexes-catalysis-interstitial-compounds-and-alloys": dynamic(
    () =>
      import(
        "./magnetism-colour-complexes-catalysis-interstitial-compounds-and-alloys"
      )
  ),
  "oxides-and-oxoanions-of-transition-metals": dynamic(
    () => import("./oxides-and-oxoanions-of-transition-metals")
  ),
  "potassium-permanganate": dynamic(() => import("./potassium-permanganate")),
  "potassium-dichromate": dynamic(() => import("./potassium-dichromate")),
  "the-lanthanoids": dynamic(() => import("./the-lanthanoids")),
  "the-actinoids-comparison-and-applications": dynamic(
    () => import("./the-actinoids-comparison-and-applications")
  ),
};
