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
        title:
          "Colligative Properties, Osmotic Pressure and Abnormal Molar Mass",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c02",
    slug: "electrochemistry",
    title: "Electrochemistry",
    order: 2,
    description: "Unit - 02: Electrochemistry",
    topics: [
      {
        id: "chem-c02-t01",
        slug: "electrolytes-and-conductance",
        title: "Introduction, Electrolytes and Conductance",
        order: 1,
      },
      {
        id: "chem-c02-t02",
        slug: "molar-and-equivalent-conductivity",
        title: "Molar Conductivity, Equivalent Conductivity and Dilution",
        order: 2,
      },
      {
        id: "chem-c02-t03",
        slug: "kohlrausch-law",
        title: "Kohlrausch's Law and Its Applications",
        order: 3,
      },
      {
        id: "chem-c02-t04",
        slug: "electrochemical-cells",
        title: "Electrochemical Cells",
        order: 4,
      },
      {
        id: "chem-c02-t05",
        slug: "electrochemical-series",
        title: "Standard Electrode Potential and the Electrochemical Series",
        order: 5,
      },
      {
        id: "chem-c02-t06",
        slug: "nernst-equation",
        title: "Nernst Equation, EMF and Equilibrium Constant",
        order: 6,
      },
      {
        id: "chem-c02-t07",
        slug: "concentration-cells",
        title: "Concentration Cells",
        order: 7,
      },
      {
        id: "chem-c02-t08",
        slug: "electrolysis-and-faraday-laws",
        title: "Electrolysis, Preferential Discharge and Faraday's Laws",
        order: 8,
      },
      {
        id: "chem-c02-t09",
        slug: "batteries-and-fuel-cells",
        title: "Batteries and Fuel Cells",
        order: 9,
      },
      {
        id: "chem-c02-t10",
        slug: "corrosion-and-prevention",
        title: "Corrosion and Its Prevention",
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
        slug: "introduction-and-rate-of-reaction",
        title: "Introduction and Rate of Reaction",
        order: 1,
      },
      {
        id: "chem-c03-t02",
        slug: "average-and-instantaneous-rate",
        title: "Average and Instantaneous Rate",
        order: 2,
      },
      {
        id: "chem-c03-t03",
        slug: "factors-influencing-rate-of-reaction",
        title: "Factors Influencing Rate of Reaction",
        order: 3,
      },
      {
        id: "chem-c03-t04",
        slug: "rate-law-rate-constant-and-order",
        title: "Rate Law, Rate Constant and Order of Reaction",
        order: 4,
      },
      {
        id: "chem-c03-t05",
        slug: "molecularity-of-reaction",
        title: "Molecularity of Reaction",
        order: 5,
      },
      {
        id: "chem-c03-t06",
        slug: "zero-order-reaction",
        title: "Zero Order Reaction",
        order: 6,
      },
      {
        id: "chem-c03-t07",
        slug: "first-order-reaction",
        title: "First Order Reaction",
        order: 7,
      },
      {
        id: "chem-c03-t08",
        slug: "pseudo-first-order-and-temperature",
        title: "Pseudo First Order Reaction and Temperature Dependence of Rate",
        order: 8,
      },
      {
        id: "chem-c03-t09",
        slug: "arrhenius-and-collision-theory",
        title:
          "Arrhenius Equation, Activation Energy, Threshold Energy and Collision Theory",
        order: 9,
      },
      {
        id: "chem-c03-t10",
        slug: "effect-of-catalyst",
        title: "Effect of Catalyst on Rate of Reaction",
        order: 10,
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
    id: "chem-c06",
    slug: "haloalkanes-haloarenes",
    title: "Haloalkanes and Haloarenes",
    order: 6,
    description: "Unit - 06: Haloalkanes and Haloarenes",
    topics: [
      {
        id: "chem-c06-t01",
        slug: "classification-and-nomenclature",
        title: "Introduction, Classification and Nomenclature",
        order: 1
      },
      {
        id: "chem-c06-t02",
        slug: "carbon-halogen-bond",
        title: "Nature of the C–X Bond",
        order: 2
      },
      {
        id: "chem-c06-t03",
        slug: "preparation-of-haloalkanes",
        title: "Preparation of Haloalkanes",
        order: 3
      },
      {
        id: "chem-c06-t04",
        slug: "preparation-of-haloarenes",
        title: "Preparation of Haloarenes",
        order: 4
      },
      {
        id: "chem-c06-t05",
        slug: "properties-of-halides",
        title: "Physical Properties",
        order: 5
      },
      {
        id: "chem-c06-t06",
        slug: "nucleophilic-substitution",
        title: "Nucleophilic Substitution Reactions",
        order: 6
      },
      {
        id: "chem-c06-t07",
        slug: "elimination-reactions",
        title: "Elimination Reactions",
        order: 7
      },
      {
        id: "chem-c06-t08",
        slug: "haloalkanes-with-metals",
        title: "Reactions of Haloalkanes with Metals",
        order: 8
      },
      {
        id: "chem-c06-t09",
        slug: "reactions-of-haloarenes",
        title: "Reactions of Haloarenes",
        order: 9
      },
      {
        id: "chem-c06-t10",
        slug: "polyhalogen-compounds",
        title: "Polyhalogen Compounds",
        order: 10
      }
    ]
  },
  {
    id: "chem-c07",
    slug: "alcohols-phenols-ethers",
    title: "Alcohols, Phenols and Ethers",
    order: 7,
    description: "Unit - 07: Alcohols, Phenols and Ethers",
    topics: [
      {
        id: "chem-c07-t01",
        slug: "classification-of-alcohols-phenols-ethers",
        title: "Introduction and Classification",
        order: 1
      },
      {
        id: "chem-c07-t02",
        slug: "nomenclature-and-structure",
        title: "Nomenclature and Structure of Functional Groups",
        order: 2
      },
      {
        id: "chem-c07-t03",
        slug: "preparation-of-alcohols",
        title: "Preparation of Alcohols",
        order: 3
      },
      {
        id: "chem-c07-t04",
        slug: "preparation-of-phenols",
        title: "Preparation of Phenols",
        order: 4
      },
      {
        id: "chem-c07-t05",
        slug: "physical-properties-of-alcohols-phenols",
        title: "Physical Properties of Alcohols and Phenols",
        order: 5
      },
      {
        id: "chem-c07-t06",
        slug: "acidity-and-oh-cleavage",
        title: "Acidic Nature and Reactions Involving O–H Cleavage",
        order: 6
      },
      {
        id: "chem-c07-t07",
        slug: "co-cleavage-of-alcohols",
        title: "Reactions Involving C–O Cleavage of Alcohols",
        order: 7
      },
      {
        id: "chem-c07-t08",
        slug: "reactions-of-phenols",
        title: "Reactions of Phenols",
        order: 8
      },
      {
        id: "chem-c07-t09",
        slug: "commercial-alcohols-and-tests",
        title: "Commercially Important Alcohols and Identification Tests",
        order: 9
      },
      {
        id: "chem-c07-t10",
        slug: "ethers",
        title: "Ethers: Preparation, Properties and Reactions",
        order: 10
      }
    ]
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
        slug: "introduction-general-structures-and-importance",
        title: "Introduction, General Structures and Importance",
        order: 1,
      },
      {
        id: "chem-c08-t02",
        slug: "nomenclature-of-aldehydes-and-ketones",
        title: "Nomenclature of Aldehydes and Ketones",
        order: 2,
      },
      {
        id: "chem-c08-t03",
        slug: "structure-of-the-carbonyl-group",
        title: "Structure of the Carbonyl Group",
        order: 3,
      },
      {
        id: "chem-c08-t04",
        slug: "preparation-of-aldehydes-and-ketones",
        title: "Preparation of Aldehydes and Ketones",
        order: 4,
      },
      {
        id: "chem-c08-t05",
        slug: "physical-properties-of-aldehydes-and-ketones",
        title: "Physical Properties of Aldehydes and Ketones",
        order: 5,
      },
      {
        id: "chem-c08-t06",
        slug: "nucleophilic-addition-reactions",
        title: "Nucleophilic Addition Reactions",
        order: 6,
      },
      {
        id: "chem-c08-t07",
        slug: "reduction-and-oxidation-reactions",
        title: "Reduction and Oxidation Reactions",
        order: 7,
      },
      {
        id: "chem-c08-t08",
        slug: "reactions-involving-alpha-hydrogen-cannizzaro-reaction-and-uses",
        title: "Reactions Involving α-Hydrogen, Cannizzaro Reaction and Uses",
        order: 8,
      },
      {
        id: "chem-c08-t09",
        slug: "carboxylic-acids-introduction-nomenclature-structure-and-preparation",
        title:
          "Carboxylic Acids: Introduction, Nomenclature, Structure and Preparation",
        order: 9,
      },
      {
        id: "chem-c08-t10",
        slug: "carboxylic-acids-physical-properties-acidity-reactions-and-uses",
        title:
          "Carboxylic Acids: Physical Properties, Acidity, Reactions and Uses",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c09",
    slug: "amines",
    title: "Amines",
    order: 9,
    description: "Unit - 09: Amines",
    topics: [
      {
        id: "chem-c09-t01",
        slug: "structure-and-classification",
        title: "Structure and Classification of Amines",
        order: 1,
      },
      {
        id: "chem-c09-t02",
        slug: "amine-nomenclature",
        title: "Nomenclature of Amines",
        order: 2,
      },
      {
        id: "chem-c09-t03",
        slug: "preparation-of-amines",
        title: "Methods of Preparation",
        order: 3,
      },
      {
        id: "chem-c09-t04",
        slug: "physical-properties",
        title: "Physical Properties of Amines",
        order: 4,
      },
      {
        id: "chem-c09-t05",
        slug: "basic-nature",
        title: "Basic Nature of Amines",
        order: 5,
      },
      {
        id: "chem-c09-t06",
        slug: "factors-affecting-basicity",
        title: "Factors Affecting Basicity of Amines",
        order: 6,
      },
      {
        id: "chem-c09-t07",
        slug: "alkylation-and-acylation",
        title: "Reactions Involving Alkyl and Acyl Groups",
        order: 7,
      },
      {
        id: "chem-c09-t08",
        slug: "distinguishing-tests",
        title: "Distinguishing Tests for Amines",
        order: 8,
      },
      {
        id: "chem-c09-t09",
        slug: "substitution-in-aniline",
        title: "Electrophilic Substitution Reactions of Aniline",
        order: 9,
      },
      {
        id: "chem-c09-t10",
        slug: "diazonium-salts",
        title: "Diazonium Salts",
        order: 10,
      },
    ],
  },
  {
    id: "chem-c10",
    slug: "biomolecules",
    title: "Biomolecules",
    order: 10,
    description: "Unit - 10: Biomolecules",
    topics: [
      {
        id: "chem-c10-t01",
        slug: "carbohydrate-classification",
        title: "Carbohydrates: Definition and Classification",
        order: 1,
      },
      {
        id: "chem-c10-t02",
        slug: "glucose-and-fructose",
        title: "Glucose and Fructose",
        order: 2,
      },
      {
        id: "chem-c10-t03",
        slug: "disaccharides",
        title: "Disaccharides",
        order: 3,
      },
      {
        id: "chem-c10-t04",
        slug: "polysaccharides",
        title: "Polysaccharides and Importance of Carbohydrates",
        order: 4,
      },
      {
        id: "chem-c10-t05",
        slug: "amino-acids",
        title: "Amino Acids",
        order: 5,
      },
      {
        id: "chem-c10-t06",
        slug: "peptides-and-proteins",
        title: "Peptides and Classification of Proteins",
        order: 6,
      },
      {
        id: "chem-c10-t07",
        slug: "protein-structure-and-enzymes",
        title: "Structure of Proteins, Denaturation and Enzymes",
        order: 7,
      },
      {
        id: "chem-c10-t08",
        slug: "vitamins",
        title: "Vitamins",
        order: 8,
      },
      {
        id: "chem-c10-t09",
        slug: "nucleic-acids",
        title: "Nucleic Acids",
        order: 9,
      },
      {
        id: "chem-c10-t10",
        slug: "hormones-and-intext-solutions",
        title: "Hormones and Intext Question Solutions",
        order: 10,
      },
    ],
  },
];

export default chemistryChapters;
