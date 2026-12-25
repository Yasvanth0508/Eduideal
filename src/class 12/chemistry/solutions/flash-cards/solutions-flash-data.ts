import type { FlashCardGroup } from "@/components/flash-cards";

export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "introduction-to-solutions",
    title: "Introduction to Solutions",
    description: "Solution, solute and solvent",
    tone: "sky",
    cards: [
      {
        id: "sol-1-1",
        title: "What makes a solution?",
        intro: "A solution is a **homogeneous mixture**.",
        points: [
          "The composition is uniform throughout.",
          "Solute particles are dispersed as molecules or ions.",
        ],
        remember: ["A true solution has **one phase**."],
      },
      {
        id: "sol-1-2",
        title: "Solute or solvent?",
        intro: "The **solvent** determines the physical state of the solution.",
        points: [
          "It is usually the component present in greater quantity.",
          "In salt water, salt is the **solute** and water is the solvent.",
        ],
        remember: ["A solution can have several solutes."],
      },
    ],
  },
  {
    slug: "types-of-solutions",
    title: "Types of Solutions",
    description: "Classify mixtures by physical state",
    tone: "emerald",
    cards: [
      {
        id: "sol-2-1",
        title: "Nine combinations",
        intro: "A solute and a solvent can each be solid, liquid or gas.",
        points: [
          "Three possible states for each give **nine combinations**.",
          "Classify the solution by the solvent’s state.",
        ],
        remember: ["A gas dissolved in water gives a **liquid solution**."],
      },
      {
        id: "sol-2-2",
        title: "Spot the solvent",
        intro: "Look for the **continuous phase**.",
        points: [
          "Air is a gaseous solution, mainly nitrogen.",
          "Hydrogen dissolved in palladium is a solid solution.",
        ],
        remember: ["An alloy can be a solid solution."],
      },
    ],
  },
  {
    slug: "concentration-of-solutions",
    title: "Concentration of Solutions",
    description: "Mass, volume and percentage strength",
    tone: "violet",
    cards: [
      {
        id: "sol-3-1",
        title: "Mass percentage",
        intro: "Use the mass of the **whole solution**.",
        points: [
          "$\\text{Mass \\%}=\\frac{m_{\\rm solute}}{m_{\\rm solution}}\\times100$",
          "Dissolving 5 g of salt in 95 g of water gives **5% by mass**.",
        ],
        remember: ["Include the solute in the denominator."],
      },
      {
        id: "sol-3-2",
        title: "Volume or mass by volume?",
        intro: "Both use the **final solution volume**.",
        points: [
          "**10% v/v** means 10 mL of solute per 100 mL of solution.",
          "**10% w/v** means 10 g of solute per 100 mL of solution.",
        ],
        remember: ["Do not substitute the volume of solvent."],
      },
    ],
  },
  {
    slug: "mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction",
    title: "Mole Fraction, PPM, PPB, Molarity, Molality and Mass Fraction",
    description: "Fractions, trace amounts and concentration units",
    tone: "amber",
    cards: [
      {
        id: "sol-4-1",
        title: "Mole and mass fractions",
        intro: "Divide a component’s amount by the corresponding **total**.",
        points: [
          "Mole fraction: $x_i=n_i/\\sum n_j$.",
          "Mass fraction: $w_i=m_i/\\sum m_j$.",
        ],
        remember: ["Each set of fractions sums to **one**."],
      },
      {
        id: "sol-4-2",
        title: "Molarity vs molality",
        intro: "Both start with **moles of solute**.",
        points: [
          "Molarity $M$: moles per litre of **solution**.",
          "Molality $m$: moles per kilogram of **solvent**.",
        ],
        remember: [
          "Temperature changes volume, so molarity can change while molality stays fixed.",
        ],
      },
      {
        id: "sol-4-3",
        title: "Trace concentrations",
        intro: "Use a consistent basis for the ratio.",
        points: [
          "By mass, ppm is mass fraction multiplied by $10^6$.",
          "By mass, ppb is mass fraction multiplied by $10^9$.",
        ],
        remember: ["One **mg per kg** equals one ppm by mass."],
      },
    ],
  },
  {
    slug: "normality-and-equivalent-mass",
    title: "Normality and Equivalent Mass",
    description: "Reaction equivalents and the n-factor",
    tone: "rose",
    cards: [
      {
        id: "sol-5-1",
        title: "Equivalent mass",
        intro: "The **n-factor** depends on the specified reaction.",
        points: [
          "Equivalent mass equals molar mass divided by the n-factor.",
          "For complete neutralisation, $\\mathrm{H_2SO_4}$ supplies two protons per molecule.",
        ],
        remember: [
          "For redox reactions, count electrons transferred per formula unit.",
        ],
      },
      {
        id: "sol-5-2",
        title: "Normality",
        intro: "Normality measures **equivalents per litre of solution**.",
        points: [
          "$N=M\\times n$ where $n$ is the n-factor.",
          "For complete neutralisation, 0.5 M sulphuric acid is 1 N.",
        ],
        remember: ["Specify the reaction before assigning normality."],
      },
    ],
  },
  {
    slug: "solubility",
    title: "Solubility",
    description: "Saturation and dissolution equilibrium",
    tone: "orange",
    cards: [
      {
        id: "sol-6-1",
        title: "Saturated or unsaturated?",
        intro:
          "**Solubility** is the maximum amount that dissolves in a specified amount of solvent under given conditions.",
        points: [
          "An **unsaturated** solution can dissolve more solute.",
          "A saturated solution is at its solubility limit.",
        ],
        remember: [
          "With excess solid present at equilibrium, dissolution and crystallisation rates match.",
        ],
      },
      {
        id: "sol-6-2",
        title: "What changes solubility?",
        intro: "Solute–solvent attractions matter.",
        points: [
          "**Like dissolves like** is a useful first guide.",
          "Heating generally favours endothermic dissolution and opposes exothermic dissolution.",
        ],
        remember: [
          "Stirring speeds dissolution but does not change the equilibrium solubility.",
        ],
      },
    ],
  },
  {
    slug: "solubility-of-gases-and-henrys-law",
    title: "Solubility of Gases and Henry’s Law",
    description: "Gas pressure, temperature and applications",
    tone: "violet",
    cards: [
      {
        id: "sol-7-1",
        title: "Henry’s law",
        intro:
          "At fixed temperature, gas **partial pressure** is proportional to its dissolved mole fraction.",
        points: [
          "$p=K_Hx$",
          "At fixed pressure, a larger $K_H$ means **lower solubility**.",
        ],
        remember: ["Use the gas’s partial pressure, not total pressure."],
      },
      {
        id: "sol-7-2",
        title: "Why does soda fizz?",
        intro:
          "Opening the bottle lowers the pressure of carbon dioxide above the liquid.",
        points: [
          "Less gas can remain dissolved at equilibrium.",
          "Excess carbon dioxide escapes as bubbles.",
        ],
        remember: ["Most gases are less soluble in warm water."],
      },
      {
        id: "sol-7-3",
        title: "Diving and altitude",
        intro: "Gas pressure affects how much gas dissolves in blood.",
        points: [
          "A rapid ascent can produce nitrogen bubbles called **the bends**.",
          "At altitude, lower oxygen partial pressure reduces oxygen uptake.",
        ],
        remember: [
          "Deep diving and high altitude involve different gases and pressure changes.",
        ],
      },
    ],
  },
  {
    slug: "vapour-pressure-and-raoults-law",
    title: "Vapour Pressure and Raoult’s Law",
    description: "Partial pressure and vapour-pressure lowering",
    tone: "orange",
    cards: [
      {
        id: "sol-8-1",
        title: "Raoult’s law",
        intro:
          "For an **ideal solution**, each volatile component contributes to vapour pressure.",
        points: [
          "$p_i=x_i p_i^\\circ$",
          "For two volatile liquids, $P=p_A+p_B$.",
        ],
        remember: [
          "$p_i^\\circ$ is the pure component’s vapour pressure at the same temperature.",
        ],
      },
      {
        id: "sol-8-2",
        title: "Vapour composition",
        intro: "The vapour and liquid need not have the same composition.",
        points: [
          "For an ideal vapour, $y_i=p_i/P$.",
          "The vapour is richer in the **more volatile** component for an ideal binary liquid mixture.",
        ],
        remember: ["Use $x$ for liquid and $y$ for vapour."],
      },
      {
        id: "sol-8-3",
        title: "Relative lowering",
        intro: "For a non-volatile solute in an ideal binary solution:",
        points: ["$p_1=x_1p_1^\\circ$", "$(p_1^\\circ-p_1)/p_1^\\circ=x_2$"],
        remember: [
          "The relative lowering equals the **solute mole fraction**.",
        ],
      },
    ],
  },
  {
    slug: "ideal-and-non-ideal-solutions",
    title: "Ideal and Non-Ideal Solutions",
    description: "Interactions, deviations and azeotropes",
    tone: "teal",
    cards: [
      {
        id: "sol-9-1",
        title: "Ideal solutions",
        intro: "Raoult’s law holds over the **entire composition range**.",
        points: [
          "$\\Delta H_{\\rm mix}=0$ and $\\Delta V_{\\rm mix}=0$.",
          "Unlike and like molecular attractions are similar.",
        ],
        remember: ["Benzene and toluene form a nearly ideal mixture."],
      },
      {
        id: "sol-9-2",
        title: "Which deviation?",
        intro: "Compare measured pressure with the **Raoult prediction**.",
        points: [
          "**Positive:** weaker unlike attractions; higher vapour pressure.",
          "**Negative:** stronger unlike attractions; lower vapour pressure.",
        ],
        remember: ["Acetone and chloroform show negative deviation."],
      },
      {
        id: "sol-9-3",
        title: "Azeotropes",
        intro:
          "Liquid and vapour have **the same composition** at the azeotropic point.",
        points: [
          "A sufficiently large positive deviation can give a **minimum** boiling point.",
          "A sufficiently large negative deviation can give a **maximum** boiling point.",
        ],
        remember: [
          "Fractional distillation cannot separate an azeotrope at fixed pressure.",
        ],
      },
    ],
  },
  {
    slug: "colligative-properties-osmotic-pressure-and-abnormal-molar-mass",
    title: "Colligative Properties, Osmotic Pressure and Abnormal Molar Mass",
    description: "Particle count, phase changes and osmosis",
    tone: "pink",
    cards: [
      {
        id: "sol-10-1",
        title: "Colligative properties",
        intro:
          "For dilute ideal solutions, the **number of solute particles** matters, not their identity.",
        points: [
          "Adding a non-volatile solute lowers vapour pressure and freezing point.",
          "It raises boiling point and produces osmotic pressure across a suitable membrane.",
        ],
        remember: ["Compare equal particle concentrations, not equal masses."],
      },
      {
        id: "sol-10-2",
        title: "Boiling and freezing",
        intro: "Use **molality** for both temperature shifts.",
        points: [
          "Elevation: $\\Delta T_b=iK_bm$.",
          "Depression: $\\Delta T_f=iK_fm$.",
        ],
        remember: [
          "Add the elevation to the pure boiling point. Subtract the depression from the pure freezing point.",
        ],
      },
      {
        id: "sol-10-3",
        title: "Osmotic pressure",
        intro:
          "**Osmosis** is net solvent flow through a semipermeable membrane toward the more concentrated side at equal pressure.",
        points: [
          "The pressure needed to stop this flow is $\\pi=iCRT$ for dilute solutions.",
          "Use molarity $C$ and absolute temperature $T$.",
        ],
        remember: [
          "Isotonic solutions have equal osmotic pressure at the same temperature.",
        ],
      },
      {
        id: "sol-10-4",
        title: "Reverse osmosis",
        intro:
          "Apply a pressure difference **greater than the osmotic pressure** on the solution side against pure solvent.",
        points: [
          "Solvent moves out of the solution through the membrane.",
          "The membrane retains dissolved salts.",
        ],
        remember: ["Desalination uses this reversal of solvent flow."],
      },
      {
        id: "sol-10-5",
        title: "Van’t Hoff factor",
        intro:
          "$i$ compares the observed colligative effect with that expected without association or dissociation.",
        points: [
          "**Dissociation** increases particle count: $i>1$.",
          "**Association** decreases particle count: $i<1$.",
        ],
        remember: [
          "$i=M_{\\rm true}/M_{\\rm apparent}$ when the apparent mass assumes no particle change.",
        ],
      },
    ],
  },
];
