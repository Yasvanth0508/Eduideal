import React from "react";
import dynamic from "next/dynamic";

export interface Model3DItem {
  slug: string;
  title: string;
  formula?: string;
  category?: string;
  description?: string;
  /** Small still picture for the gallery, so browsing loads no 3D code. */
  poster?: string;
  component: React.ComponentType<{ preview?: boolean }>;
}

const d = (
  fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>
) => dynamic(fn);

export const aldehydesKetonesAcids3DModels: Model3DItem[] = [
  {
    slug: "rosenmund-reduction",
    poster: "/3d-posters/aldehydes-ketones-acids/rosenmund-reduction.webp",
    title: "Rosenmund Reduction",
    formula: "RCOCl + H₂ → RCHO + HCl",
    category: "Preparation of Aldehydes",
    description:
      "3D animated simulation showing H₂ dissociation on Pd/BaSO₄, C–Cl bond breaking, and C–H / H–Cl bond formation.",
    component: d(() => import("./rosenmund-reduction")),
  },
  {
    slug: "etard-reaction",
    poster: "/3d-posters/aldehydes-ketones-acids/etard-reaction.webp",
    title: "Etard Reaction",
    formula: "C₆H₅CH₃ → C₆H₅CHO",
    category: "Preparation of Aldehydes",
    description:
      "3D animated simulation showing toluene oxidation by chromyl chloride (CrO₂Cl₂) to the Etard chromium complex and hydrolysis to benzaldehyde.",
    component: d(() => import("./etard-reaction")),
  },
];

export const aldehydesKetonesAcids3DModelsMap: Record<string, Model3DItem> =
  Object.fromEntries(aldehydesKetonesAcids3DModels.map((item) => [item.slug, item]));

export default aldehydesKetonesAcids3DModels;
