import dynamic from "next/dynamic";
import React from "react";

export const dAndFBlockElementsTopicPages: Record<string, React.ComponentType> = {
  "position-in-the-periodic-table-and-electronic-configuration": dynamic(
    () => import("./position-in-the-periodic-table-and-electronic-configuration")
  ),
  "physical-properties": dynamic(() => import("./physical-properties")),
  "ionisation-enthalpy-and-standard-electrode-potential": dynamic(
    () => import("./ionisation-enthalpy-and-standard-electrode-potential")
  ),
  "oxidation-states-fajans-rule-and-oxides-of-transition-elements": dynamic(
    () => import("./oxidation-states-fajans-rule-and-oxides-of-transition-elements")
  ),
  "colour-magnetic-properties-and-complex-formation": dynamic(
    () => import("./colour-magnetic-properties-and-complex-formation")
  ),
  "important-compounds-kmno4-and-k2cr2o7": dynamic(
    () => import("./important-compounds-kmno4-and-k2cr2o7")
  ),
  "lanthanoids": dynamic(() => import("./lanthanoids")),
  "actinoids": dynamic(() => import("./actinoids")),
  "catalysis-alloys-interstitial-compounds-and-applications": dynamic(
    () => import("./catalysis-alloys-interstitial-compounds-and-applications")
  ),
};
