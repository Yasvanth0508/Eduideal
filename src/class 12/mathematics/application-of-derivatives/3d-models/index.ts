import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) =>
  `/3d-posters/application-of-derivatives/${slug}.webp`;
export const derivatives3DModels: Model3DItem[] = [
  {
    slug: "growing-cube",
    poster: poster("growing-cube"),
    title: "The Growing Cube",
    category: "1.4 · Cube",
    formula: "V = x³, S = 6x²",
    description:
      "See the new layers on three faces and find the rate of the volume and of the surface.",
    component: dynamic(() => import("./growing-cube")),
  },
  {
    slug: "balloon",
    poster: poster("balloon"),
    title: "The Balloon",
    category: "1.4 · Sphere",
    formula: "V = (4/3)πr³",
    description:
      "Pump a balloon, peel off its new skin and watch an air bubble under water.",
    component: dynamic(() => import("./balloon")),
  },
  {
    slug: "sand-cone",
    poster: poster("sand-cone"),
    title: "The Sand Cone",
    category: "1.5 · Cone",
    formula: "V = 12πh³",
    description:
      "Sand falls from a pipe. The cone always keeps its shape while it grows.",
    component: dynamic(() => import("./sand-cone")),
  },
];
