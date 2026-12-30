import type { FlashCardGroup } from "@/components/flash-cards";

/**
 * One card to read for each topic of the chapter, in the same order. Keep every
 * line short: all the cards are read in the last ten minutes before the exam.
 */
export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "introduction-to-solutions",
    title: "Introduction to Solutions",
    description: "Solution, solute and solvent",
    tone: "sky",
    cards: [
      {
        id: "sol-1",
        title: "Introduction to Solutions",
        intro: "A solution is a **homogeneous mixture** of two or more substances.",
        points: [
          "**Solute**: gets dissolved. Smaller amount.",
          "**Solvent**: dissolves the solute. Decides the physical state.",
          "**Binary solution**: one solute + one solvent.",
          "**Homogeneous**: uniform. **Heterogeneous**: not uniform.",
        ],
        remember: ["Many solutes are possible, but only **one solvent**."],
      },
    ],
  },
  {
    slug: "types-of-solutions",
    title: "Types of Solutions",
    description: "Solid, liquid and gaseous solutions",
    tone: "emerald",
    cards: [
      {
        id: "sol-2",
        title: "Types of Solutions",
        intro: "The **solvent** decides the type.",
        points: [
          "**Solid solution**: copper in gold, hydrogen in palladium.",
          "**Liquid solution**: glucose in water, oxygen in water.",
          "**Gaseous solution**: oxygen in nitrogen, camphor in nitrogen.",
        ],
        remember: [
          "3 solute states × 3 solvent states = **9 types**.",
          "Amalgam (mercury in sodium) = liquid in solid.",
        ],
      },
    ],
  },
  {
    slug: "concentration-of-solutions",
    title: "Concentration of Solutions",
    description: "Mass %, volume % and mass by volume %",
    tone: "amber",
    cards: [
      {
        id: "sol-3",
        title: "Concentration of Solutions",
        intro: "Concentration tells **how much solute** is in the solution.",
        points: [
          {
            text: "**Mass %** (w/w)",
            formula: String.raw`\dfrac{\text{mass of solute}}{\text{mass of solution}}\times100`,
          },
          {
            text: "**Volume %** (V/V)",
            formula: String.raw`\dfrac{\text{volume of solute}}{\text{volume of solution}}\times100`,
          },
          {
            text: "**Mass by volume %** (w/V)",
            formula: String.raw`\dfrac{\text{mass of solute (g)}}{\text{volume of solution (mL)}}\times100`,
          },
        ],
        remember: [
          "Solution = solute + solvent.",
          "Volume terms change with temperature. Mass terms do not.",
        ],
      },
    ],
  },
  {
    slug: "mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction",
    title: "Mole Fraction, PPM, PPB, Molarity, Molality and Mass Fraction",
    description: "Five formulas to remember",
    tone: "orange",
    cards: [
      {
        id: "sol-4",
        title: "Molarity, Molality and More",
        points: [
          {
            text: "**Molarity (M)**",
            formula: String.raw`M=\dfrac{\text{moles of solute}}{\text{litres of solution}}`,
          },
          {
            text: "**Molality (m)**",
            formula: String.raw`m=\dfrac{\text{moles of solute}}{\text{kg of solvent}}`,
          },
          {
            text: "**Mole fraction** (total is always 1)",
            formula: String.raw`x_A=\dfrac{n_A}{n_A+n_B}`,
          },
          "**Mass fraction** = mass of one part ÷ total mass.",
          "**ppm** = mass fraction × $10^6$. **ppb** = mass fraction × $10^9$.",
        ],
        remember: [
          "Heat changes **M**, not **m**.",
          "Dilution: $M_1V_1=M_2V_2$",
        ],
      },
    ],
  },
  {
    slug: "normality-and-equivalent-mass",
    title: "Normality and Equivalent Mass",
    description: "Gram equivalents and valency factor",
    tone: "violet",
    cards: [
      {
        id: "sol-5",
        title: "Normality and Equivalent Mass",
        intro: "Normality = **gram equivalents** of solute in 1 L of solution.",
        points: [
          {
            text: "**Equivalent mass** (X = valency factor)",
            formula: String.raw`\dfrac{\text{molar mass}}{X}`,
          },
          "**Gram equivalents** = moles × X.",
          "**X** for acid: number of H⁺. Base: number of OH⁻. Salt: total + charge.",
        ],
        remember: ["$N=M\\times X$", "H₂SO₄: X = 2, so 1 M = **2 N**."],
      },
    ],
  },
  {
    slug: "solubility",
    title: "Solubility",
    description: "Solids in liquids",
    tone: "rose",
    cards: [
      {
        id: "sol-6",
        title: "Solubility",
        intro: "Maximum solute (g) that dissolves in **100 g of solvent** at a given temperature.",
        points: [
          "**Saturated**: no more solute dissolves.",
          "**Unsaturated**: more solute can dissolve.",
          "**Like dissolves like**: polar in polar, non-polar in non-polar.",
          "**Endothermic**: heat ↑, solubility ↑.\n**Exothermic**: heat ↑, solubility ↓.",
        ],
        remember: ["Pressure has **almost no effect** on solids."],
      },
    ],
  },
  {
    slug: "solubility-of-gases-and-henrys-law",
    title: "Solubility of Gases and Henry’s Law",
    description: "Pressure, temperature and uses",
    tone: "teal",
    cards: [
      {
        id: "sol-7",
        title: "Gases and Henry’s Law",
        intro: "At constant temperature, **more pressure = more gas dissolves**.",
        points: [
          {
            text: "**Henry’s law**",
            formula: String.raw`p=K_{\mathrm H}\,x`,
          },
          "**$K_{\\mathrm H}$ ↑**, solubility ↓.",
          "**Heat ↑**, gas solubility ↓. So fish prefer cold water.",
          "**Uses**: soda bottles (CO₂ under high pressure), helium in diving tanks.",
        ],
        remember: [
          "**Bends**: N₂ bubbles in a diver’s blood.",
          "**Anoxia**: low O₂ at high altitude.",
        ],
      },
    ],
  },
  {
    slug: "vapour-pressure-and-raoults-law",
    title: "Vapour Pressure and Raoult’s Law",
    description: "Partial and total pressure",
    tone: "pink",
    cards: [
      {
        id: "sol-8",
        title: "Vapour Pressure and Raoult’s Law",
        intro: "Vapour pressure: pressure of a vapour in **equilibrium** with its liquid.",
        points: [
          "It **increases** with heat and with weak forces between molecules.",
          {
            text: "**Raoult’s law**: partial pressure ∝ mole fraction.",
            formula: String.raw`p_A=p_A^{\circ}\,x_A`,
          },
          {
            text: "**Total pressure**",
            formula: String.raw`p_{\text{total}}=p_A^{\circ}x_A+p_B^{\circ}x_B`,
          },
          {
            text: "**In the vapour**",
            formula: String.raw`y_A=\dfrac{p_A}{p_{\text{total}}}`,
          },
        ],
        remember: [
          "Raoult’s law = Henry’s law when $K_{\\mathrm H}=p^{\\circ}$",
        ],
      },
    ],
  },
  {
    slug: "ideal-and-non-ideal-solutions",
    title: "Ideal and Non-Ideal Solutions",
    description: "Deviations and azeotropes",
    tone: "sky",
    cards: [
      {
        id: "sol-9",
        title: "Ideal and Non-Ideal Solutions",
        intro: "An ideal solution **obeys Raoult’s law** at all concentrations.",
        points: [
          "**Ideal**: ΔH = 0, ΔV = 0.\nBenzene + toluene.",
          "**Positive deviation**: weak A–B forces. ΔH and ΔV are +.\nEthanol + water.",
          "**Negative deviation**: strong A–B forces. ΔH and ΔV are −.\nNitric acid + water.",
          "**Azeotrope**: boils at a constant temperature. Liquid and vapour have the same composition.",
        ],
        remember: [
          "Positive → **minimum** boiling azeotrope.",
          "Negative → **maximum** boiling azeotrope.",
        ],
      },
    ],
  },
  {
    slug: "colligative-properties-osmotic-pressure-and-abnormal-molar-mass",
    title: "Colligative Properties, Osmotic Pressure and Abnormal Molar Mass",
    description: "Four properties and the van’t Hoff factor",
    tone: "emerald",
    cards: [
      {
        id: "sol-10",
        title: "Colligative Properties",
        intro: "Depend on the **number** of solute particles, not their nature.",
        points: [
          {
            text: "**Relative lowering of vapour pressure**",
            formula: String.raw`\dfrac{p^{\circ}-p}{p^{\circ}}=x_2`,
          },
          {
            text: "**Boiling point rises, freezing point falls**",
            formula: String.raw`\Delta T_b=K_b\,m\qquad\Delta T_f=K_f\,m`,
          },
          {
            text: "**Osmotic pressure**: stops solvent flow through a semipermeable membrane.",
            formula: String.raw`\pi=CRT`,
          },
          {
            text: "**van’t Hoff factor (i)**: corrects abnormal molar mass.",
            formula: String.raw`i=\dfrac{\text{normal molar mass}}{\text{observed molar mass}}`,
          },
        ],
        remember: [
          "Dissociation: **i > 1**. Association: **i < 1**.",
          "Then multiply by i: $\\Delta T_f=i\\,K_f\\,m$",
          "Reverse osmosis: apply pressure **more than π**.",
        ],
      },
    ],
  },
];
