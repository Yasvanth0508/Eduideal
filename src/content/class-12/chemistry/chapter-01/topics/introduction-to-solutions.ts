import { TopicContent } from "@/types/content";

export const introductionToSolutionsContent: TopicContent = {
  metadata: {
    id: "chem-c01-t01",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "introduction-to-solutions",
    title: "Introduction to Solutions",
    order: 1,
    description:
      "Understand solutions, homogeneous and heterogeneous mixtures, solute and solvent, concentration, and concentration terms.",
    estimatedMinutes: 15,
  },
  blocks: [
    {
      id: "chem-c01-t01-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "1. Definition of Solutions & Binary Systems",
      description:
        "Official NCERT principles governing homogeneous mixtures, solute-solvent classification, and binary systems.",
      data: {
        introduction:
          "Solutions are homogeneous mixtures of two or more than two components. By homogeneous mixture we mean that its composition and properties are uniform throughout the mixture. Generally, the component that is present in the largest quantity is known as solvent. Solvent determines the physical state in which solution exists. One or more components present in the solution other than solvent are called solutes. In this Unit we shall consider only binary solutions (i.e., consisting of two components).",
        sections: [
          {
            id: "sec-homogeneity",
            badge: "NCERT DEFINITION",
            heading: "Homogeneous Mixtures & Uniformity",
            paragraphs: [
              "A solution is homogeneous at the molecular scale. Particles of solute and solvent are thoroughly intermixed so that no visible boundary of separation exists.",
              "The solvent is generally the component present in the largest quantity and dictates the final physical state of the solution. Solutes are the dispersed substances present in lesser proportion.",
            ],
            bulletPoints: [
              "Homogeneous mixture: Uniform composition and physical properties throughout.",
              "Solvent: Present in largest quantity; determines whether the solution is a gas, liquid, or solid.",
              "Solute: Component present in lesser quantity dissolved in the solvent.",
              "Binary Solution: Consists strictly of exactly two components (one solute + one solvent).",
            ],
            keyTerms: [
              {
                term: "Solution",
                definition:
                  "A homogeneous mixture of two or more chemically non-reacting substances whose composition is uniform throughout.",
              },
              {
                term: "Solvent",
                definition:
                  "The component present in the largest quantity that determines the physical state in which the solution exists.",
              },
            ],
          },
        ],
      },
    },
  ],
};
