import type { FlashCardGroup } from "@/components/flash-cards";
export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "structure-and-classification",
    title: "Structure and Classification of Amines",
    tone: "sky",
    description: "Counting groups · Shape and lone pair",
    cards: [
      {
        id: "am-1-1",
        title: "Counting groups",
        intro: "Count carbon groups bonded **directly to nitrogen**.",
        points: [
          "One gives a primary amine; two give a secondary amine.",
          "Three give a tertiary amine.",
        ],
        remember: [
          "The branching of the carbon chain does not set the amine class.",
        ],
      },
      {
        id: "am-1-2",
        title: "Shape and lone pair",
        intro:
          "A simple alkylamine has **three bonds and a lone pair** at nitrogen.",
        points: [
          "Four electron domains are approximately tetrahedral.",
          "The atoms form a trigonal pyramid.",
        ],
        remember: ["Trimethylamine has a bond angle near 108°."],
      },
    ],
  },
  {
    slug: "amine-nomenclature",
    title: "Nomenclature of Amines",
    tone: "emerald",
    description: "Choosing a parent · Aniline or benzylamine?",
    cards: [
      {
        id: "am-2-1",
        title: "Choosing a parent",
        intro: "Use the longest suitable carbon chain attached to nitrogen.",
        points: [
          "Number it to give the amino group the lowest locant.",
          "Isopropylamine is propan-2-amine.",
        ],
        remember: ["Use **N-** for a substituent on nitrogen."],
      },
      {
        id: "am-2-2",
        title: "Aniline or benzylamine?",
        intro: "Look for a **methylene spacer**.",
        points: [
          "Aniline has nitrogen directly attached to the ring.",
          "Benzylamine has a CH₂ group between them.",
        ],
        remember: ["Both are primary amines."],
      },
    ],
  },
  {
    slug: "preparation-of-amines",
    title: "Methods of Preparation",
    tone: "violet",
    description: "Keep or lose a carbon? · Gabriel synthesis · Ammonolysis",
    cards: [
      {
        id: "am-3-1",
        title: "Keep or lose a carbon?",
        intro: "Track the **carbonyl carbon** of an amide.",
        points: [
          "Reduction retains it as CH₂.",
          "Hofmann bromamide degradation removes it.",
        ],
        remember: [
          "Ethanamide gives ethanamine by reduction but methanamine by degradation.",
        ],
      },
      {
        id: "am-3-2",
        title: "Gabriel synthesis",
        intro: "Phthalimide supplies the nitrogen.",
        points: [
          "Alkylation is followed by hydrolysis.",
          "The product is a primary aliphatic amine.",
        ],
        remember: [
          "Ordinary aryl halides do not undergo the required substitution.",
        ],
      },
      {
        id: "am-3-3",
        title: "Ammonolysis",
        intro: "Ammonia displaces halide from an alkyl halide.",
        points: [
          "The resulting amine can react again.",
          "Excess ammonia favours primary amines.",
        ],
        remember: ["Further alkylation can end at a quaternary salt."],
      },
    ],
  },
  {
    slug: "physical-properties",
    title: "Physical Properties of Amines",
    tone: "amber",
    description: "Hydrogen bonding · Chain length",
    cards: [
      {
        id: "am-4-1",
        title: "Hydrogen bonding",
        intro: "Primary and secondary amines have N–H bonds.",
        points: [
          "Tertiary amines lack an N–H donor.",
          "All three classes can accept hydrogen bonds from water.",
        ],
        remember: ["Do not confuse self-association with hydration."],
      },
      {
        id: "am-4-2",
        title: "Chain length",
        intro: "The nonpolar part grows as the alkyl chain lengthens.",
        points: [
          "Small amines interact strongly with water.",
          "Longer chains usually lower water solubility.",
        ],
        remember: ["Compare similar molar masses when ranking boiling points."],
      },
    ],
  },
  {
    slug: "basic-nature",
    title: "Basic Nature of Amines",
    tone: "rose",
    description: "Salt formation · Basicity scale",
    cards: [
      {
        id: "am-5-1",
        title: "Salt formation",
        intro: "An amine is a **Lewis base**.",
        points: [
          "Nitrogen donates its lone pair to a proton.",
          "The ammonium salt usually favours water.",
        ],
        remember: ["Base regenerates the neutral amine."],
      },
      {
        id: "am-5-2",
        title: "Basicity scale",
        intro: "A larger **Kᵦ** means a stronger base.",
        points: [
          "The negative logarithm reverses the order.",
          "The solvent water is omitted from the equilibrium expression.",
        ],
        remember: ["A one-unit fall in pKᵦ means a tenfold rise in Kᵦ."],
      },
    ],
  },
  {
    slug: "factors-affecting-basicity",
    title: "Factors Affecting Basicity of Amines",
    tone: "orange",
    description: "Gas versus water · Methyl or ethyl? · Aniline basicity",
    cards: [
      {
        id: "am-6-1",
        title: "Gas versus water",
        intro: "Alkyl groups donate electron density.",
        points: [
          "Gas-phase basicity generally increases with alkyl substitution.",
          "Hydration and crowding also matter in water.",
        ],
        remember: ["Compare the stability of the protonated forms."],
      },
      {
        id: "am-6-2",
        title: "Methyl or ethyl?",
        intro: "In water the secondary amine leads both series.",
        points: [
          "Methyl: secondary, primary, tertiary, ammonia.",
          "Ethyl: secondary, tertiary, primary, ammonia.",
        ],
        remember: ["Only the middle two positions swap."],
      },
      {
        id: "am-6-3",
        title: "Aniline basicity",
        intro: "The nitrogen lone pair overlaps with the aromatic ring.",
        points: [
          "Delocalisation stabilises neutral aniline.",
          "Protonation removes that interaction.",
        ],
        remember: ["Aniline is less basic than ammonia."],
      },
    ],
  },
  {
    slug: "alkylation-and-acylation",
    title: "Reactions Involving Alkyl and Acyl Groups",
    tone: "violet",
    description: "Alkylation or acylation? · A tertiary amine",
    cards: [
      {
        id: "am-7-1",
        title: "Alkylation or acylation?",
        intro: "An **acyl** group contains a carbonyl.",
        points: [
          "Acylating a primary or secondary amine yields an amide.",
          "Alkylation adds an alkyl group instead.",
        ],
        remember: ["Aniline gives acetanilide on acetylation."],
      },
      {
        id: "am-7-2",
        title: "A tertiary amine",
        intro: "Its nitrogen carries no replaceable hydrogen.",
        points: [
          "It does not form an ordinary neutral amide by N-acylation.",
          "It can still accept an alkyl group.",
        ],
        remember: ["The Menshutkin product is a quaternary ammonium salt."],
      },
    ],
  },
  {
    slug: "distinguishing-tests",
    title: "Distinguishing Tests for Amines",
    tone: "orange",
    description: "Carbylamine test · Hinsberg test · Nitrous acid",
    cards: [
      {
        id: "am-8-1",
        title: "Carbylamine test",
        intro: "Only **primary amines** give the isocyanide test.",
        points: [
          "Both aromatic and aliphatic primary amines respond.",
          "Secondary and tertiary amines do not.",
        ],
        remember: ["Never identify a chemical by directly smelling it."],
      },
      {
        id: "am-8-2",
        title: "Hinsberg test",
        intro: "Check whether a sulphonamide forms and dissolves in alkali.",
        points: [
          "Primary: the product retains an acidic N–H.",
          "Secondary: the product has no N–H and stays insoluble.",
        ],
        remember: [
          "Tertiary: no sulphonamide; the amine dissolves in dilute acid.",
        ],
      },
      {
        id: "am-8-3",
        title: "Nitrous acid",
        intro: "Compare **primary** alkyl and aryl amines.",
        points: [
          "The alkyl diazonium intermediate quickly loses nitrogen.",
          "A cold aqueous aryl diazonium salt persists briefly.",
        ],
        remember: ["Warming the latter in water gives a phenol."],
      },
    ],
  },
  {
    slug: "substitution-in-aniline",
    title: "Electrophilic Substitution Reactions of Aniline",
    tone: "teal",
    description: "Bromine water · Protection · Why meta nitration?",
    cards: [
      {
        id: "am-9-1",
        title: "Bromine water",
        intro: "Aniline strongly activates the ring.",
        points: [
          "Electron density increases at ortho and para positions.",
          "Direct bromination gives a white precipitate.",
        ],
        remember: ["The product is 2,4,6-tribromoaniline."],
      },
      {
        id: "am-9-2",
        title: "Protection",
        intro: "Convert the amino group into an amide.",
        points: [
          "The carbonyl competes for the nitrogen lone pair.",
          "Ring activation falls, favouring monosubstitution.",
        ],
        remember: ["Hydrolysis restores the amino group."],
      },
      {
        id: "am-9-3",
        title: "Why meta nitration?",
        intro: "Strong acid protonates aniline.",
        points: [
          "The anilinium group directs substitution meta.",
          "Unprotonated aniline directs ortho and para.",
        ],
        remember: ["Direct nitration can give a mixture."],
      },
    ],
  },
  {
    slug: "diazonium-salts",
    title: "Diazonium Salts",
    tone: "pink",
    description: "Diazotisation · Replacement reactions · Azo coupling",
    cards: [
      {
        id: "am-10-1",
        title: "Diazotisation",
        intro: "A primary aromatic amine forms a diazonium salt.",
        points: [
          "Nitrous acid is generated from nitrite and acid.",
          "The aqueous solution is kept cold.",
        ],
        remember: ["This conversion is distinct from azo coupling."],
      },
      {
        id: "am-10-2",
        title: "Replacement reactions",
        intro: "In replacement, nitrogen gas leaves.",
        points: [
          "Sandmeyer uses copper(I) salts.",
          "Gattermann uses copper powder with a halogen acid.",
        ],
        remember: ["The Balz–Schiemann reaction introduces fluorine."],
      },
      {
        id: "am-10-3",
        title: "Azo coupling",
        intro: "The two nitrogen atoms **stay** in the product.",
        points: [
          "Phenol gives an orange azo dye in alkaline medium.",
          "Aniline gives a yellow azo dye in mildly acidic medium.",
        ],
        remember: ["Look for the –N=N– bridge."],
      },
    ],
  },
];
