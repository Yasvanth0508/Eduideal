import { TopicContent } from "@/types/content";

export const henrysLawContent: TopicContent = {
  metadata: {
    id: "chem-c01-t04",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "solubility-of-gases-in-liquids",
    title: "Solubility of Gases in Liquids (Henry's Law)",
    order: 4,
    description:
      "NCERT Section 1.3.2: Study the effect of pressure on gas solubility via 3D Figure 1.1, master Henry's law (p = KH * x), explore applications in carbonated soft drinks, scuba diving bends, and high-altitude anoxia, and understand why gas solubility decreases with temperature.",
    estimatedMinutes: 25,
  },
  blocks: [
    {
      id: "chem-c01-t04-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "1. Solubility of Gases in Liquids & Pressure Effect",
      description:
        "NCERT Section 1.3.2 introduction, dynamic equilibrium, and Figure 1.1 compression model.",
      data: {
        introduction:
          "Many gases dissolve in water. While oxygen dissolves to a small extent sustaining aquatic life, hydrogen chloride (HCl) is highly soluble. Gas solubility increases with pressure and decreases with temperature.",
        sections: [
          {
            id: "sec-gas-pressure",
            badge: "NCERT CORE CONCEPT",
            heading: "Effect of Pressure on Gas Solubility",
            paragraphs: [
              "Consider a system where the lower part is solution and the upper part is a gaseous system at pressure p and temperature T in dynamic equilibrium.",
              "Compressing the gas over the solution phase increases the number of gaseous particles per unit volume and the rate of striking the liquid surface, increasing dissolved concentration until a new dynamic equilibrium is reached.",
            ],
            bulletPoints: [
              "Solute: Gaseous molecules undergoing dissolution.",
              "Driving Force: Partial pressure of gas in vapour phase above the liquid.",
              "Equilibrium Condition: Rate of gas entering solution = Rate of gas escaping solution.",
            ],
          },
        ],
      },
    },
    {
      id: "chem-c01-t04-b02",
      type: "THEORY",
      displayOrder: 2,
      title: "2. Henry's Law Mathematical Formulation",
      description:
        "Quantitative relation between partial pressure and mole fraction: p = KH * x.",
      data: {
        introduction:
          "William Henry and John Dalton formulated that the partial pressure of a gas in the vapour phase is proportional to the mole fraction of the gas in the solution: p = KH * x.",
        sections: [
          {
            id: "sec-henry-formula",
            badge: "NCERT FORMULA",
            heading: "p = KH * x",
            paragraphs: [
              "The most commonly used form of Henry's law states that the partial pressure of the gas in vapour phase (p) is proportional to the mole fraction of the gas (x) in the solution.",
              "Higher the value of KH at a given pressure, the lower is the solubility of the gas in the liquid. KH increases with temperature for most gases.",
            ],
            bulletPoints: [
              "p = Partial pressure of the gas in vapour phase.",
              "KH = Henry's law constant.",
              "x = Mole fraction of dissolved gas in solution.",
            ],
          },
        ],
      },
    },
  ],
};
