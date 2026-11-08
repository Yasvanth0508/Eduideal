import { TopicContent } from "@/types/content";

export const concentrationOfSolutionsContent: TopicContent = {
  metadata: {
    id: "chem-c01-t02",
    chapterId: "chem-c01",
    subjectId: "chemistry",
    slug: "concentration-of-solutions",
    title: "Expressing Concentration of Solutions",
    order: 2,
    description:
      "Explore qualitative vs quantitative concentration methods: mass %, volume %, mass by volume %, ppm, mole fraction, molarity, and molality.",
    estimatedMinutes: 20,
  },
  blocks: [
    {
      id: "chem-c01-t02-b01",
      type: "THEORY",
      displayOrder: 1,
      title: "1. Qualitative vs Quantitative Concentration",
      description:
        "Composition of a solution can be described qualitatively (dilute vs concentrated) or quantitatively.",
      data: {
        introduction:
          "Composition of a solution can be described by expressing its concentration. The latter can be expressed either qualitatively or quantitatively. For example, qualitatively we can say that the solution is dilute (i.e., relatively very small quantity of solute) or it is concentrated (i.e., relatively very large quantity of solute). But in real life these kinds of description can add to lot of confusion and thus the need for a quantitative description of the solution.",
        sections: [
          {
            id: "sec-conc-intro",
            badge: "NCERT DEFINITION",
            heading: "Why Quantitative Measures Are Essential",
            paragraphs: [
              "Qualitative terms such as 'dilute' and 'concentrated' provide only a relative sense of proportion and are insufficient for precise laboratory preparation, pharmacology, and industrial formulation.",
              "Quantitative concentration metrics precisely relate the quantity of solute to the quantity of solvent or the total solution.",
            ],
            bulletPoints: [
              "Dilute solution: Relatively small quantity of solute.",
              "Concentrated solution: Relatively large quantity of solute.",
              "Quantitative necessity: Avoids ambiguity and provides reproducible chemical ratios.",
            ],
            keyTerms: [
              {
                term: "Concentration",
                definition:
                  "The amount of solute present in a given quantity of solution or solvent.",
              },
              {
                term: "Dilute Solution",
                definition:
                  "A solution containing a relatively small amount of solute compared to the solvent.",
              },
              {
                term: "Concentrated Solution",
                definition:
                  "A solution containing a relatively large amount of solute dissolved in the solvent.",
              },
            ],
          },
        ],
      },
    },
    {
      id: "chem-c01-t02-b02",
      type: "THEORY",
      displayOrder: 2,
      title: "2. The Seven Quantitative Concentration Units",
      description:
        "Mass %, Volume %, Mass by Volume %, PPM, Mole Fraction, Molarity, and Molality.",
      data: {
        introduction:
          "There are several ways by which we can describe the concentration of the solution quantitatively: (i) Mass percentage (w/w), (ii) Volume percentage (v/v), (iii) Mass by volume percentage (w/v), (iv) Parts per million (ppm), (v) Mole fraction (x), (vi) Molarity (M), and (vii) Molality (m).",
        sections: [
          {
            id: "sec-temp-dependence",
            badge: "TEMPERATURE RULES",
            heading: "Temperature Dependence & Dimensional Basis",
            paragraphs: [
              "Mass percentage, ppm, mole fraction, and molality are independent of temperature because they depend strictly on mass, which does not vary with temperature.",
              "Molarity and volume-based percentages depend on temperature because volume expands or contracts with changes in temperature.",
            ],
            bulletPoints: [
              "Mass-dependent units (Temp-independent): Mass %, PPM (mass), Mole Fraction, Molality.",
              "Volume-dependent units (Temp-dependent): Volume %, Mass by Volume %, Molarity.",
            ],
          },
        ],
      },
    },
  ],
};
