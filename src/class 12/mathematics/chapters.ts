import type { ChapterItem } from "../physics/chapters";

export const mathematicsChapters: ChapterItem[] = [
  {
    id: "math-c01",
    slug: "relations-and-functions",
    title: "Relations and Functions",
    order: 1,
    description: "Unit - 01: Relations and Functions",
    topics: [
      {
        id: "math-c01-t01",
        slug: "types-of-relations",
        title: "Types of Relations",
        order: 1,
        description:
          "For Exercise 1.1: reflexive, symmetric, transitive and equivalence relations.",
      },
      {
        id: "math-c01-t02",
        slug: "types-of-functions",
        title: "Types of Functions",
        order: 2,
        description:
          "For Exercise 1.2 and the Miscellaneous Exercise: one-one, onto and bijective functions.",
      },
    ],
  },
  {
    id: "math-c02",
    slug: "inverse-trigonometric-functions",
    title: "Inverse Trigonometric Functions",
    order: 2,
    description: "Unit - 02: Inverse Trigonometric Functions",
    topics: [
      {
        id: "math-c02-t01",
        slug: "principal-values",
        title: "Principal Values",
        order: 1,
        description:
          "For Exercise 2.1: which angle has this value? The six principal branches.",
      },
      {
        id: "math-c02-t02",
        slug: "properties-of-inverse-functions",
        title: "Properties of Inverse Functions",
        order: 2,
        description:
          "For Exercise 2.2 and the Miscellaneous Exercise: replace x, half and double angles, sums of two angles.",
      },
    ],
  },
  {
    id: "math-c03",
    slug: "matrices",
    title: "Matrices",
    order: 3,
    description: "Unit - 03: Matrices",
    topics: [
      {
        id: "math-c03-t01",
        slug: "order-and-equality",
        title: "Order and Equality",
        order: 1,
        description:
          "For Exercise 3.1: rows, columns, special matrices and equal matrices.",
      },
      {
        id: "math-c03-t02",
        slug: "operations-on-matrices",
        title: "Operations on Matrices",
        order: 2,
        description: "For Exercise 3.2: add, subtract and multiply matrices.",
      },
      {
        id: "math-c03-t03",
        slug: "transpose-and-inverse",
        title: "Transpose and Inverse",
        order: 3,
        description:
          "For Exercises 3.3, 3.4 and the Miscellaneous Exercise: transpose, symmetric matrices and the inverse.",
      },
    ],
  },
  {
    id: "math-c04",
    slug: "determinants",
    title: "Determinants",
    order: 4,
    description: "Unit - 04: Determinants",
    topics: [
      {
        id: "math-c04-t01",
        slug: "determinant-and-area",
        title: "Determinants and Area",
        order: 1,
        description:
          "Find the value of a determinant and use it for the area of a triangle",
      },
      {
        id: "math-c04-t02",
        slug: "cofactors-and-inverse",
        title: "Cofactors, Adjoint and Inverse",
        order: 2,
        description:
          "Minors, cofactors, the adjoint and the inverse of a matrix",
      },
      {
        id: "math-c04-t03",
        slug: "systems-of-equations",
        title: "Systems of Linear Equations",
        order: 3,
        description:
          "Solve equations with the inverse matrix and see when there is no solution",
      },
    ],
  },
  {
    id: "math-c05",
    slug: "continuity-and-differentiability",
    title: "Continuity and Differentiability",
    order: 5,
    description: "Unit - 05: Continuity and Differentiability",
    topics: [
      {
        id: "math-c05-t01",
        slug: "continuity",
        title: "Continuity",
        order: 1,
        description:
          "See when a graph has no gap, and find the letter that closes a gap",
      },
      {
        id: "math-c05-t02",
        slug: "derivative-rules",
        title: "Rules for Derivatives",
        order: 2,
        description:
          "Chain rule, product rule, implicit functions, exponential function and logarithm",
      },
      {
        id: "math-c05-t03",
        slug: "special-methods",
        title: "Special Methods",
        order: 3,
        description:
          "Logarithmic differentiation, parametric form and the second derivative",
      },
    ],
  },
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
    id: "math-c07",
    slug: "integrals",
    title: "Integrals",
    order: 7,
    description: "Unit - 07: Integrals",
    topics: [
      {
        id: "math-c07-t01",
        slug: "anti-derivatives",
        title: "Integration as Anti Derivative",
        order: 1,
        description:
          "Find the road from its slope, with a table and two easy rules",
      },
      {
        id: "math-c07-t02",
        slug: "substitution-and-special-integrals",
        title: "Substitution and Special Integrals",
        order: 2,
        description:
          "The chain rule backwards, trigonometric functions and completing the square",
      },
      {
        id: "math-c07-t03",
        slug: "partial-fractions-and-parts",
        title: "Partial Fractions and Integration by Parts",
        order: 3,
        description:
          "Split a fraction, use the product rule backwards, and integrate square roots",
      },
      {
        id: "math-c07-t04",
        slug: "definite-integrals",
        title: "Definite Integrals",
        order: 4,
        description:
          "Water in a tank: borders, substitution with new borders, and properties that save work",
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
  {
    id: "math-c09",
    slug: "differential-equations",
    title: "Differential Equations",
    order: 9,
    description: "Unit - 09: Differential Equations",
    topics: [
      {
        id: "math-c09-t01",
        slug: "order-degree-and-solutions",
        title: "Order, Degree and Solutions",
        order: 1,
        description:
          "Find order and degree, test a solution, and see general and particular solutions",
      },
      {
        id: "math-c09-t02",
        slug: "separable-equations",
        title: "Separate the Variables",
        order: 2,
        description:
          "Bring x and y to different sides, and solve questions about growth",
      },
      {
        id: "math-c09-t03",
        slug: "homogeneous-and-linear-equations",
        title: "Homogeneous and Linear Equations",
        order: 3,
        description:
          "Put y = vx, use the integrating factor, and choose the right method",
      },
    ],
  },
  {
    id: "math-c10",
    slug: "vector-algebra",
    title: "Vector Algebra",
    order: 10,
    description: "Unit - 10: Vector Algebra",
    topics: [
      {
        id: "math-c10-t01",
        slug: "vectors-and-their-parts",
        title: "Vectors and Their Parts",
        order: 1,
        description:
          "Arrows with length and direction: parts, sum, unit vector and points on a line",
      },
      {
        id: "math-c10-t02",
        slug: "products-of-vectors",
        title: "Products of Vectors",
        order: 2,
        description:
          "Dot product as a shadow and cross product as the area of a field",
      },
    ],
  },
  {
    id: "math-c11",
    slug: "three-dimensional-geometry",
    title: "Three Dimensional Geometry",
    order: 11,
    description: "Unit - 11: Three Dimensional Geometry",
    topics: [
      {
        id: "math-c11-t01",
        slug: "direction-cosines-and-direction-ratios",
        title: "Direction Cosines and Direction Ratios",
        order: 1,
        description: "For Exercise 11.1: where a line points in space.",
      },
      {
        id: "math-c11-t02",
        slug: "lines-in-space",
        title: "Lines in Space",
        order: 2,
        description:
          "For Exercise 11.2 and the Miscellaneous Exercise: equations, angles and the shortest distance.",
      },
    ],
  },
  {
    id: "math-c12",
    slug: "linear-programming",
    title: "Linear Programming",
    order: 12,
    description: "Unit - 12: Linear Programming",
    topics: [
      {
        id: "math-c12-t01",
        slug: "linear-programming-with-graphs",
        title: "Linear Programming with Graphs",
        order: 1,
        description:
          "For Exercise 12.1: feasible region, corner points and special cases.",
      },
    ],
  },
  {
    id: "math-c13",
    slug: "probability",
    title: "Probability",
    order: 13,
    description: "Unit - 13: Probability",
    topics: [
      {
        id: "math-c13-t01",
        slug: "conditional-probability-and-independent-events",
        title: "Conditional Probability and Independent Events",
        order: 1,
        description:
          "For Exercises 13.1 and 13.2: what changes if something has already happened.",
      },
      {
        id: "math-c13-t02",
        slug: "total-probability-and-bayes-theorem",
        title: "Total Probability and Bayes’ Theorem",
        order: 2,
        description:
          "For Exercise 13.3 and the Miscellaneous Exercise: add all ways, then look back.",
      },
    ],
  },
];

export default mathematicsChapters;
