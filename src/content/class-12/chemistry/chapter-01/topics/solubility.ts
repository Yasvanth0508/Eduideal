import { TopicContent } from "@/types/content";

export const solubilityContent: TopicContent = {
  metadata: {
    id: "chem-c01-t04",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "solubility",
    title: "Solubility",
    order: 4,
    description:
      "Explore solubility definitions, 'like dissolves like', 3D dissolution and crystallisation simulations, dynamic equilibrium, saturated vs unsaturated solutions, and Le Chatelier temperature and pressure effects.",
    estimatedMinutes: 20,
  },
  blocks: [
    {
      id: "chem-c01-t03-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "1. Definition of Solubility & Determining Factors",
      description:
        "NCERT Section 1.3: Definition of solubility and the four fundamental parameters.",
      data: {
        introduction:
          "Solubility of a substance is its maximum amount that can be dissolved in a specified amount of solvent at a specified temperature. It depends upon the nature of solute and solvent as well as temperature and pressure.",
        sections: [
          {
            id: "sec-solubility-def",
            badge: "NCERT DEFINITION",
            heading: "Solubility and Factors",
            paragraphs: [
              "Solubility of a substance is its maximum amount that can be dissolved in a specified amount of solvent at a specified temperature.",
              "It depends on the nature of the solute, nature of the solvent, temperature, and pressure.",
            ],
            bulletPoints: [
              "Solute nature: Ionic, polar, or non-polar structure.",
              "Solvent nature: Dielectric constant and dipole moment.",
              "Temperature: Governed by Le Chatelier's principle (endothermic vs exothermic).",
              "Pressure: Negligible for solid-in-liquid systems due to incompressibility.",
            ],
          },
        ],
      },
    },
    {
      id: "chem-c01-t03-b02",
      type: "THEORY",
      displayOrder: 2,
      title: "2. Solubility of a Solid in a Liquid (Like Dissolves Like)",
      description:
        "NCERT Section 1.3.1: Dissolution behavior of ionic, polar, and non-polar solids in polar and non-polar solvents.",
      data: {
        introduction:
          "Every solid does not dissolve in a given liquid. While sodium chloride and sugar dissolve readily in water, naphthalene and anthracene do not. On the other hand, naphthalene and anthracene dissolve readily in benzene, but sodium chloride and sugar do not. In general, like dissolves like.",
        sections: [
          {
            id: "sec-like-dissolves-like",
            badge: "CORE PRINCIPLE",
            heading: "Like Dissolves Like Principle",
            paragraphs: [
              "Polar solutes dissolve in polar solvents, and non-polar solutes dissolve in non-polar solvents.",
              "In general, a solute dissolves in a solvent if the intermolecular interactions are similar in the two.",
            ],
            bulletPoints: [
              "NaCl & Sugar dissolve in water (polar-polar interaction).",
              "Naphthalene & Anthracene dissolve in benzene (non-polar dispersion interaction).",
              "Non-polar solutes are insoluble in polar water due to lack of favorable interactions.",
            ],
          },
        ],
      },
    },
    {
      id: "chem-c01-t03-b03",
      type: "THEORY",
      displayOrder: 3,
      title: "3. Dissolution, Crystallisation & Dynamic Equilibrium",
      description:
        "Equilibrium representation: Solute + Solvent ⇌ Solution.",
      data: {
        introduction:
          "When a solid solute is added to a solvent, some solute dissolves and its concentration increases (dissolution). Some solute particles collide with solid particles and separate out (crystallisation). When the two processes occur at the same rate, dynamic equilibrium is established.",
        sections: [
          {
            id: "sec-dynamic-equilibrium",
            badge: "DYNAMIC EQUILIBRIUM",
            heading: "Equilibrium in Saturated Solutions",
            paragraphs: [
              "At dynamic equilibrium, the number of solute particles entering solution equals the number of particles separating out.",
              "Solute + Solvent ⇌ Solution (NCERT Eq. 1.10).",
              "The concentration remains constant at specified temperature and pressure, representing saturation solubility.",
            ],
          },
        ],
      },
    },
  ],
};
