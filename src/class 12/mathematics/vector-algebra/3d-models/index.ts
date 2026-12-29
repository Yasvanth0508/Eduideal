import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) => `/3d-posters/vector-algebra/${slug}.webp`;
export const vector3DModels: Model3DItem[] = [
  {
    slug: "vector-box",
    poster: poster("vector-box"),
    title: "Three Steps, One Way",
    category: "1.3 · Exercise 10.2",
    formula: "|a| = √(1² + 2² + 3²)",
    description:
      "A drone flies one step along each axis. Then it takes the straight way: the vector.",
    component: dynamic(() => import("./vector-box")),
  },
  {
    slug: "cross-pole",
    poster: poster("cross-pole"),
    title: "The Field and the Pole",
    category: "2.3 · Exercise 10.4",
    formula: "|a × b| = area",
    description:
      "Two arrows make a field. The cross product stands on it like a pole. Its length is the area.",
    component: dynamic(() => import("./cross-pole")),
  },
];
