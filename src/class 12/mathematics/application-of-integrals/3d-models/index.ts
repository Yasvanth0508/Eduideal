import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/application-of-integrals/${slug}.webp`;
export const integrals3DModels: Model3DItem[] = [
  {
    slug: "strip-blocks",
    poster: poster("strip-blocks"),
    title: "Strips Under a Curve",
    category: "1.1 · Integral",
    formula: "A = ∫ y dx",
    description:
      "Cut the region into more and more blocks and watch the gaps disappear.",
    component: dynamic(() => import("./strip-blocks")),
  },
  {
    slug: "ellipse-plate",
    poster: poster("ellipse-plate"),
    title: "The Ellipse in Four Quarters",
    category: "1.4 · Exercise 8.1",
    formula: "A = πab",
    description:
      "Fill one quarter of an ellipse with strips. The other three are mirror pictures.",
    component: dynamic(() => import("./ellipse-plate")),
  },
  {
    slug: "above-below",
    poster: poster("above-below"),
    title: "Above and Below the Axis",
    category: "2.1 · Miscellaneous",
    formula: "A = |∫ below| + ∫ above",
    description:
      "Blocks stand on a glass plate or hang below it. Both count as area.",
    component: dynamic(() => import("./above-below")),
  },
];
