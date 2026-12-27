import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/continuity-and-differentiability/${slug}.webp`;
export const continuity3DModels: Model3DItem[] = [
  {
    slug: "broken-road",
    poster: poster("broken-road"),
    title: "The Broken Road",
    category: "1.1 · Exercise 5.1",
    formula: "left limit = right limit = f(c)",
    description:
      "Drive over a road with a cliff and over a road with a hole. Then tilt a ramp until the road is closed.",
    component: dynamic(() => import("./broken-road")),
  },
  {
    slug: "chain-gears",
    poster: poster("chain-gears"),
    title: "Chain Rule Gears",
    category: "2.2 · Exercise 5.2",
    formula: "dy/dx = dy/du · du/dx",
    description:
      "Each gear passes its speed on to the next one. The speeds are multiplied.",
    component: dynamic(() => import("./chain-gears")),
  },
  {
    slug: "product-box",
    poster: poster("product-box"),
    title: "The Growing Box",
    category: "2.3 · Exercise 5.5",
    formula: "(uvw)′ = u′vw + uv′w + uvw′",
    description:
      "Three edges grow, and three slabs appear. This is the product rule for three factors.",
    component: dynamic(() => import("./product-box")),
  },
  {
    slug: "moving-point",
    poster: poster("moving-point"),
    title: "Wheel and Thread",
    category: "3.2 · Exercise 5.6",
    formula: "dy/dx = (dy/dθ) / (dx/dθ)",
    description:
      "A nail in a rolling wheel and the end of a thread draw a path. See both speeds and the slope.",
    component: dynamic(() => import("./moving-point")),
  },
];
