import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

const poster = (slug: string) => `/3d-posters/probability/${slug}.webp`;
export const probability3DModels: Model3DItem[] = [
  {
    slug: "dice-city",
    poster: poster("dice-city"),
    title: "The City of 36 Towers",
    category: "1.1 · Exercise 13.1",
    formula: "P(E | F) = n(E ∩ F) / n(F)",
    description:
      "Every result of two dice is a tower. The given event takes towers away. Then count the towers that are left.",
    component: dynamic(() => import("./dice-city")),
  },
  {
    slug: "grade-blocks",
    poster: poster("grade-blocks"),
    title: "Areas of a School",
    category: "2.1 · Exercise 13.3",
    formula: "0.6 · 0.3 + 0.4 · 0.2 = 0.26",
    description:
      "Width times depth is a probability. Put the blocks with an A grade side by side and read the share.",
    component: dynamic(() => import("./grade-blocks")),
  },
  {
    slug: "two-bags",
    poster: poster("two-bags"),
    title: "Which Bag Was It?",
    category: "2.2 · Exercise 13.3",
    formula: "P(bag I | red) = 2/3",
    description:
      "Open two bags with 8 balls each. Take the black balls away and see from which bag the red balls come.",
    component: dynamic(() => import("./two-bags")),
  },
];
