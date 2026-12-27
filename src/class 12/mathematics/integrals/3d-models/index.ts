import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) => `/3d-posters/integrals/${slug}.webp`;
export const integration3DModels: Model3DItem[] = [
  {
    slug: "parallel-roads",
    poster: poster("parallel-roads"),
    title: "Many Roads, One Slope",
    category: "1.1 · Exercise 7.1",
    formula: "∫ 2x dx = x² + C",
    description:
      "Lift a road up and down. The slope stays the same at every place. This is why we write + C.",
    component: dynamic(() => import("./parallel-roads")),
  },
  {
    slug: "water-ramp",
    poster: poster("water-ramp"),
    title: "The Filling Tank",
    category: "4.1 · Exercise 7.8",
    formula: "∫ f(x) dx = F(b) − F(a)",
    description:
      "The area below the line flows into a tank. The water in the tank is the integral.",
    component: dynamic(() => import("./water-ramp")),
  },
  {
    slug: "two-halves",
    poster: poster("two-halves"),
    title: "Two Equal Parts",
    category: "4.3 · Exercise 7.10",
    formula: "∫ f(x) dx = ∫ f(a − x) dx",
    description:
      "Turn the orange part of the rectangle. It lies exactly on the blue part.",
    component: dynamic(() => import("./two-halves")),
  },
];
