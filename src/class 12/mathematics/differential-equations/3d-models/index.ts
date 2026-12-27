import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/differential-equations/${slug}.webp`;
export const equation3DModels: Model3DItem[] = [
  {
    slug: "level-path",
    poster: poster("level-path"),
    title: "One Height, One Path",
    category: "1.2 · Exercise 9.3",
    formula: "y dy = x dx  →  y² − x² = C",
    description:
      "Every solution is a path at one fixed height. Another C is another height.",
    component: dynamic(() => import("./level-path")),
  },
  {
    slug: "air-balloon",
    poster: poster("air-balloon"),
    title: "The Balloon",
    category: "2.1 · Exercise 9.3",
    formula: "dV/dt = 84π  →  r³ = 63t + 27",
    description:
      "The same air comes every second. Watch how the volume and the radius grow.",
    component: dynamic(() => import("./air-balloon")),
  },
];
