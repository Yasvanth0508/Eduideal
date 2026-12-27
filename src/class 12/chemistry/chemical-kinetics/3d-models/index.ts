import { ABOUT } from "./about";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";
export type { Model3DItem };

export const chemicalKinetics3DModels: Model3DItem[] = [
  {
    slug: "reaction-rate",
    title: ABOUT["reaction-rate"].title,
    poster: "/3d-posters/chemical-kinetics/reaction-rate.webp",
    category: "1.2–2.5 · Concentration",
    formula: "R → P",
    description:
      "Track reactant loss and product formation, then compare the two average rates.",
    component: dynamic(() => import("./reaction-rate")),
  },
  {
    slug: "rate-factors",
    title: ABOUT["rate-factors"].title,
    poster: "/3d-posters/chemical-kinetics/rate-factors.webp",
    category: "3.1–3.6 · Rate factors",
    formula: "Six experiments",
    description:
      "Change the reactants, concentration, temperature, catalyst, surface area or light.",
    component: dynamic(() => import("./rate-factors")),
  },
  {
    slug: "molecularity",
    title: ABOUT["molecularity"].title,
    poster: "/3d-posters/chemical-kinetics/molecularity.webp",
    category: "5.1–5.4 · Molecularity",
    formula: "One, two or three particles",
    description:
      "Compare elementary steps and identify the slow step in peroxide decomposition.",
    component: dynamic(() => import("./molecularity")),
  },
  {
    slug: "energy-profile",
    poster: "/3d-posters/chemical-kinetics/energy-profile.webp",
    title: ABOUT["energy-profile"].title,
    category: "9.2 · Energy profile",
    formula: "H₂ + I₂ → 2HI",
    description:
      "Follow the atoms over the activation barrier and inspect the transition state.",
    component: dynamic(() => import("./energy-profile")),
  },
  {
    slug: "kinetic-energy",
    poster: "/3d-posters/chemical-kinetics/kinetic-energy.webp",
    title: ABOUT["kinetic-energy"].title,
    category: "9.3 · Kinetic energy distribution",
    formula: "T and T + 10 K",
    description:
      "Compare two gas samples and highlight molecules above the energy threshold.",
    component: dynamic(() => import("./kinetic-energy")),
  },
  {
    slug: "activation-threshold",
    title: ABOUT["activation-threshold"].title,
    poster: "/3d-posters/chemical-kinetics/activation-threshold.webp",
    category: "9.4–9.5 · Energy barriers",
    formula: "H₂ + I₂ → 2HI",
    description:
      "Compare the energy supplied by a collision with the energy needed to react.",
    component: dynamic(() => import("./activation-threshold")),
  },
  {
    slug: "collision-theory",
    title: ABOUT["collision-theory"].title,
    poster: "/3d-posters/chemical-kinetics/collision-theory.webp",
    category: "9.7–9.9 · Collisions",
    formula: "Energy and orientation",
    description:
      "Explore collision frequency and see why some energetic collisions still fail.",
    component: dynamic(() => import("./collision-theory")),
  },
  {
    slug: "catalysts",
    title: ABOUT["catalysts"].title,
    poster: "/3d-posters/chemical-kinetics/catalysts.webp",
    category: "10.1–10.5 · Catalysts",
    formula: "A + B → AB",
    description:
      "Compare uncatalysed, accelerated and inhibited reactions and their energy profiles.",
    component: dynamic(() => import("./catalysts")),
  },
];
