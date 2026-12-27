import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const inverse3DModels: Model3DItem[] = [
  {
    slug: "giant-wheel",
    poster: "/3d-posters/inverse-trigonometric-functions/giant-wheel.webp",
    title: "The Giant Wheel",
    category: "1.1 · Exercise 2.1",
    formula: "sin⁻¹ x = angle with the height x",
    description:
      "Turn the wheel and look for a cabin at a given height or side way. The green part shows the principal branch.",
    component: dynamic(() => import("./giant-wheel")),
  },
];
