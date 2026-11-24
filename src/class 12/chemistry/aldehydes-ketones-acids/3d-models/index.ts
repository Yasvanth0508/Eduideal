import React from "react";
import dynamic from "next/dynamic";

export interface Model3DItem {
  slug: string;
  title: string;
  formula?: string;
  category?: string;
  description?: string;
  component: React.ComponentType;
}

const d = (fn: () => Promise<{ default: React.ComponentType }>) =>
  dynamic(fn);

export const aldehydesKetonesAcids3DModels: Model3DItem[] = [
  {
    slug: "aldol-product-3-hydroxybutanal",
    title: "Aldol Product: 3-Hydroxybutanal",
    formula: "CH₃CH(OH)CH₂CHO",
    category: "Reaction Mechanisms",
    description:
      "3D structure of the aldol product showing β-OH, α-carbon, and the relationship that drives dehydration to but-2-enal.",
    component: d(() => import("./aldol-product-3-hydroxybutanal")),
  },
  {
    slug: "carbonyl-group-geometry",
    title: "Carbonyl Group Geometry & Polarity",
    formula: "R₂C=O",
    category: "Structure & Bonding",
    description:
      "Explore the trigonal planar sp² geometry, sideways p-orbital overlap, π-electron cloud, and polarity of the carbonyl bond.",
    component: d(() => import("./carbonyl-group-geometry")),
  },
];
