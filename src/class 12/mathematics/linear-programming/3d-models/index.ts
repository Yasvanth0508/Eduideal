import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) => `/3d-posters/linear-programming/${slug}.webp`;
export const programming3DModels: Model3DItem[] = [
  {
    slug: "cut-sheet",
    poster: poster("cut-sheet"),
    title: "Each Rule Cuts the Sheet",
    category: "1.2 · Feasible region",
    formula: "x + 2y ≤ 10, 3x + y ≤ 15",
    description:
      "Every constraint cuts a piece away. What is left is the feasible region.",
    component: dynamic(() => import("./cut-sheet")),
  },
  {
    slug: "z-roof",
    poster: poster("z-roof"),
    title: "Z as a Roof over the Region",
    category: "1.3 · Corner points",
    formula: "Z = 3x + 4y",
    description: "See why the largest value of Z is always at a corner point.",
    component: dynamic(() => import("./z-roof")),
  },
];
