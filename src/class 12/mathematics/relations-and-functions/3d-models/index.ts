import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/relations-and-functions/${slug}.webp`;
export const relations3DModels: Model3DItem[] = [
  {
    slug: "class-trays",
    poster: poster("class-trays"),
    title: "Balls in Equivalence Classes",
    category: "1.3 · Exercise 1.1",
    formula: "[a] = {x : (x, a) ∈ R}",
    description:
      "Numbered balls roll into trays. Related numbers always share a tray.",
    component: dynamic(() => import("./class-trays")),
  },
  {
    slug: "marble-jars",
    poster: poster("marble-jars"),
    title: "Marbles and Jars",
    category: "2.1 · Exercise 1.2",
    formula: "f: A → B",
    description:
      "Every marble falls into one jar. Two marbles in a jar break one-one, an empty jar breaks onto.",
    component: dynamic(() => import("./marble-jars")),
  },
];
