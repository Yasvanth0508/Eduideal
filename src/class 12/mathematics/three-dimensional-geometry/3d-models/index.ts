import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/three-dimensional-geometry/${slug}.webp`;
export const geometry3DModels: Model3DItem[] = [
  {
    slug: "cosine-line",
    poster: poster("cosine-line"),
    title: "Angles with the Three Axes",
    category: "1.1 · Exercise 11.1",
    formula: "l² + m² + n² = 1",
    description: "Open the three angles between a line and the axes.",
    component: dynamic(() => import("./cosine-line")),
  },
  {
    slug: "running-point",
    poster: poster("running-point"),
    title: "A Point Runs Along a Line",
    category: "2.1 · Exercise 11.2",
    formula: "r = a + λ b",
    description:
      "Change λ and watch the point move from A along the direction b.",
    component: dynamic(() => import("./running-point")),
  },
  {
    slug: "angle-lines",
    poster: poster("angle-lines"),
    title: "Angle Between Two Lines",
    category: "2.2 · Exercise 11.2",
    formula: "cos θ = 19/21",
    description:
      "Look straight at the angle, and find the p that makes it 90°.",
    component: dynamic(() => import("./angle-lines")),
  },
  {
    slug: "shortest-gap",
    poster: poster("shortest-gap"),
    title: "Shortest Distance of Two Lines",
    category: "2.3 · Exercise 11.2",
    formula: "d = 3√2/2",
    description:
      "Slide two points along skew lines until the way between them is shortest.",
    component: dynamic(() => import("./shortest-gap")),
  },
];
