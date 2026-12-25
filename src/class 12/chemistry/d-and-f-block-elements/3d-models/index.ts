import React from "react";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export type { Model3DItem };

const d = (
  fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>
) => dynamic(fn);

export const dAndFBlockElements3DModels: Model3DItem[] = [
  {
    slug: "d-block-electron-visualizer",
    poster: "/3d-posters/d-and-f-block-elements/d-block-electron-visualizer.webp",
    title: "d-Block Elements (3d Series)",
    formula: "(n−1)d¹⁻¹⁰ ns¹⁻²",
    category: "Electronic Configuration",
    description:
      "Rotatable 3D shell model of 3d transition elements (Sc to Zn) showing inner-shell, penultimate 3d, and outer 4s electrons with hover identification.",
    component: d(() => import("./d-block-electron-visualizer")),
  },
  {
    slug: "f-block-electron-visualizer",
    poster: "/3d-posters/d-and-f-block-elements/f-block-electron-visualizer.webp",
    title: "f-Block Elements (Lanthanoids & Actinoids)",
    formula: "(n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²",
    category: "Electronic Configuration",
    description:
      "Rotatable 3D shell model of all 28 f-block elements (Ce–Lu and Th–Lr) showing inner, 4f/5f, penultimate d, and outermost s electrons with hover identification.",
    component: d(() => import("./f-block-electron-visualizer")),
  },
];

export const dAndFBlockElements3DModelsMap: Record<string, Model3DItem> =
  Object.fromEntries(dAndFBlockElements3DModels.map((m) => [m.slug, m]));

export default dAndFBlockElements3DModels;
