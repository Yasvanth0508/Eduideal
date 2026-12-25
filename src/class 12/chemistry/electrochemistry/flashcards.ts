import type { FlashCardGroup } from "@/components/flash-cards";
export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "electrolytes-and-conductance",
    title: "Introduction, Electrolytes and Conductance",
    description:
      "Charge carriers · Resistance vs conductance · Measuring conductivity",
    tone: "sky",
    cards: [
      {
        id: "ec-1-1",
        title: "Charge carriers",
        intro: "**Electrolytes** conduct through mobile ions.",
        points: [
          "Metals conduct through electrons.",
          "A strong electrolyte dissociates almost completely in dilute solution.",
        ],
        remember: ["Solubility and electrolyte strength are different."],
      },
      {
        id: "ec-1-2",
        title: "Resistance vs conductance",
        intro: "Conductance is the reciprocal of resistance.",
        points: ["$R=\\rho l/A$", "$G=1/R$ in siemens."],
        remember: ["The cell constant is $l/A$."],
      },
      {
        id: "ec-1-3",
        title: "Measuring conductivity",
        intro: "Conductivity corrects conductance for geometry.",
        points: [
          "$\\kappa=G l/A$",
          "A balanced bridge satisfies $R_1/R_2=R_3/R_4$.",
        ],
        remember: ["Use consistent length units."],
      },
    ],
  },
  {
    slug: "molar-and-equivalent-conductivity",
    title: "Molar Conductivity, Equivalent Conductivity and Dilution",
    description:
      "Conductivity on dilution · The concentration plot · Molar vs equivalent",
    tone: "emerald",
    cards: [
      {
        id: "ec-2-1",
        title: "Conductivity on dilution",
        intro: "Dilution reduces ions per unit volume.",
        points: [
          "**Conductivity** usually decreases.",
          "**Molar conductivity** increases.",
        ],
        remember: ["Weak electrolytes ionise more on dilution."],
      },
      {
        id: "ec-2-2",
        title: "The concentration plot",
        intro: "Plot molar conductivity against $\\sqrt C$.",
        points: [
          "A dilute strong electrolyte gives a line of slope $-A$.",
          "A weak electrolyte gives a curve.",
        ],
        remember: [
          "Only the strong-electrolyte line permits direct linear extrapolation.",
        ],
      },
      {
        id: "ec-2-3",
        title: "Molar vs equivalent",
        intro: "For conductivity in S/cm, use concentrations per litre.",
        points: ["$\\Lambda_m=1000\\kappa/M$", "$\\Lambda_{eq}=1000\\kappa/N$"],
        remember: [
          "Divide molar conductivity by the n-factor to get equivalent conductivity.",
        ],
      },
    ],
  },
  {
    slug: "kohlrausch-law",
    title: "Kohlrausch's Law and Its Applications",
    description: "Independent migration · Weak electrolytes",
    tone: "violet",
    cards: [
      {
        id: "ec-3-1",
        title: "Independent migration",
        intro: "Each ion contributes independently at **infinite dilution**.",
        points: [
          "Multiply ionic values by their stoichiometric coefficients.",
          "For barium chloride, count two chloride ions.",
        ],
        remember: [
          "Cancel common ions to find a weak electrolyte’s limiting conductivity.",
        ],
      },
      {
        id: "ec-3-2",
        title: "Weak electrolytes",
        intro: "Estimate dissociation using conductivities.",
        points: [
          "$\\alpha=\\Lambda_m/\\Lambda_m^\\circ$",
          "For a dilute 1:1 electrolyte, $K_c=C\\alpha^2/(1-\\alpha)$.",
        ],
        remember: ["Use the same units for both conductivities."],
      },
    ],
  },
  {
    slug: "electrochemical-cells",
    title: "Electrochemical Cells",
    description: "Daniell cell · Cell voltage",
    tone: "amber",
    cards: [
      {
        id: "ec-4-1",
        title: "Daniell cell",
        intro: "**Zinc oxidises** and copper ions are reduced.",
        points: [
          "Electrons flow from Zn to Cu in the wire.",
          "The salt bridge carries ions and maintains neutrality.",
        ],
        remember: ["Oxidation always occurs at the anode."],
      },
      {
        id: "ec-4-2",
        title: "Cell voltage",
        intro:
          "Subtract the anode reduction potential from the cathode reduction potential.",
        points: [
          "$E^\\circ_{cell}=0.34-(-0.76)=1.10\\,V$",
          "EMF is measured at zero current.",
        ],
        remember: ["Do not multiply electrode potentials by coefficients."],
      },
    ],
  },
  {
    slug: "electrochemical-series",
    title: "Standard Electrode Potential and the Electrochemical Series",
    description: "The hydrogen reference · Displacement",
    tone: "rose",
    cards: [
      {
        id: "ec-5-1",
        title: "The hydrogen reference",
        intro:
          "Standard hydrogen electrode potential is assigned **zero volts**.",
        points: [
          "Zinc has a negative standard reduction potential.",
          "Copper has a positive standard reduction potential.",
        ],
        remember: ["A higher reduction potential favours reduction."],
      },
      {
        id: "ec-5-2",
        title: "Displacement",
        intro: "Zinc can reduce copper ions under standard conditions.",
        points: [
          "Zinc is the **reducing agent**.",
          "Copper ions are the **oxidising agent**.",
        ],
        remember: [
          "Positive standard voltage predicts thermodynamic favourability under standard conditions.",
        ],
      },
    ],
  },
  {
    slug: "nernst-equation",
    title: "Nernst Equation, EMF and Equilibrium Constant",
    description: "Nernst equation · Equilibrium and work",
    tone: "orange",
    cards: [
      {
        id: "ec-6-1",
        title: "Nernst equation",
        intro: "$E=E^\\circ-(RT/nF)\\ln Q$",
        points: [
          "For the Daniell cell, approximate Q by the zinc to copper ion concentration ratio.",
          "Increasing Q lowers the cell voltage.",
        ],
        remember: ["Pure solids have unit activity."],
      },
      {
        id: "ec-6-2",
        title: "Equilibrium and work",
        intro: "At equilibrium, $Q=K$ and $E=0$.",
        points: [
          "$\\Delta G^\\circ=-nFE^\\circ$",
          "$\\Delta G^\\circ=-RT\\ln K$",
        ],
        remember: ["Gibbs energy is additive; voltage is not."],
      },
    ],
  },
  {
    slug: "concentration-cells",
    title: "Concentration Cells",
    description: "Zinc concentration cell · Hydrogen pressure cell",
    tone: "violet",
    cards: [
      {
        id: "ec-7-1",
        title: "Zinc concentration cell",
        intro: "Identical half-cell couples give zero **standard** voltage.",
        points: [
          "Different concentrations produce a nonzero actual voltage.",
          "The more concentrated zinc ion solution is the cathode side.",
        ],
        remember: ["Equal activities give zero voltage."],
      },
      {
        id: "ec-7-2",
        title: "Hydrogen pressure cell",
        intro: "Hold proton activities equal.",
        points: [
          "$E=(RT/2F)\\ln(P_1/P_2)$",
          "The left electrode is the anode when its pressure is higher.",
        ],
        remember: ["Reversing the pressure ratio reverses the voltage."],
      },
    ],
  },
  {
    slug: "electrolysis-and-faraday-laws",
    title: "Electrolysis, Preferential Discharge and Faraday's Laws",
    description: "Discharge products · Faraday’s first law · Equal charge",
    tone: "orange",
    cards: [
      {
        id: "ec-8-1",
        title: "Discharge products",
        intro: "The **cathode reduces** and the **anode oxidises**.",
        points: [
          "Molten sodium chloride yields sodium and chlorine.",
          "Aqueous copper sulphate with inert electrodes typically yields copper and oxygen.",
        ],
        remember: ["Water can compete in aqueous electrolysis."],
      },
      {
        id: "ec-8-2",
        title: "Faraday’s first law",
        intro: "Deposited mass is proportional to charge at full efficiency.",
        points: ["$Q=It$", "$w=MQ/(nF)$ for molar mass M."],
        remember: ["One mole of electrons carries approximately 96500 C."],
      },
      {
        id: "ec-8-3",
        title: "Equal charge",
        intro: "For equal charge, masses scale with equivalent mass.",
        points: [
          "Equivalent mass is molar mass divided by electrons transferred per formula unit.",
          "Current efficiency measures charge used for the desired product.",
        ],
        remember: [
          "Use useful charge, not total charge, when side reactions occur.",
        ],
      },
    ],
  },
  {
    slug: "batteries-and-fuel-cells",
    title: "Batteries and Fuel Cells",
    description: "Primary cells · Lead storage cell · Hydrogen fuel cell",
    tone: "teal",
    cards: [
      {
        id: "ec-9-1",
        title: "Primary cells",
        intro: "A primary cell is not designed for recharging.",
        points: [
          "A dry cell uses a zinc anode and manganese dioxide at the cathode.",
          "A mercury cell uses zinc amalgam and mercury oxide.",
        ],
        remember: ["Mercury cell potential stays near 1.35 V."],
      },
      {
        id: "ec-9-2",
        title: "Lead storage cell",
        intro: "A **secondary cell** can be recharged.",
        points: [
          "During discharge, both plates form lead sulphate.",
          "Sulphuric acid is consumed on discharge.",
        ],
        remember: ["Charging reverses the overall reaction."],
      },
      {
        id: "ec-9-3",
        title: "Hydrogen fuel cell",
        intro: "Reactants are supplied continuously.",
        points: [
          "Hydrogen is oxidised at the anode.",
          "Oxygen is reduced at the cathode.",
        ],
        remember: ["The overall product is water."],
      },
    ],
  },
  {
    slug: "corrosion-and-prevention",
    title: "Corrosion and Its Prevention",
    description: "Rusting · Protecting iron",
    tone: "pink",
    cards: [
      {
        id: "ec-10-1",
        title: "Rusting",
        intro: "Corrosion involves coupled oxidation and reduction.",
        points: [
          "$\\mathrm{Fe\\rightarrow Fe^{2+}+2e^-}$",
          "Dissolved oxygen is reduced at cathodic sites.",
        ],
        remember: ["Rust contains hydrated iron(III) oxide."],
      },
      {
        id: "ec-10-2",
        title: "Protecting iron",
        intro: "Keep out water and oxygen or make iron the **cathode**.",
        points: [
          "Paint forms a barrier.",
          "Zinc galvanisation provides sacrificial protection.",
        ],
        remember: ["A more active metal oxidises instead of iron."],
      },
    ],
  },
];
