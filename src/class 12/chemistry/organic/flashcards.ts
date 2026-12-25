import type { FlashCardGroup } from "@/components/flash-cards";
export const halo: FlashCardGroup[] = [
  {
    slug: "classification-and-nomenclature",
    title: "Introduction, Classification and Nomenclature",
    tone: "sky",
    description: "Gem or vic? · Aryl or benzylic?",
    cards: [
      {
        id: "halo-1-1",
        title: "Gem or vic?",
        intro: "Compare **positions**, not the number of halogens.",
        points: ["CH₃CHCl₂ is geminal: one carbon bears both chlorines."],
        remember: ["ClCH₂CH₂Cl is vicinal: adjacent carbons bear chlorine."],
      },
      {
        id: "halo-1-2",
        title: "Aryl or benzylic?",
        intro: "Find the carbon **directly bonded to X**.",
        points: ["In C₆H₅Cl it belongs to the aromatic ring."],
        remember: ["In C₆H₅CH₂Cl it is an sp³ side-chain carbon."],
      },
    ],
  },
  {
    slug: "carbon-halogen-bond",
    title: "Nature of the C–X Bond",
    tone: "emerald",
    description: "Bond polarity · Bond length",
    cards: [
      {
        id: "halo-2-1",
        title: "Bond polarity",
        intro: "A halogen attracts the bonding electrons towards itself.",
        points: ["Carbon is δ⁺ and attracts nucleophiles."],
        remember: [
          "Molecular dipoles are vector sums; CCl₄ has zero net dipole.",
        ],
      },
      {
        id: "halo-2-2",
        title: "Bond length",
        intro: "The **size of X** increases down the group.",
        points: ["C–F is shorter than C–Cl, C–Br and C–I."],
        remember: [
          "Aryl C–Cl is shorter than alkyl C–Cl because of hybridisation and resonance.",
        ],
      },
    ],
  },
  {
    slug: "preparation-of-haloalkanes",
    title: "Preparation of Haloalkanes",
    tone: "violet",
    description: "Starting from ROH · Halogen exchange",
    cards: [
      {
        id: "halo-3-1",
        title: "Starting from ROH",
        intro: "**SOCl₂** replaces –OH with chlorine.",
        points: ["SO₂ and HCl escape as gases."],
        remember: ["PCl₃ converts three moles of alcohol per mole of reagent."],
      },
      {
        id: "halo-3-2",
        title: "Halogen exchange",
        intro: "Choose the reaction by the **desired halogen**.",
        points: ["Finkelstein uses NaI in acetone to introduce iodine."],
        remember: ["Swarts uses a metallic fluoride to introduce fluorine."],
      },
    ],
  },
  {
    slug: "preparation-of-haloarenes",
    title: "Preparation of Haloarenes",
    tone: "amber",
    description: "Ring or side chain? · Sandmeyer reaction",
    cards: [
      {
        id: "halo-4-1",
        title: "Ring or side chain?",
        intro: "The conditions determine where toluene reacts.",
        points: ["Bromine with iron in the dark substitutes on the ring."],
        remember: [
          "Under light, radical substitution favours the benzylic position.",
        ],
      },
      {
        id: "halo-4-2",
        title: "Sandmeyer reaction",
        intro: "First make a cold **diazonium salt** from aniline.",
        points: ["Use NaNO₂ and HCl at 0–5 °C."],
        remember: ["CuCl or CuBr displaces nitrogen and gives an aryl halide."],
      },
    ],
  },
  {
    slug: "properties-of-halides",
    title: "Physical Properties",
    tone: "rose",
    description: "Boiling points · Crystal packing",
    cards: [
      {
        id: "halo-5-1",
        title: "Boiling points",
        intro:
          "Larger, more **polarisable** halogens strengthen dispersion forces.",
        points: ["For a fixed alkyl group, RI usually boils above RBr."],
        remember: [
          "Branching reduces contact area and usually lowers the boiling point.",
        ],
      },
      {
        id: "halo-5-2",
        title: "Crystal packing",
        intro: "Compare **symmetry** when predicting melting points.",
        points: ["Para-dihalobenzenes often pack efficiently."],
        remember: [
          "Do not use their similar boiling points to predict equal melting points.",
        ],
      },
    ],
  },
  {
    slug: "nucleophilic-substitution",
    title: "Nucleophilic Substitution Reactions",
    tone: "orange",
    description: "SN2 or SN1? · Ambident nucleophiles",
    cards: [
      {
        id: "halo-6-1",
        title: "SN2 or SN1?",
        intro: "Track the **slow step**.",
        points: ["SN2 involves both reactants and gives inversion."],
        remember: [
          "SN1 starts with ionisation and can give both configurations.",
        ],
      },
      {
        id: "halo-6-2",
        title: "Ambident nucleophiles",
        intro: "The **attacking atom** determines connectivity.",
        points: ["KCN favours RCN; AgCN favours RNC."],
        remember: ["KNO₂ favours RONO; AgNO₂ favours RNO₂."],
      },
    ],
  },
  {
    slug: "elimination-reactions",
    title: "Elimination Reactions",
    tone: "violet",
    description: "β-Elimination · E1 or E2?",
    cards: [
      {
        id: "halo-7-1",
        title: "β-Elimination",
        intro: "A base removes a **β-hydrogen** while the halide leaves in E2.",
        points: ["Hot alcoholic KOH favours elimination."],
        remember: ["A small base usually favours the more substituted alkene."],
      },
      {
        id: "halo-7-2",
        title: "E1 or E2?",
        intro: "**E1** has a carbocation intermediate; E2 does not.",
        points: ["E1 can rearrange; E2 occurs in one step."],
        remember: ["A bulky base can favour the less substituted alkene."],
      },
    ],
  },
  {
    slug: "haloalkanes-with-metals",
    title: "Reactions of Haloalkanes with Metals",
    tone: "orange",
    description: "Grignard reagent · Wurtz coupling",
    cards: [
      {
        id: "halo-8-1",
        title: "Grignard reagent",
        intro: "Magnesium in **dry ether** gives RMgX.",
        points: ["The carbon bonded to Mg behaves as a nucleophile."],
        remember: ["Water protonates that carbon and destroys the reagent."],
      },
      {
        id: "halo-8-2",
        title: "Wurtz coupling",
        intro: "Two alkyl groups join with sodium in dry ether.",
        points: ["Two ethyl groups give butane."],
        remember: ["Different halides may give a product mixture."],
      },
    ],
  },
  {
    slug: "reactions-of-haloarenes",
    title: "Reactions of Haloarenes",
    tone: "teal",
    description: "Aryl substitution · Halogen directing effect",
    cards: [
      {
        id: "halo-9-1",
        title: "Aryl substitution",
        intro: "Resonance strengthens the **aryl C–X bond**.",
        points: ["Ordinary SN1 would require an unstable phenyl cation."],
        remember: [
          "Ortho or para nitro groups facilitate nucleophilic aromatic substitution.",
        ],
      },
      {
        id: "halo-9-2",
        title: "Halogen directing effect",
        intro: "Halogens **deactivate** yet direct ortho and para.",
        points: ["Inductive withdrawal slows electrophilic attack."],
        remember: [
          "Lone pair donation stabilises ortho and para intermediates.",
        ],
      },
    ],
  },
  {
    slug: "polyhalogen-compounds",
    title: "Polyhalogen Compounds",
    tone: "pink",
    description: "Chloroform storage · Persistent pollutants",
    cards: [
      {
        id: "halo-10-1",
        title: "Chloroform storage",
        intro: "Air and light can oxidise CHCl₃ to **phosgene**.",
        points: ["Phosgene is highly toxic."],
        remember: ["Dark, airtight containers limit oxidation."],
      },
      {
        id: "halo-10-2",
        title: "Persistent pollutants",
        intro: "Distinguish **ozone loss** from **bioaccumulation**.",
        points: ["CFCs release chlorine radicals under stratospheric UV."],
        remember: ["DDT persists and accumulates in fatty tissues."],
      },
    ],
  },
];
export const alcohols: FlashCardGroup[] = [
  {
    slug: "classification-of-alcohols-phenols-ethers",
    title: "Introduction and Classification",
    tone: "sky",
    description: "Where is –OH? · Degree of alcohol",
    cards: [
      {
        id: "alcohols-1-1",
        title: "Where is –OH?",
        intro: "Check whether –OH is **directly on the ring**.",
        points: ["C₆H₅OH is a phenol."],
        remember: ["C₆H₅CH₂OH is a primary benzylic alcohol."],
      },
      {
        id: "alcohols-1-2",
        title: "Degree of alcohol",
        intro: "Count carbons bonded to the **–OH carbon**.",
        points: [
          "One, two and three neighbours give 1°, 2° and 3° respectively.",
        ],
        remember: ["Do not count all carbons in the molecule."],
      },
    ],
  },
  {
    slug: "nomenclature-and-structure",
    title: "Nomenclature and Structure of Functional Groups",
    tone: "emerald",
    description: "Naming ethers · Phenol bond length",
    cards: [
      {
        id: "alcohols-2-1",
        title: "Naming ethers",
        intro:
          "Use the smaller group as an **alkoxy** prefix in simple ethers.",
        points: ["CH₃OCH₂CH₃ is methoxyethane."],
        remember: ["Anisole is methoxybenzene."],
      },
      {
        id: "alcohols-2-2",
        title: "Phenol bond length",
        intro: "The phenolic C–O bond is relatively **short**.",
        points: ["The ring carbon is sp² hybridised."],
        remember: [
          "Oxygen lone-pair donation gives partial double-bond character.",
        ],
      },
    ],
  },
  {
    slug: "preparation-of-alcohols",
    title: "Preparation of Alcohols",
    tone: "violet",
    description: "Hydrating propene · Grignard addition",
    cards: [
      {
        id: "alcohols-3-1",
        title: "Hydrating propene",
        intro: "The route determines **where OH adds**.",
        points: ["Acid hydration gives propan-2-ol."],
        remember: ["Hydroboration–oxidation gives propan-1-ol."],
      },
      {
        id: "alcohols-3-2",
        title: "Grignard addition",
        intro: "Count the carbon groups **after addition**.",
        points: [
          "Methanal gives a primary alcohol, other aldehydes give secondary alcohols.",
        ],
        remember: ["Ketones give tertiary alcohols after hydrolysis."],
      },
    ],
  },
  {
    slug: "preparation-of-phenols",
    title: "Preparation of Phenols",
    tone: "amber",
    description: "Dow’s process · Cumene route",
    cards: [
      {
        id: "alcohols-4-1",
        title: "Dow’s process",
        intro: "Chlorobenzene first gives **sodium phenoxide**.",
        points: ["NaOH at 623 K and about 300 atm replaces chlorine."],
        remember: ["Acidification gives phenol."],
      },
      {
        id: "alcohols-4-2",
        title: "Cumene route",
        intro: "Oxygen converts cumene to a **hydroperoxide**.",
        points: ["Acidic cleavage produces phenol and acetone."],
        remember: [
          "Each mole of phenol is accompanied by one mole of acetone.",
        ],
      },
    ],
  },
  {
    slug: "physical-properties-of-alcohols-phenols",
    title: "Physical Properties of Alcohols and Phenols",
    tone: "rose",
    description: "Hydrogen bonding · Solubility trend",
    cards: [
      {
        id: "alcohols-5-1",
        title: "Hydrogen bonding",
        intro: "Alcohols both **donate and accept** hydrogen bonds.",
        points: ["Ethanol boils near 351 K, dimethyl ether near 248 K."],
        remember: ["These isomers have the same molar mass."],
      },
      {
        id: "alcohols-5-2",
        title: "Solubility trend",
        intro: "Water interacts with the **polar –OH group**.",
        points: ["Short-chain alcohols mix well with water."],
        remember: [
          "Longer hydrocarbon chains increase the hydrophobic fraction.",
        ],
      },
    ],
  },
  {
    slug: "acidity-and-oh-cleavage",
    title: "Acidic Nature and Reactions Involving O–H Cleavage",
    tone: "orange",
    description: "Phenol acidity · Making esters",
    cards: [
      {
        id: "alcohols-6-1",
        title: "Phenol acidity",
        intro: "Compare **conjugate bases**.",
        points: ["Phenoxide delocalises charge; simple alkoxides cannot."],
        remember: [
          "Electron-withdrawing groups usually lower the pKₐ of phenol.",
        ],
      },
      {
        id: "alcohols-6-2",
        title: "Making esters",
        intro: "**Esterification** replaces the hydrogen on oxygen.",
        points: [
          "Removing water favours ester formation from an alcohol and a carboxylic acid.",
        ],
        remember: ["Acetylation of salicylic acid gives aspirin."],
      },
    ],
  },
  {
    slug: "co-cleavage-of-alcohols",
    title: "Reactions Involving C–O Cleavage of Alcohols",
    tone: "violet",
    description: "Lucas test · Oxidation",
    cards: [
      {
        id: "alcohols-7-1",
        title: "Lucas test",
        intro: "Watch the **onset of turbidity** with HCl and ZnCl₂.",
        points: [
          "Simple tertiary alcohols react immediately, secondary ones within minutes.",
        ],
        remember: [
          "Simple primary alcohols usually stay clear at room temperature.",
        ],
      },
      {
        id: "alcohols-7-2",
        title: "Oxidation",
        intro: "Look for **C–H on the carbon bearing –OH**.",
        points: [
          "Controlled oxidation of a primary alcohol gives an aldehyde; a secondary gives a ketone.",
        ],
        remember: ["Tertiary alcohols lack that C–H bond."],
      },
    ],
  },
  {
    slug: "reactions-of-phenols",
    title: "Reactions of Phenols",
    tone: "orange",
    description: "Bromine water · Two ortho reactions",
    cards: [
      {
        id: "alcohols-8-1",
        title: "Bromine water",
        intro: "Phenol strongly activates the **ortho and para positions**.",
        points: ["Bromine water gives 2,4,6-tribromophenol."],
        remember: ["The product appears as a white precipitate."],
      },
      {
        id: "alcohols-8-2",
        title: "Two ortho reactions",
        intro: "Compare the **new functional group**.",
        points: [
          "Kolbe carboxylation gives salicylic acid after acidification.",
        ],
        remember: ["Reimer–Tiemann gives mainly salicylaldehyde."],
      },
    ],
  },
  {
    slug: "commercial-alcohols-and-tests",
    title: "Commercially Important Alcohols and Identification Tests",
    tone: "teal",
    description: "Alcohol production · Iodoform test",
    cards: [
      {
        id: "alcohols-9-1",
        title: "Alcohol production",
        intro: "Separate **methanol synthesis** from **ethanol fermentation**.",
        points: ["CO and hydrogen give methanol, which can cause blindness."],
        remember: ["One glucose yields two ethanol and two CO₂ molecules."],
      },
      {
        id: "alcohols-9-2",
        title: "Iodoform test",
        intro: "A **yellow CHI₃ precipitate** signals a positive result.",
        points: ["Ethanol and CH₃CH(OH)R alcohols respond."],
        remember: ["Pentan-2-ol is positive; pentan-3-ol is negative."],
      },
    ],
  },
  {
    slug: "ethers",
    title: "Ethers: Preparation, Properties and Reactions",
    tone: "pink",
    description: "Williamson synthesis · Ether cleavage",
    cards: [
      {
        id: "alcohols-10-1",
        title: "Williamson synthesis",
        intro: "Place the leaving group on the **less hindered partner**.",
        points: ["An alkoxide attacks a methyl or primary halide by SN2."],
        remember: ["A tertiary halide favours elimination instead."],
      },
      {
        id: "alcohols-10-2",
        title: "Ether cleavage",
        intro: "Start by **protonating oxygen**.",
        points: [
          "Iodide usually attacks the less hindered alkyl carbon by SN2.",
        ],
        remember: [
          "Anisole cleaves on the methyl side; the aryl C–O bond stays intact.",
        ],
      },
    ],
  },
];
