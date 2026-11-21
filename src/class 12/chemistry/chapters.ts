export interface TopicItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
}

export interface ChapterItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  topics: TopicItem[];
}

export const chemistryChapters: ChapterItem[] = [
  {
    id: "chem-c03",
    slug: "chemical-kinetics",
    title: "Chemical Kinetics",
    order: 3,
    description: "Unit - 03: Chemical Kinetics",
    topics: [
      {
        id: "chem-c03-t01",
        slug: "rate-of-reaction",
        title: "Rate of Reaction",
        order: 1,
      },
      {
        id: "chem-c03-t02",
        slug: "rate-law-order-molecularity-rate-constant",
        title: "Rate Law, Order, Molecularity and Rate Constant",
        order: 2,
      },
      {
        id: "chem-c03-t03",
        slug: "finding-order-and-rate-law-from-data",
        title: "Finding the Order and Rate Law from Data",
        order: 3,
      },
      {
        id: "chem-c03-t04",
        slug: "integrated-rate-equations-and-half-life",
        title: "Integrated Rate Equations and Half-Life (Zero and First Order)",
        order: 4,
      },
      {
        id: "chem-c03-t05",
        slug: "first-order-numericals",
        title: "First-Order Numericals (Board-Style)",
        order: 5,
      },
      {
        id: "chem-c03-t06",
        slug: "pseudo-first-order-reactions",
        title: "Pseudo First-Order Reactions",
        order: 6,
      },
      {
        id: "chem-c03-t07",
        slug: "temperature-dependence-arrhenius-equation-activation-energy",
        title: "Temperature Dependence, Arrhenius Equation and Activation Energy",
        order: 7,
      },
      {
        id: "chem-c03-t08",
        slug: "arrhenius-numericals",
        title: "Arrhenius Numericals",
        order: 8,
      },
      {
        id: "chem-c03-t09",
        slug: "collision-theory-and-catalysis",
        title: "Collision Theory and Catalysis",
        order: 9,
      },
    ],
  },
];

export default chemistryChapters;
