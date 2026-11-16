import { TopicContent } from "@/types/content";

export const typesOfSolutionsContent: TopicContent = {
  metadata: {
    id: "chem-c01-t02",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "types-of-solutions",
    title: "Types of Solutions",
    order: 2,
    description:
      "Classification of solutions based on physical states of solute and solvent into solid, liquid, and gaseous solutions (nine types) and binary solutions.",
    estimatedMinutes: 15,
  },
  blocks: [
    {
      id: "chem-c01-t02-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "Classification of Solutions Based on Physical States",
      description:
        "Nine possible combinations of solute and solvent based on solid, liquid, and gaseous states.",
      data: {
        introduction:
          "Solutions are classified into three main types based on the physical state of the solvent: Solid solutions, Liquid solutions, and Gaseous solutions. The physical state of the solvent determines the physical state of the solution. The solute can be present in three physical states: Solid, Liquid, or Gas. Therefore, there are nine possible combinations of solute and solvent.",
        sections: [
          {
            id: "sec-types-overview",
            badge: "CLASSIFICATION",
            heading: "Three Main Classes & Nine Combinations",
            paragraphs: [
              "Solid solutions: Solvent is solid. The solute can be solid, liquid, or gas.",
              "Liquid solutions: Solvent is liquid. The solute can be solid, liquid, or gas.",
              "Gaseous solutions: Solvent is gas. The solute can be solid, liquid, or gas.",
            ],
            bulletPoints: [
              "Solid in solid: Copper in gold",
              "Liquid in solid: Amalgam of mercury with sodium",
              "Gas in solid: Hydrogen in palladium",
              "Solid in liquid: Glucose in water",
              "Liquid in liquid: Ethanol in water",
              "Gas in liquid: Oxygen in water",
              "Gas in gas: Oxygen in nitrogen",
              "Liquid in gas: Chloroform in nitrogen",
              "Solid in gas: Camphor in nitrogen",
            ],
            keyTerms: [
              {
                term: "Binary Solution",
                definition:
                  "A solution that contains only two components: one solute and one solvent.",
              },
            ],
          },
        ],
      },
    },
  ],
};
