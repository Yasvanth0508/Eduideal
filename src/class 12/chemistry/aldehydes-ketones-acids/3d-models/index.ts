import React from "react";
import dynamic from "next/dynamic";

export interface Model3DItem {
  slug: string;
  title: string;
  formula?: string;
  category?: string;
  description?: string;
  component: React.ComponentType<{ preview?: boolean }>;
}

const d = (
  fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>
) => dynamic(fn);

export const aldehydesKetonesAcids3DModels: Model3DItem[] = [
  {
    slug: "rosenmund-reduction",
    title: "Rosenmund Reduction",
    formula: "RCOCl + H₂ → RCHO + HCl",
    category: "Preparation of Aldehydes",
    description:
      "3D animated simulation showing H₂ dissociation on Pd/BaSO₄, C–Cl bond breaking, and C–H / H–Cl bond formation.",
    component: d(() => import("./rosenmund-reduction")),
  },
  {
    slug: "etard-reaction",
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
