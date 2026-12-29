import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const matrices3DModels: Model3DItem[] = [
  {
    slug: "mirror-city",
    poster: "/3d-posters/matrices/mirror-city.webp",
    title: "The Mirror City",
    category: "3.1 · Exercise 3.3",
    formula: "A′ = A or A′ = −A",
    description:
      "Every entry is a tower. Move the towers to their mirror places and see when the city stays the same.",
    component: dynamic(() => import("./mirror-city")),
  },
];
