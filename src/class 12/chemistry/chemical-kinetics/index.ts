import dynamic from "next/dynamic";
import React from "react";

export const chemicalKineticsTopicPages: Record<string, React.ComponentType> = {
  "rate-of-reaction": dynamic(() => import("./rate-of-reaction")),
  "rate-law-order-molecularity-rate-constant": dynamic(
    () => import("./rate-law-order-molecularity-rate-constant")
  ),
  "finding-order-and-rate-law-from-data": dynamic(
    () => import("./finding-order-and-rate-law-from-data")
  ),
  "integrated-rate-equations-and-half-life": dynamic(
    () => import("./integrated-rate-equations-and-half-life")
  ),
  "first-order-numericals": dynamic(() => import("./first-order-numericals")),
  "pseudo-first-order-reactions": dynamic(
    () => import("./pseudo-first-order-reactions")
  ),
  "temperature-dependence-arrhenius-equation-activation-energy": dynamic(
    () =>
      import("./temperature-dependence-arrhenius-equation-activation-energy")
  ),
  "arrhenius-numericals": dynamic(() => import("./arrhenius-numericals")),
  "collision-theory-and-catalysis": dynamic(
    () => import("./collision-theory-and-catalysis")
  ),
};
