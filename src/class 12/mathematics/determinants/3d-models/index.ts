import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const determinants3DModels: Model3DItem[] = [
  {
    slug: "growing-box",
    poster: "/3d-posters/determinants/growing-box.webp",
    title: "The Growing Box",
    category: "1.3 · Exercise 4.1",
    formula: "|3A| = 27 |A|",
    description:
      "The determinant is the volume of a box. Make all edges 3 times as long and count the boxes.",
    component: dynamic(() => import("./growing-box")),
  },
  {
    slug: "three-planes",
    poster: "/3d-posters/determinants/three-planes.webp",
    title: "Three Planes",
    category: "3.2 · Exercise 4.5",
    formula: "AX = B",
    description:
      "Every equation with x, y and z is a plane. See three planes with one common point, and three planes without one.",
    component: dynamic(() => import("./three-planes")),
  },
];
