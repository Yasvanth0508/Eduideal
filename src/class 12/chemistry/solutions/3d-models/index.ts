import { ABOUT } from "./about";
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
    title: ABOUT["homogeneous-hetrogeneous"].title,
    formula: "1 phase or 2 phases",
    category: "Introduction to Solutions",
    description:
      "Take samples from salt water and from oil on water, and see which mixture is the same everywhere.",
    component: d(() => import("./homogeneous-hetrogeneous")),
  },
  {
    slug: "types-of-solutions",
    poster: "/3d-posters/solutions/types-of-solutions.webp",
    title: ABOUT["types-of-solutions"].title,
    formula: "Solid · Liquid · Gaseous",
    category: "Types of Solutions",
    description:
      "See a gas, a liquid and a solid as solute in nitrogen, in water and in a metal: nine real examples.",
    component: d(() => import("./types-of-solutions")),
  },
  {
    slug: "dissolution",
    poster: "/3d-posters/solutions/dissolution.webp",
    title: ABOUT["dissolution"].title,
    formula: "NaCl(s) → Na⁺(aq) + Cl⁻(aq)",
    category: "Solubility",
    description:
      "Watch water molecules pull Na⁺ and Cl⁻ out of a crystal and turn the correct side to each ion.",
    component: d(() => import("./dissolution")),
  },
  {
    slug: "saturated-unsaturated",
    poster: "/3d-posters/solutions/saturated-unsaturated.webp",
    title: ABOUT["saturated-unsaturated"].title,
    formula: "Solute(s) ⇌ solution",
    category: "Solubility",
    description:
      "Add salt to 100 g of water. At 36 g the water is full, and the rest stays as a solid in equilibrium.",
    component: d(() => import("./saturated-unsaturated")),
  },
  {
    slug: "crystallization",
    poster: "/3d-posters/solutions/crystallization.webp",
    title: ABOUT["crystallization"].title,
    formula: "Cooling · Evaporation",
    category: "Solubility",
    description:
      "Cool a hot solution or let its water evaporate, and watch pure blue crystals grow.",
    component: d(() => import("./crystallization")),
  },
  {
    slug: "carbonated-beverage",
    poster: "/3d-posters/solutions/carbonated-beverage.webp",
    title: ABOUT["carbonated-beverage"].title,
    formula: "p = Kₕ · x",
    category: "Solubility of Gases",
    description:
      "Open the bottle and watch CO₂ leave the drink. Then press a piston and see p = K·x at work.",
    component: d(() => import("./carbonated-beverage")),
  },
  {
    slug: "scuba-divers",
    poster: "/3d-posters/solutions/scuba-divers.webp",
    title: ABOUT["scuba-divers"].title,
    formula: "p(N₂) ↑ → x(N₂) ↑",
    category: "Solubility of Gases",
    description:
      "Dive to 40 m, see nitrogen dissolve in the blood, and find out why a fast way up is dangerous.",
    component: d(() => import("./scuba-divers")),
  },
  {
    slug: "mountain-climbing-anoxia",
    poster: "/3d-posters/solutions/mountain-climbing-anoxia.webp",
    title: ABOUT["mountain-climbing-anoxia"].title,
    formula: "p(O₂) ↓ → x(O₂) ↓",
    category: "Solubility of Gases",
    description:
      "Climb to 7500 m and compare the oxygen in the same box of air and in the blood.",
    component: d(() => import("./mountain-climbing-anoxia")),
  },
  {
    slug: "osmosis-reverse-osmosis",
    poster: "/3d-posters/solutions/osmosis-reverse-osmosis.webp",
    title: ABOUT["osmosis-reverse-osmosis"].title,
    formula: "π = CRT",
    category: "Colligative Properties",
    description:
      "Follow water molecules through the holes of a membrane, then press them back to get pure water.",
    component: d(() => import("./osmosis-reverse-osmosis")),
  },
];

export default solutions3DModels;
