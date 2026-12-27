import type { ChapterItem } from "../physics/chapters";

export const mathematicsChapters: ChapterItem[] = [
  {
    id: "math-c06",
    slug: "application-of-derivatives",
    title: "Application of Derivatives",
    order: 6,
    description: "Unit - 06: Application of Derivatives",
    topics: [
      {
        id: "math-c06-t01",
        slug: "rate-of-change-of-quantities",
        title: "Rate of Change of Quantities",
        order: 1,
        description:
          "For Exercise 6.1: rates, the chain rule, growing shapes, and marginal cost and revenue.",
      },
      {
        id: "math-c06-t02",
        slug: "increasing-and-decreasing-functions",
        title: "Increasing and Decreasing Functions",
        order: 2,
        description:
          "For Exercise 6.2: the sign of the derivative shows where a function climbs and where it falls.",
      },
      {
        id: "math-c06-t03",
        slug: "maxima-and-minima",
        title: "Maxima and Minima",
        order: 3,
        description:
          "For Exercise 6.3 and the Miscellaneous Exercise: hills, valleys, closed intervals and word problems.",
      },
    ],
  },
  {
    id: "math-c08",
    slug: "application-of-integrals",
    title: "Application of Integrals",
    order: 8,
    description: "Unit - 08: Application of Integrals",
    topics: [
      {
        id: "math-c08-t01",
        slug: "area-under-simple-curves",
        title: "Area under Simple Curves",
        order: 1,
        description:
          "For Exercise 8.1: upright strips, flat strips, circle and ellipse.",
      },
      {
        id: "math-c08-t02",
        slug: "curves-that-cross-the-axis",
        title: "Curves that Cross the Axis",
        order: 2,
        description:
          "For the Miscellaneous Exercise: parts below the axis and curves with a modulus.",
      },
    ],
  },
];

export default mathematicsChapters;
