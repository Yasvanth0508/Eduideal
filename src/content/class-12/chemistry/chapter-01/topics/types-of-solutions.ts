import { TopicContent } from "@/types/content";

export const typesOfSolutionsContent: TopicContent = {
  metadata: {
    id: "chem-c01-t01",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "types-of-solutions",
    title: "Introduction & Types of Solutions",
    order: 1,
    description:
      "Explore binary solutions, solvent vs solute rules, 3D molecular particle states, and the nine types of solutions in NCERT Table 1.1.",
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
              {
                term: "Solute",
                definition:
                  "The substance present in smaller quantity that dissolves into the continuous solvent phase.",
              },
              {
                term: "Binary Solution",
                definition:
                  "A solution consisting of exactly two components: one solute and one solvent.",
              },
            ],
            callout: {
              type: "ncert",
              title: "CBSE Key Fact: Solvent Determines State",
              text: "The physical state of the solvent dictates the physical state of the solution. If the solvent is liquid, the solution is liquid, even if the solute was initially a solid (e.g. sugar in water) or gas (e.g. oxygen in water).",
            },
          },
        ],
      },
    },
    {
      id: "chem-c01-t01-b02",
      type: "THREE_D",
      displayOrder: 2,
      title: "3D Molecular Particle Explorer",
      description:
        "Kinetic molecular representation comparing gas, liquid, solid, and homogeneous binary solution states in real-time 3D.",
      data: {
        modelId: "molecular-explorer",
        title: "3D Molecular Particle Dynamics",
        subtitle: "Observe molecular spacing, kinetic mobility, and uniform solute-solvent distribution.",
        badge: "3D INTERACTIVE LAB",
        cameraPosition: [0, 2.5, 7.5],
        config: {
          particles: 64,
          states: ["gas", "liquid", "solid", "solution"],
        },
      },
    },
    {
      id: "chem-c01-t01-b03",
      type: "QUESTIONS",
      displayOrder: 3,
      title: "NCERT Concept Assessment",
      description: "Test your understanding of homogeneous mixtures, solute/solvent roles, and Table 1.1 classifications.",
      data: {
        questions: [
          {
            id: "q1",
            questionText: "A homogeneous mixture is defined as one in which:",
            questionType: "MCQ",
            difficulty: "EASY",
            marks: 1,
            displayOrder: 1,
            explanation:
              "By homogeneous mixture, NCERT defines that its composition and properties are completely uniform throughout the entire volume.",
            options: [
              { id: "o1", optionText: "Components separate into visible layers upon standing", isCorrect: false, displayOrder: 1 },
              { id: "o2", optionText: "Composition and properties are uniform throughout the mixture", isCorrect: true, displayOrder: 2 },
              { id: "o3", optionText: "Components must always be liquids at standard temperature", isCorrect: false, displayOrder: 3 },
              { id: "o4", optionText: "Solute can be separated by standard filter paper filtration", isCorrect: false, displayOrder: 4 },
            ],
          },
          {
            id: "q2",
            questionText: "In clean atmospheric air, which component acts as the solvent?",
            questionType: "MCQ",
            difficulty: "EASY",
            marks: 1,
            displayOrder: 2,
            explanation:
              "Nitrogen gas forms ~78% by volume of atmospheric air, making it the component in greatest quantity and hence the solvent.",
            options: [
              { id: "o1", optionText: "Oxygen (O₂)", isCorrect: false, displayOrder: 1 },
              { id: "o2", optionText: "Nitrogen (N₂)", isCorrect: true, displayOrder: 2 },
              { id: "o3", optionText: "Carbon dioxide (CO₂)", isCorrect: false, displayOrder: 3 },
              { id: "o4", optionText: "Water vapor", isCorrect: false, displayOrder: 4 },
            ],
          },
          {
            id: "q3",
            questionText: "Camphor in nitrogen gas is an example of which type of solution?",
            questionType: "MCQ",
            difficulty: "MEDIUM",
            marks: 1,
            displayOrder: 3,
            explanation:
              "Camphor is a solid that sublimes into nitrogen gas (solvent), forming a Solid in Gas gaseous solution (NCERT Table 1.1).",
            options: [
              { id: "o1", optionText: "Liquid in Gas", isCorrect: false, displayOrder: 1 },
              { id: "o2", optionText: "Solid in Gas", isCorrect: true, displayOrder: 2 },
              { id: "o3", optionText: "Gas in Solid", isCorrect: false, displayOrder: 3 },
              { id: "o4", optionText: "Solid in Solid", isCorrect: false, displayOrder: 4 },
            ],
          },
          {
            id: "q4",
            questionText: "A solution of hydrogen in palladium is classified as:",
            questionType: "MCQ",
            difficulty: "MEDIUM",
            marks: 1,
            displayOrder: 4,
            explanation:
              "Hydrogen gas molecules occlude into the solid palladium metal lattice, forming an interstitial Gas in Solid solution (NCERT Table 1.1).",
            options: [
              { id: "o1", optionText: "Gas in Gas solution", isCorrect: false, displayOrder: 1 },
              { id: "o2", optionText: "Liquid in Solid solution", isCorrect: false, displayOrder: 2 },
              { id: "o3", optionText: "Gas in Solid solution", isCorrect: true, displayOrder: 3 },
              { id: "o4", optionText: "Heterogeneous colloid", isCorrect: false, displayOrder: 4 },
            ],
          },
          {
            id: "q5",
            questionText: "A binary solution consists of:",
            questionType: "MCQ",
            difficulty: "EASY",
            marks: 1,
            displayOrder: 5,
            explanation:
              "Binary solutions consist strictly of two components (one solute and one solvent).",
            options: [
              { id: "o1", optionText: "Two solutes and one solvent", isCorrect: false, displayOrder: 1 },
              { id: "o2", optionText: "Exactly two components: one solute and one solvent", isCorrect: true, displayOrder: 2 },
              { id: "o3", optionText: "Two liquids only", isCorrect: false, displayOrder: 3 },
              { id: "o4", optionText: "Any mixture with two phases", isCorrect: false, displayOrder: 4 },
            ],
          },
        ],
      },
    },
  ],
};
