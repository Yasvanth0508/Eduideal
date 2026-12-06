import dynamic from "next/dynamic";
import React from "react";

export const dAndFBlockElementsTopicPages: Record<string, React.ComponentType> = {
  "position-classification-and-electronic-configuration": dynamic(
    () => import("./position-classification-and-electronic-configuration")
  ),
  "general-physical-properties-and-trends": dynamic(
    () => import("./general-physical-properties-and-trends")
  ),
  "atomic-and-ionic-radii-screening-and-oxidation-states": dynamic(
    () => import("./atomic-and-ionic-radii-screening-and-oxidation-states")
  ),
  "ionisation-enthalpy-and-its-trends": dynamic(
    () => import("./ionisation-enthalpy-and-its-trends")
  ),
  "standard-electrode-potential-and-redox-behaviour": dynamic(
    () => import("./standard-electrode-potential-and-redox-behaviour")
  ),
  "magnetic-properties": dynamic(() => import("./magnetic-properties")),
  "coloured-compounds-complex-formation-and-catalytic-properties": dynamic(
    () => import("./coloured-compounds-complex-formation-and-catalytic-properties")
  ),
  "interstitial-compounds-alloys-oxides-and-oxoanions": dynamic(
    () => import("./interstitial-compounds-alloys-oxides-and-oxoanions")
  ),
  "preparation-and-properties-of-kmno4-k2cr2o7-and-chromyl-chloride": dynamic(
    () => import("./preparation-and-properties-of-kmno4-k2cr2o7-and-chromyl-chloride")
  ),
  "lanthanoids-and-actinoids": dynamic(
    () => import("./lanthanoids-and-actinoids")
  ),
};

export default dAndFBlockElementsTopicPages;
