import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";
export type { Model3DItem };

export const chemicalKinetics3DModels: Model3DItem[] = [
  {
    slug: "energy-profile",
    poster: "/3d-posters/chemical-kinetics/energy-profile.webp",
    title: "Reaction pathway",
    category: "9.2 · Energy profile",
    formula: "H₂ + I₂ → 2HI",
    description:
      "Follow the atoms over the activation barrier and inspect the transition state.",
    component: dynamic(() => import("./kinetics-lab").then((m) => m.Pathway)),
  },
  {
    slug: "kinetic-energy",
    poster: "/3d-posters/chemical-kinetics/kinetic-energy.webp",
    title: "Molecular motion",
    category: "9.3 · Kinetic energy distribution",
    formula: "T and T + 10 K",
    description:
      "Compare two gas samples and highlight molecules above the energy threshold.",
    component: dynamic(() => import("./kinetics-lab").then((m) => m.Gas)),
  },
];
