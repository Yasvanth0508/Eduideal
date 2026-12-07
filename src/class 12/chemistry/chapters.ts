export interface TopicItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
}

export interface ChapterItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  topics: TopicItem[];
}

export const chemistryChapters: ChapterItem[] = [
  {
    id: "chem-c01",
    slug: "solutions",
    title: "Solutions",
    order: 1,
    description: "Unit - 01: Solutions",
    topics: [
      {
        id: "chem-c01-t01",
        slug: "introduction-to-solutions",
        title: "Introduction to Solutions",
        order: 1,
      },
      {
        id: "chem-c01-t02",
        slug: "types-of-solutions",
        title: "Types of Solutions",
        order: 2,
      },
      {
        id: "chem-c01-t03",
        slug: "concentration-of-solutions",
        title: "Concentration of Solutions",
        order: 3,
      },
      {
        id: "chem-c01-t04",
        slug: "mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction",
        title: "Mole Fraction, PPM, PPB, Molarity, Molality and Mass Fraction",
        order: 4,
      },
      {
        id: "chem-c01-t05",
        slug: "normality-and-equivalent-mass",
        title: "Normality and Equivalent Mass",
        order: 5,
      },
      {
        id: "chem-c01-t06",
        slug: "solubility",
        title: "Solubility",
        order: 6,
      },
      {
        id: "chem-c01-t07",
        slug: "solubility-of-gases-and-henrys-law",
        title: "Solubility of Gases and Henry’s Law",
        order: 7,
      },
      {
        id: "chem-c01-t08",
        slug: "vapour-pressure-and-raoults-law",
        title: "Vapour Pressure and Raoult’s Law",
        order: 8,
      },
      {
        id: "chem-c01-t09",
        slug: "ideal-and-non-ideal-solutions",
        title: "Ideal and Non-Ideal Solutions",
        order: 9,
      },
      {
        id: "chem-c01-t10",
        slug: "colligative-properties-osmotic-pressure-and-abnormal-molar-mass",
        title: "Colligative Properties, Osmotic Pressure and Abnormal Molar Mass",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c03",
    slug: "chemical-kinetics",
    title: "Chemical Kinetics",
    order: 3,
    description: "Unit - 03: Chemical Kinetics",
    topics: [
      {
        id: "chem-c03-t01",
        slug: "rate-of-reaction",
        title: "Rate of Reaction",
        order: 1,
      },
      {
        id: "chem-c03-t02",
        slug: "rate-law-order-molecularity-rate-constant",
        title: "Rate Law, Order, Molecularity and Rate Constant",
        order: 2,
      },
      {
        id: "chem-c03-t03",
        slug: "finding-order-and-rate-law-from-data",
        title: "Finding the Order and Rate Law from Data",
        order: 3,
      },
      {
        id: "chem-c03-t04",
        slug: "integrated-rate-equations-and-half-life",
        title: "Integrated Rate Equations and Half-Life (Zero and First Order)",
        order: 4,
      },
      {
        id: "chem-c03-t05",
        slug: "first-order-numericals",
        title: "First-Order Numericals (Board-Style)",
        order: 5,
      },
      {
        id: "chem-c03-t06",
        slug: "pseudo-first-order-reactions",
        title: "Pseudo First-Order Reactions",
        order: 6,
      },
      {
        id: "chem-c03-t07",
        slug: "temperature-dependence-arrhenius-equation-activation-energy",
        title: "Temperature Dependence, Arrhenius Equation and Activation Energy",
        order: 7,
      },
      {
        id: "chem-c03-t08",
        slug: "arrhenius-numericals",
        title: "Arrhenius Numericals",
        order: 8,
      },
      {
        id: "chem-c03-t09",
        slug: "collision-theory-and-catalysis",
        title: "Collision Theory and Catalysis",
        order: 9,
      },
    ],
  },
  {
    id: "chem-c04",
    slug: "d-and-f-block-elements",
    title: "d & f Block Elements",
    order: 4,
    description: "Unit - 04: d & f Block Elements",
    topics: [
      {
        id: "chem-c04-t01",
        slug: "position-classification-and-electronic-configuration",
        title: "Position, Classification and Electronic Configuration",
        order: 1,
      },
      {
        id: "chem-c04-t02",
        slug: "general-physical-properties-and-trends",
        title: "General Physical Properties and Trends",
        order: 2,
      },
      {
        id: "chem-c04-t03",
        slug: "atomic-and-ionic-radii-screening-and-oxidation-states",
        title: "Atomic and Ionic Radii, Screening and Oxidation States",
        order: 3,
      },
      {
        id: "chem-c04-t04",
        slug: "ionisation-enthalpy-and-its-trends",
        title: "Ionisation Enthalpy and Its Trends",
        order: 4,
      },
      {
        id: "chem-c04-t05",
        slug: "standard-electrode-potential-and-redox-behaviour",
        title: "Standard Electrode Potential and Redox Behaviour",
        order: 5,
      },
      {
        id: "chem-c04-t06",
        slug: "magnetic-properties",
        title: "Magnetic Properties",
        order: 6,
      },
      {
        id: "chem-c04-t07",
        slug: "coloured-compounds-complex-formation-and-catalytic-properties",
        title: "Coloured Compounds, Complex Formation and Catalytic Properties",
        order: 7,
      },
      {
        id: "chem-c04-t08",
        slug: "interstitial-compounds-alloys-oxides-and-oxoanions",
        title: "Interstitial Compounds, Alloys, Oxides and Oxoanions",
        order: 8,
      },
      {
        id: "chem-c04-t09",
        slug: "preparation-and-properties-of-kmno4-k2cr2o7-and-chromyl-chloride",
        title:
          "Preparation and Properties of KMnO₄, K₂Cr₂O₇ and Chromyl Chloride",
        order: 9,
      },
      {
        id: "chem-c04-t10",
        slug: "lanthanoids-and-actinoids",
        title: "Lanthanoids and Actinoids",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c05",
    slug: "coordination-compounds",
    title: "Coordination Compounds",
    order: 5,
    description: "Unit - 05: Coordination Compounds",
    topics: [
      {
        id: "chem-c05-t01",
        slug: "molecular-addition-compounds-and-double-salts",
        title: "Molecular (Addition) Compounds and Double Salts",
        order: 1,
      },
      {
        id: "chem-c05-t02",
        slug: "some-important-terms",
        title: "Some Important Terms",
        order: 2,
      },
      {
        id: "chem-c05-t03",
        slug: "types-of-ligands",
        title: "Types of Ligands",
        order: 3,
      },
      {
        id: "chem-c05-t04",
        slug: "ligand-names-and-charges",
        title: "Ligand Names and Charges",
        order: 4,
      },
      {
        id: "chem-c05-t05",
        slug: "werners-theory-of-coordination-compounds",
        title: "Werner's Theory of Coordination Compounds",
        order: 5,
      },
      {
        id: "chem-c05-t06",
        slug: "effective-atomic-number-and-coordination-number",
        title: "Effective Atomic Number and Coordination Number",
        order: 6,
      },
      {
        id: "chem-c05-t07",
        slug: "iupac-nomenclature",
        title: "IUPAC Nomenclature",
        order: 7,
      },
      {
        id: "chem-c05-t08",
        slug: "isomerism",
        title: "Isomerism",
        order: 8,
      },
      {
        id: "chem-c05-t09",
        slug: "valence-bond-theory",
        title: "Valence Bond Theory (VBT)",
        order: 9,
      },
      {
        id: "chem-c05-t10",
        slug: "crystal-field-theory-colour-stability-and-applications",
        title: "Crystal Field Theory, Colour, Stability, and Applications",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c08",
    slug: "aldehydes-ketones-acids",
    title: "Aldehydes, Ketones and Carboxylic Acids",
    order: 8,
    description: "Unit - 08: Aldehydes, Ketones and Carboxylic Acids",
    topics: [
      {
        id: "chem-c08-t01",
        slug: "introduction-nomenclature-and-structure-of-the-carbonyl-group",
        title: "Introduction, Nomenclature and Structure of the Carbonyl Group",
        order: 1,
      },
      {
        id: "chem-c08-t02",
        slug: "preparation-of-aldehydes-and-ketones",
        title: "Preparation of Aldehydes and Ketones",
        order: 2,
      },
      {
        id: "chem-c08-t03",
        slug: "physical-properties-and-reactivity-toward-nucleophilic-addition",
        title: "Physical Properties and Reactivity Toward Nucleophilic Addition",
        order: 3,
      },
      {
        id: "chem-c08-t04",
        slug: "nucleophilic-addition-reactions",
        title:
          "Nucleophilic Addition Reactions (HCN, NaHSO₃, Grignard, Alcohols, Ammonia Derivatives)",
        order: 4,
      },
      {
        id: "chem-c08-t05",
        slug: "reduction-oxidation-and-chemical-tests",
        title:
          "Reduction, Oxidation and Chemical Tests (Distinguishing Reactions)",
        order: 5,
      },
      {
        id: "chem-c08-t06",
        slug: "reactions-of-alpha-hydrogen-aldol-cannizzaro-and-electrophilic-substitution",
        title:
          "Reactions of α-Hydrogen, Aldol, Cannizzaro and Electrophilic Substitution",
        order: 6,
      },
      {
        id: "chem-c08-t07",
        slug: "carboxylic-acids-nomenclature-structure-and-methods-of-preparation",
        title:
          "Carboxylic Acids: Nomenclature, Structure and Methods of Preparation",
        order: 7,
      },
      {
        id: "chem-c08-t08",
        slug: "carboxylic-acids-physical-properties-and-acidity",
        title: "Carboxylic Acids: Physical Properties and Acidity",
        order: 8,
      },
      {
        id: "chem-c08-t09",
        slug: "carboxylic-acids-chemical-reactions-and-uses",
        title: "Carboxylic Acids: Chemical Reactions and Uses",
        order: 9,
      },
      {
        id: "chem-c08-t10",
        slug: "integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map",
        title:
          "Integrated Problem Solving: Identification of Unknown Compounds and Name-Reaction Master Map",
        order: 10,
      },
    ],
  },
];

export default chemistryChapters;
