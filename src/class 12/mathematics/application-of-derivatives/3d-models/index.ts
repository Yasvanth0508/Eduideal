import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/application-of-derivatives/${slug}.webp`;
export const derivatives3DModels: Model3DItem[] = [
  {
    slug: "growing-cube",
    poster: poster("growing-cube"),
    title: "The Growing Cube",
    category: "1.3 · Cube",
    formula: "V = x³, S = 6x²",
    description:
      "See the new layers on three faces and find the rate of the volume and of the surface.",
    component: dynamic(() => import("./growing-cube")),
  },
  {
    slug: "balloon",
    poster: poster("balloon"),
    title: "The Balloon",
    category: "1.3 · Sphere",
    formula: "V = (4/3)πr³",
    description:
      "Pump a balloon, peel off its new skin and watch an air bubble under water.",
    component: dynamic(() => import("./balloon")),
  },
  {
    slug: "sand-cone",
    poster: poster("sand-cone"),
    title: "The Sand Cone",
    category: "1.4 · Cone",
    formula: "V = 12πh³",
    description:
      "Sand falls from a pipe. The cone always keeps its shape while it grows.",
    component: dynamic(() => import("./sand-cone")),
  },
  {
    slug: "open-box",
    poster: poster("open-box"),
    title: "The Open Box",
    category: "3.4 · Exercise 6.3",
    formula: "V = x(L − 2x)(B − 2x)",
    description:
      "Cut the corners of a sheet, fold it up and find the largest box.",
    component: dynamic(() => import("./open-box")),
  },
  {
    slug: "tin-can",
    poster: poster("tin-can"),
    title: "The Best Can",
    category: "3.4 · Exercise 6.3",
    formula: "h = 2r",
    description:
      "Change the radius of a can with the same metal, or with the same volume.",
    component: dynamic(() => import("./tin-can")),
  },
  {
    slug: "cone-in-sphere",
    poster: poster("cone-in-sphere"),
    title: "The Cone in the Sphere",
    category: "3.4 · Exercise 6.3",
    formula: "h = 4R/3",
    description:
      "Move the base of a cone inside a glass sphere and find the largest cone.",
    component: dynamic(() => import("./cone-in-sphere")),
  },
  {
    slug: "cylinder-inside",
    poster: poster("cylinder-inside"),
    title: "The Cylinder Inside",
    category: "3.4 · Miscellaneous",
    formula: "V = πr²h",
    description: "Find the largest cylinder in a sphere and in a cone.",
    component: dynamic(() => import("./cylinder-inside")),
  },
  {
    slug: "three-cones",
    poster: poster("three-cones"),
    title: "Three Cone Problems",
    category: "3.4 · Exercise 6.3",
    formula: "V = (1/3)πr²h",
    description:
      "Same volume, same slant height, same surface: three different best cones.",
    component: dynamic(() => import("./three-cones")),
  },
  {
    slug: "water-tank",
    poster: poster("water-tank"),
    title: "The Cheapest Tank",
    category: "3.4 · Miscellaneous",
    formula: "C = 280 + 180(x + 4/x)",
    description: "Change the base of an open tank and watch the cost.",
    component: dynamic(() => import("./water-tank")),
  },
  {
    slug: "wheat-tank",
    poster: poster("wheat-tank"),
    title: "The Wheat Tank",
    category: "Rates · Miscellaneous",
    formula: "V = 100πh",
    description:
      "Wheat falls into a round tank. Each hour adds the same layer.",
    component: dynamic(() => import("./wheat-tank")),
  },
];
