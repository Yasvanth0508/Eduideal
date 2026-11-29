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
    title: "Homogeneous & Heterogeneous Mixtures",
    formula: "1 Phase vs 2 Phases",
    category: "Introduction to Solutions",
    description:
      "Compare uniform molecular dispersion in a single-phase homogeneous solution against visibly separated oil-and-water layers in a heterogeneous mixture.",
    component: d(() => import("./homogeneous-hetrogeneous")),
  },
  {
    slug: "types-of-solutions",
    title: "Types of Solutions",
    formula: "Solid · Liquid · Gaseous",
    category: "Types of Solutions",
    description:
      "Explore all nine solute–solvent combinations across gaseous, liquid, and solid solutions.",
    component: d(() => import("./types-of-solutions")),
  },
];

export default solutions3DModels;
