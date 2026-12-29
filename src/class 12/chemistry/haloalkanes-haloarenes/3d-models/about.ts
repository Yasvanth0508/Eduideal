import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "halide-classes": {
    title: "Classification of Haloalkanes and Haloarenes",
    modes: {
      carbon: {
        name: "Alkyl, allylic, benzylic, vinylic and aryl halides",
        simple:
          "Look at the carbon that holds the halogen. Its neighbours decide the name of the class.",
        technical:
          "The class depends on the hybridisation of the C–X carbon: sp³ (alkyl, allylic, benzylic) or sp² (vinylic, aryl).",
        reaction: "sp³ C–X or sp² C–X",
      },
      dihalide: {
        name: "Geminal and vicinal dihalides",
        simple:
          "Both halogens on one carbon (gem), or on two neighbouring carbons (vic).",
        technical:
          "Gem-dihalides are alkylidene halides, vic-dihalides are alkylene halides. They are position isomers.",
        reaction: "CH₃–CHCl₂ and ClCH₂–CH₂Cl",
      },
    },
  },
  "bond-polarity": {
    title: "The C–X Bond: Dipole Moment and Bond Length",
    modes: {
      dipole: {
        name: "Dipole moments of the chloromethanes",
        simple:
          "Every C–Cl bond pulls like a rope. In CCl₄ four equal pulls cancel each other.",
        technical:
          "Bond dipoles add as vectors. In tetrahedral CCl₄ the sum is zero.",
        reaction: "CH₃Cl > CH₂Cl₂ > CHCl₃ > CCl₄ = 0",
      },
      length: {
        name: "Bond length C–X",
        simple:
          "A bigger halogen atom sits further away, and its bond is weaker.",
        technical:
          "Down the group the size of the halogen grows, so bond length rises and bond enthalpy falls.",
        reaction: "C–F < C–Cl < C–Br < C–I",
      },
      ring: {
        name: "C–Cl bond in chloromethane and chlorobenzene",
        simple: "On the ring chlorine sits closer and is held more tightly.",
        technical:
          "The sp² carbon is more electronegative, and resonance gives the bond partial double bond character.",
        reaction: "177 pm (alkyl), 169 pm (aryl)",
      },
    },
  },
  "alcohol-to-halide": {
    title: "Haloalkanes from Alcohols",
    modes: {
      hx: {
        name: "Alcohol with HCl and ZnCl₂ (Lucas reagent)",
        simple:
          "–OH does not like to leave. Zinc pulls at the oxygen, and chlorine takes the place.",
        technical:
          "ZnCl₂ is a Lewis acid. It weakens the C–O bond, and Cl⁻ substitutes.",
        reaction: "R–OH + HCl → R–Cl + H₂O (ZnCl₂)",
      },
      pcl3: {
        name: "Alcohol with PCl₃",
        simple:
          "One phosphorus gives three chlorines and takes three –OH groups.",
        technical:
          "Three alcohol molecules react with one PCl₃ and give phosphorous acid.",
        reaction: "3R–OH + PCl₃ → 3R–Cl + H₃PO₃",
      },
      socl2: {
        name: "Alcohol with SOCl₂ (Darzens process)",
        simple: "The by-products are gases and fly away. Pure R–Cl is left.",
        technical:
          "Thionyl chloride is preferred, because SO₂ and HCl escape and the haloalkane is easy to purify.",
        reaction: "R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑",
      },
    },
  },
  "radical-chlorination": {
    title: "Free Radical Chlorination of Alkanes",
    modes: {
      chain: {
        name: "Free radical halogenation (chain reaction)",
        simple:
          "Light breaks Cl₂ into two hungry atoms. One takes H from the alkane, and the chain goes on and on.",
        technical:
          "Initiation, propagation and termination. The radical chain gives a mixture of isomers.",
        reaction: "C₃H₈ + Cl₂ → C₃H₇Cl + HCl (light)",
      },
    },
  },
  "alkene-addition": {
    title: "Addition of HBr and Br₂ to Alkenes",
    modes: {
      markovnikov: {
        name: "Markovnikov addition of HBr",
        simple:
          "H goes to the carbon that already has more H. Bromine goes to the other one.",
        technical:
          "Electrophilic addition over the more stable secondary carbocation.",
        reaction: "CH₃–CH=CH₂ + HBr → CH₃–CHBr–CH₃",
      },
      peroxide: {
        name: "Anti-Markovnikov addition (Kharasch, peroxide effect)",
        simple:
          "With peroxide it is the other way round: bromine goes to the end.",
        technical:
          "Br• adds first and forms the more stable secondary radical. This works only with HBr.",
        reaction: "CH₃–CH=CH₂ + HBr → CH₃–CH₂–CH₂Br (peroxide)",
      },
      bromine: {
        name: "Bromine test for unsaturation",
        simple:
          "The brown colour of bromine disappears if there is a double bond.",
        technical:
          "Br₂ in CCl₄ adds to C=C and gives a colourless vic-dibromide.",
        reaction: "CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br",
      },
    },
  },
  "halogen-exchange": {
    title: "Halogen Exchange: Finkelstein, Swarts and Hunsdiecker",
    modes: {
      finkelstein: {
        name: "Finkelstein reaction",
        simple:
          "Iodide pushes chloride out. Salt falls down as a solid and cannot come back.",
        technical:
          "NaCl and NaBr are insoluble in dry acetone, so the equilibrium moves to the iodide (Le Chatelier).",
        reaction: "R–Cl + NaI → R–I + NaCl↓ (dry acetone)",
      },
      swarts: {
        name: "Swarts reaction",
        simple: "A metal fluoride gives its fluorine and takes the bromine.",
        technical:
          "Alkyl fluorides are made by heating R–Cl or R–Br with AgF, Hg₂F₂, CoF₂ or SbF₃.",
        reaction: "CH₃–Br + AgF → CH₃–F + AgBr",
      },
      hunsdiecker: {
        name: "Hunsdiecker reaction",
        simple:
          "The acid loses CO₂, and bromine sits on the carbon that is left.",
        technical:
          "The silver salt of a carboxylic acid reacts with Br₂ in CCl₄. The chain gets one carbon shorter.",
        reaction: "CH₃COOAg + Br₂ → CH₃Br + CO₂ + AgBr",
      },
    },
  },
  "haloarene-making": {
    title: "Preparation of Haloarenes",
    modes: {
      benzene: {
        name: "Electrophilic bromination of benzene",
        simple:
          "FeBr₃ makes bromine positive and hungry. The ring gives electrons and swaps one H for Br.",
        technical:
          "Br⁺ attacks the ring, an arenium ion forms, and loss of H⁺ restores aromaticity.",
        reaction: "C₆H₆ + Br₂ → C₆H₅Br + HBr (FeBr₃)",
      },
      toluene: {
        name: "Ring bromination of toluene",
        simple:
          "In the dark with iron, bromine goes to the ring next to CH₃ or opposite to it.",
        technical:
          "CH₃ is ortho–para directing. The Lewis acid makes the electrophile Br⁺.",
        reaction: "C₆H₅CH₃ + Br₂ → BrC₆H₄CH₃ + HBr (Fe, dark)",
      },
      light: {
        name: "Side-chain bromination of toluene",
        simple: "In light, bromine goes to the CH₃ group and not to the ring.",
        technical:
          "A free radical substitution over the stable benzyl radical.",
        reaction: "C₆H₅CH₃ + Br₂ → C₆H₅CH₂Br + HBr (light)",
      },
      sandmeyer: {
        name: "Sandmeyer reaction",
        simple: "Nitrogen gas leaves the ring and chlorine takes its place.",
        technical:
          "The diazonium group is replaced by Cl, Br or CN with the copper(I) salt.",
        reaction: "C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (CuCl)",
      },
    },
  },
  "halide-properties": {
    title: "Physical Properties: Boiling Point, Melting Point, Density",
    modes: {
      halogen: {
        name: "Boiling points and the halogen",
        simple: "A bigger halogen makes the molecules stick together better.",
        technical: "Dispersion forces grow with size and number of electrons.",
        reaction: "RI > RBr > RCl > RF",
      },
      branching: {
        name: "Boiling points of isomers",
        simple: "A round molecule touches its neighbours less than a long one.",
        technical:
          "Branching reduces the surface area and the van der Waals forces.",
        reaction: "n-butyl > sec-butyl > tert-butyl bromide",
      },
      packing: {
        name: "Melting point of dihalobenzenes",
        simple:
          "The para molecule is symmetrical and fits perfectly into the crystal.",
        technical:
          "The better the packing in the lattice, the higher the melting point.",
        reaction: "para > ortho, meta",
      },
      density: {
        name: "Density of haloalkanes",
        simple: "Bromides and iodides sink in water.",
        technical:
          "Density rises with the number and the atomic mass of the halogen atoms.",
        reaction: "RCl < RBr < RI",
      },
    },
  },
  "sn2-mechanism": {
    title: "SN2 Reaction: One-Step Substitution with Inversion",
    modes: {
      attack: {
        name: "SN2 mechanism (backside attack)",
        simple:
          "OH⁻ pushes in from the back while bromine leaves at the front. The molecule turns inside out like an umbrella.",
        technical:
          "Bond making and bond breaking happen together in one transition state. The configuration is inverted (Walden inversion).",
        reaction: "HO⁻ + R–Br → [HO···R···Br]⁻ → HO–R + Br⁻",
      },
      crowding: {
        name: "Steric hindrance in SN2",
        simple:
          "OH⁻ needs free space behind the carbon. Every extra CH₃ group blocks the way a little more.",
        technical:
          "The rate falls with the number and size of the alkyl groups on the α-carbon.",
        reaction: "CH₃X > 1° > 2° > 3°",
      },
      energy: {
        name: "Energy profile of SN2",
        simple: "The reaction climbs one hill and rolls down to the products.",
        technical:
          "One transition state and no intermediate. The height of the hill is Eₐ.",
        reaction: "Rate = k[RX][Nu⁻]",
      },
    },
  },
  "sn1-mechanism": {
    title: "SN1 Reaction: Two Steps over a Carbocation",
    modes: {
      steps: {
        name: "SN1 mechanism",
        simple:
          "First bromine leaves alone, and this takes time. Then OH⁻ joins very fast.",
        technical:
          "The slow ionisation gives a flat sp² carbocation. The nucleophile is not part of the slow step.",
        reaction: "(CH₃)₃C–Br → (CH₃)₃C⁺ → (CH₃)₃C–OH",
      },
      faces: {
        name: "Racemisation in SN1",
        simple:
          "The flat ion has two equal sides. OH⁻ comes from both, so left and right hand forms are made.",
        technical:
          "Attack on both faces of the planar carbocation gives a racemic mixture.",
        reaction: "50 % inversion + 50 % retention",
      },
      energy: {
        name: "Energy profile of SN1 compared with SN2",
        simple:
          "SN1 has two hills with a valley between them. The first hill is the higher one.",
        technical:
          "The valley is the carbocation. The first transition state decides the rate.",
        reaction: "Rate = k[RX]",
      },
    },
  },
  "ambident-nucleophiles": {
    title: "Ambident Nucleophiles: CN⁻ and NO₂⁻",
    modes: {
      kcn: {
        name: "Haloalkane with KCN: nitrile",
        simple:
          "The carbon end of cyanide attacks. The chain gets one carbon longer.",
        technical:
          "KCN is ionic and gives free CN⁻. C attacks, because the C–C bond is more stable.",
        reaction: "R–X + KCN → R–C≡N + KX",
      },
      agcn: {
        name: "Haloalkane with AgCN: isocyanide",
        simple: "Silver holds the carbon end. So nitrogen must attack.",
        technical:
          "AgCN is mainly covalent, and only the lone pair of N is free.",
        reaction: "R–X + AgCN → R–N≡C + AgX",
      },
      kno2: {
        name: "Haloalkane with KNO₂: alkyl nitrite",
        simple: "The free nitrite ion attacks with its negative oxygen.",
        technical: "KNO₂ is ionic. The O atom forms the new bond.",
        reaction: "R–X + KNO₂ → R–O–N=O + KX",
      },
      agno2: {
        name: "Haloalkane with AgNO₂: nitroalkane",
        simple: "Silver holds the oxygen, so nitrogen forms the bond.",
        technical: "AgNO₂ is covalent. The lone pair of N attacks.",
        reaction: "R–X + AgNO₂ → R–NO₂ + AgX",
      },
    },
  },
  chirality: {
    title: "Chirality, Enantiomers and Optical Rotation",
    modes: {
      chiral: {
        name: "Chiral molecule: 2-chlorobutane",
        simple:
          "A molecule with four different groups is like a hand: the mirror image does not fit on it.",
        technical:
          "The molecule has an asymmetric carbon and is not superimposable on its mirror image (enantiomers).",
        reaction: "CH₃–CHCl–C₂H₅",
      },
      achiral: {
        name: "Achiral molecule: 2-chloropropane",
        simple: "Two groups are equal, so the mirror image fits exactly.",
        technical:
          "A plane of symmetry makes the molecule superimposable on its mirror image.",
        reaction: "CH₃–CHCl–CH₃",
      },
      light: {
        name: "Polarimeter and racemic mixture",
        simple:
          "One form turns the light to the right, the other one to the left. Equal amounts turn nothing.",
        technical:
          "Enantiomers rotate plane-polarised light by equal and opposite angles. A racemic mixture shows zero rotation.",
        reaction: "(+) and (−) forms, (±) = racemic",
      },
    },
  },
  elimination: {
    title: "β-Elimination: E2, E1 and Saytzeff’s Rule",
    modes: {
      e2: {
        name: "E2 mechanism",
        simple:
          "The base pulls H from one carbon while Br leaves from the next one. A double bond is left.",
        technical:
          "Dehydrohalogenation in one step: C–H and C–Br break together, and the π bond forms.",
        reaction: "CH₃–CH₂–Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻",
      },
      small: {
        name: "Saytzeff’s rule",
        simple:
          "A small base takes the inner H. The double bond comes to the middle.",
        technical:
          "The more substituted (more stable) alkene is the major product.",
        reaction: "CH₃–CHBr–CH₂–CH₃ → CH₃–CH=CH–CH₃ (major)",
      },
      bulky: {
        name: "Hofmann product with a bulky base",
        simple:
          "A big base cannot reach the inner H. It takes one from the end.",
        technical:
          "(CH₃)₃CO⁻ removes the less hindered β-hydrogen, so the less substituted alkene is the major product.",
        reaction: "→ CH₂=CH–CH₂–CH₃ (major)",
      },
      e1: {
        name: "E1 mechanism",
        simple: "First bromine leaves, then the base takes an H.",
        technical:
          "The slow step is the same as in SN1 and gives a carbocation. Loss of a β-hydrogen gives the alkene.",
        reaction: "(CH₃)₃C–Br → (CH₃)₃C⁺ → (CH₃)₂C=CH₂",
      },
    },
  },
  "grignard-reagent": {
    title: "Grignard Reagent: Formation and Reaction with Water",
    modes: {
      make: {
        name: "Formation of a Grignard reagent",
        simple: "Magnesium slips in between carbon and bromine.",
        technical:
          "Mg inserts into the C–X bond in dry ether. The C–Mg bond is covalent but very polar (Cᵟ⁻).",
        reaction: "C₂H₅Br + Mg → C₂H₅MgBr (dry ether)",
      },
      water: {
        name: "Why water must be kept out",
        simple: "A drop of water destroys the reagent. Only ethane is left.",
        technical:
          "The carbanion-like carbon takes a proton from water, alcohols or amines and gives an alkane.",
        reaction: "C₂H₅MgBr + H₂O → C₂H₆ + Mg(OH)Br",
      },
    },
  },
  "wurtz-coupling": {
    title: "Wurtz, Wurtz–Fittig, Fittig and Ullmann Reactions",
    modes: {
      wurtz: {
        name: "Wurtz reaction",
        simple:
          "Sodium takes the bromine from two alkyl halides. The two carbon chains that are left join.",
        technical:
          "Two alkyl halides couple with sodium in dry ether. The alkane has twice the number of carbon atoms.",
        reaction: "2C₂H₅Br + 2Na → C₂H₅–C₂H₅ + 2NaBr",
      },
      mixed: {
        name: "Wurtz–Fittig reaction",
        simple:
          "One partner is a benzene ring, the other one an alkyl group. They join.",
        technical:
          "An aryl halide and an alkyl halide couple with sodium in dry ether and give an alkylarene.",
        reaction: "C₆H₅Br + CH₃Br + 2Na → C₆H₅–CH₃ + 2NaBr",
      },
      fittig: {
        name: "Fittig reaction",
        simple:
          "Sodium takes the bromine from two rings, and the rings join directly.",
        technical:
          "Two aryl halides couple with sodium in dry ether and give a biaryl (biphenyl).",
        reaction: "2C₆H₅Br + 2Na → C₆H₅–C₆H₅ + 2NaBr",
      },
      ullmann: {
        name: "Ullmann reaction",
        simple:
          "The same joining of two rings, but with copper powder and heat.",
        technical:
          "Iodobenzene couples on heating with copper. The weak C–I bond breaks most easily.",
        reaction: "2C₆H₅I + 2Cu → C₆H₅–C₆H₅ + 2CuI",
      },
    },
  },
  "aryl-nucleophile": {
    title: "Nucleophilic Substitution of Haloarenes",
    modes: {
      resonance: {
        name: "Why chlorobenzene hardly reacts",
        simple:
          "Chlorine shares electrons with the ring. This makes its bond strong.",
        technical:
          "Resonance gives the C–Cl bond partial double bond character. The sp² carbon also holds Cl more tightly.",
        reaction: "C₆H₅–Cl ↔ C₆H₅=Cl⁺",
      },
      nitro: {
        name: "Activation by a para nitro group",
        simple:
          "The nitro group pulls electrons and helps OH⁻ to join the ring.",
        technical:
          "NO₂ at ortho or para stabilises the carbanion (Meisenheimer) intermediate by resonance.",
        reaction: "p-O₂N–C₆H₄–Cl + OH⁻ → p-O₂N–C₆H₄–OH + Cl⁻",
      },
      meta: {
        name: "No help from the meta position",
        simple: "From the meta place the nitro group cannot take the charge.",
        technical:
          "No resonance structure puts the negative charge on the carbon with NO₂.",
        reaction: "m-NO₂: no activation",
      },
      conditions: {
        name: "Effect of more nitro groups",
        simple:
          "Each nitro group makes the reaction easier, so less heat is needed.",
        technical:
          "The temperature falls from 623 K for chlorobenzene to warm water for the trinitro compound.",
        reaction: "623 K → 443 K → 368 K → warm water",
      },
    },
  },
  "chlorobenzene-substitution": {
    title: "Electrophilic Substitution of Chlorobenzene",
    modes: {
      chlorination: {
        name: "Chlorination of chlorobenzene",
        simple:
          "The second chlorine goes next to the first one or opposite to it, mostly opposite.",
        technical:
          "Cl deactivates by −I but directs to ortho and para by resonance. The para product is the major one.",
        reaction: "C₆H₅Cl + Cl₂ → C₆H₄Cl₂ + HCl (FeCl₃)",
      },
      nitration: {
        name: "Nitration of chlorobenzene",
        simple: "A nitro group replaces one H, mostly opposite to chlorine.",
        technical: "The electrophile is NO₂⁺ from HNO₃ and conc. H₂SO₄.",
        reaction: "C₆H₅Cl + HNO₃ → ClC₆H₄NO₂ + H₂O",
      },
      sulphonation: {
        name: "Sulphonation of chlorobenzene",
        simple: "Hot sulphuric acid puts an SO₃H group on the ring.",
        technical:
          "The electrophile is SO₃. The para acid is the major product.",
        reaction: "C₆H₅Cl + H₂SO₄ → ClC₆H₄SO₃H + H₂O",
      },
      alkylation: {
        name: "Friedel–Crafts alkylation",
        simple: "AlCl₃ makes a hungry CH₃⁺, and the ring takes it.",
        technical:
          "The electrophile is a carbocation (or its complex with AlCl₃).",
        reaction: "C₆H₅Cl + CH₃Cl → ClC₆H₄CH₃ + HCl (AlCl₃)",
      },
      acylation: {
        name: "Friedel–Crafts acylation",
        simple: "The ring takes an acetyl group and becomes a ketone.",
        technical: "The electrophile is the acylium ion CH₃CO⁺.",
        reaction: "C₆H₅Cl + CH₃COCl → ClC₆H₄COCH₃ + HCl (AlCl₃)",
      },
    },
  },
  "polyhalogen-compounds": {
    title: "Polyhalogen Compounds and Phosgene",
    modes: {
      family: {
        name: "Important polyhalogen compounds",
        simple:
          "One carbon with two, three or four halogens. They were used as solvents and medicines.",
        technical:
          "CH₂Cl₂, CHCl₃, CCl₄ and CHI₃ have tetrahedral molecules. Most of them are toxic.",
        reaction: "CH₂Cl₂, CHCl₃, CCl₄, CHI₃",
      },
      phosgene: {
        name: "Oxidation of chloroform to phosgene",
        simple: "Light and air turn chloroform into a very poisonous gas.",
        technical:
          "CHCl₃ is oxidised slowly by O₂ in light to carbonyl chloride COCl₂. So it is stored in dark, full bottles.",
        reaction: "2CHCl₃ + O₂ → 2COCl₂ + 2HCl (light)",
      },
    },
  },
  "ozone-depletion": {
    title: "Ozone Depletion by Freons (CFCs)",
    modes: {
      chain: {
        name: "Radical chain that destroys ozone",
        simple:
          "One chlorine atom breaks one ozone molecule after the other and is never used up.",
        technical:
          "UV light sets Cl• free from CF₂Cl₂. Cl• works as a catalyst in the stratosphere.",
        reaction: "Cl• + O₃ → ClO• + O₂, ClO• + O → Cl• + O₂",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
