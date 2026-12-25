import React from "react";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export type { Model3DItem };

const d = (
  fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>
) => dynamic(fn);

export const solutions3DModels: Model3DItem[] = [
  {
    slug: "homogeneous-hetrogeneous",
    poster: "/3d-posters/solutions/homogeneous-hetrogeneous.webp",
    title: "Homogeneous & Heterogeneous Mixtures",
    formula: "1 Phase vs 2 Phases",
    category: "Introduction to Solutions",
    description:
      "Compare uniform molecular dispersion in a single-phase homogeneous solution against visibly separated oil-and-water layers in a heterogeneous mixture.",
    component: d(() => import("./homogeneous-hetrogeneous")),
  },
  {
    slug: "types-of-solutions",
    poster: "/3d-posters/solutions/types-of-solutions.webp",
    title: "Types of Solutions",
    formula: "Solid · Liquid · Gaseous",
    category: "Types of Solutions",
    description:
      "Explore all nine solute–solvent combinations across gaseous, liquid, and solid solutions.",
    component: d(() => import("./types-of-solutions")),
  },
  {
    slug: "dissolution",
    poster: "/3d-posters/solutions/dissolution.webp",
    title: "Dissolution Explorer",
    formula: "Solute + Solvent → Solution",
    category: "Solubility",
    description:
      "Add solute continuously to observe dispersion, rising concentration, and undissolved crystals past saturation.",
    component: d(() => import("./dissolution")),
  },
  {
    slug: "saturated-unsaturated",
    poster: "/3d-posters/solutions/saturated-unsaturated.webp",
    title: "Saturated vs Unsaturated Solution",
    formula: "Capacity Limit",
    category: "Solubility",
    description:
      "Watch a 3D lab assistant add solute from a spoon into water until saturation is reached and excess crystals settle.",
    component: d(() => import("./saturated-unsaturated")),
  },
  {
    slug: "crystallization",
    poster: "/3d-posters/solutions/crystallization.webp",
    title: "Crystallization Laboratory",
    formula: "Cooling · Evaporation",
    category: "Solubility",
    description:
      "Compare crystallization by cooling a hot saturated solution versus evaporating solvent to grow pure solid crystals.",
    component: d(() => import("./crystallization")),
  },
  {
    slug: "carbonated-beverage",
    poster: "/3d-posters/solutions/carbonated-beverage.webp",
    title: "Carbonated Beverage (Henry's Law)",
    formula: "p = Kₕ · x",
    category: "Solubility of Gases",
    description:
      "See how high CO₂ pressure keeps gas dissolved in a sealed soda bottle and how opening the cap causes rapid fizzing.",
    component: d(() => import("./carbonated-beverage")),
  },
  {
    slug: "scuba-divers",
    poster: "/3d-posters/solutions/scuba-divers.webp",
    title: "Scuba Divers & Bends (Henry's Law)",
    formula: "P ↑ ⇒ Solubility ↑",
    category: "Solubility of Gases",
    description:
      "Explore how underwater pressure dissolves N₂ in blood, why rapid ascent causes bends, and how Helium-diluted air prevents it.",
    component: d(() => import("./scuba-divers")),
  },
  {
    slug: "mountain-climbing-anoxia",
    poster: "/3d-posters/solutions/mountain-climbing-anoxia.webp",
    title: "Mountain Climbing — Anoxia (Henry's Law)",
    formula: "p_O₂ ↓ ⇒ [O₂] ↓",
    category: "Solubility of Gases",
    description:
      "Watch how decreasing O₂ partial pressure at high altitudes reduces blood oxygen concentration and causes anoxia.",
    component: d(() => import("./mountain-climbing-anoxia")),
  },
  {
    slug: "osmosis-reverse-osmosis",
    poster: "/3d-posters/solutions/osmosis-reverse-osmosis.webp",
    title: "Osmosis & Reverse Osmosis",
    formula: "SPM · P > π",
    category: "Colligative Properties",
    description:
      "Compare natural osmosis against pressure-driven reverse osmosis across a 3D semipermeable membrane.",
    component: d(() => import("./osmosis-reverse-osmosis")),
  },
];

export default solutions3DModels;
