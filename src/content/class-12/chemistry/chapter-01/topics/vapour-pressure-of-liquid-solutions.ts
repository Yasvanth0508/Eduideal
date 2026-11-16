import { TopicContent } from "@/types/content";

export const vapourPressureContent: TopicContent = {
  metadata: {
    id: "chem-c01-t06",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "vapour-pressure-of-liquid-solutions",
    title: "Vapour Pressure of Liquid Solutions",
    order: 6,
    description:
      "NCERT Section 1.4: Understand binary solutions of volatile liquids and solutions of solids in liquids, master Raoult's Law (p1 = x1 * p1°), explore Dalton's law of partial pressures, analyze vapour-phase composition, and experiment with the interactive Raoult's law calculator and graph.",
    estimatedMinutes: 20,
  },
  blocks: [
    {
      id: "chem-c01-t05-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "1. Introduction to Liquid Solutions",
      description: "Binary solutions, volatility, and vapour-liquid equilibrium in a closed vessel.",
      data: {
        introduction:
          "Liquid solutions are formed when the solvent is a liquid. In binary solutions, we examine two volatile liquids or a non-volatile solid dissolved in a volatile liquid. In a closed vessel, dynamic equilibrium is established between the liquid and vapour phases.",
        sections: [
          {
            id: "sec-intro-liquid-solutions",
            badge: "NCERT SECTION 1.4",
            heading: "Classification of Binary Liquid Solutions",
            paragraphs: [
              "Liquid solutions are formed when the solvent is a liquid. The solute present in the solution may be a gas, a liquid, or a solid.",
              "Solutions of gases in liquids were discussed in Section 1.3.2. Here we focus on solutions of liquids and solids in liquids. A binary solution contains exactly two components, termed Component 1 and Component 2.",
              "When a binary solution of two volatile liquids is placed in a closed container, both components evaporate until dynamic equilibrium is reached where the rate of evaporation equals the rate of condensation.",
            ],
            bulletPoints: [
              "Binary Solution: Contains exactly two components.",
              "Volatile Component: Readily evaporates and exerts partial vapour pressure.",
              "Dynamic Equilibrium: Rate of evaporation equals rate of condensation; vapour pressure remains constant.",
            ],
          },
        ],
      },
    },
    {
      id: "chem-c01-t05-b02",
      type: "THEORY",
      displayOrder: 2,
      title: "2. Raoult's Law & Dalton's Law",
      description: "Mathematical formulation of partial vapour pressures and total pressure: p(total) = p1° + (p2° - p1°)x2.",
      data: {
        introduction:
          "François-Marie Raoult (1886) formulated the quantitative law that the partial vapour pressure of each volatile component is directly proportional to its mole fraction in solution.",
        sections: [
          {
            id: "sec-raoults-law",
            badge: "CORE LAW",
            heading: "Raoult's Law Formulation",
            paragraphs: [
              "For Component 1: p1 = p1° * x1, where p1° is the vapour pressure of pure Component 1 at that temperature.",
              "For Component 2: p2 = p2° * x2, where p2° is the vapour pressure of pure Component 2 at that temperature.",
              "According to Dalton's Law of partial pressures, the total vapour pressure is p(total) = p1 + p2 = p1° + (p2° - p1°)x2.",
            ],
          },
        ],
      },
    },
  ],
};
