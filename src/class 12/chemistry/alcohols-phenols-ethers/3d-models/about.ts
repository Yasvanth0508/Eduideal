import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "alcohol-classes": {
    title: "Classification of Alcohols: 1°, 2°, 3° and Polyhydric",
    modes: {
      degree: {
        name: "Primary, secondary and tertiary alcohols",
        simple:
          "Count how many carbons hold the carbon with the –OH group: one, two or three.",
        technical:
          "The class depends on the number of alkyl groups on the carbinol carbon.",
        reaction: "1° RCH₂OH, 2° R₂CHOH, 3° R₃COH",
      },
      position: {
        name: "Allylic, benzylic, vinylic alcohol and phenol",
        simple:
          "The place of –OH decides the name: next to C=C, next to a ring, or directly on them.",
        technical:
          "–OH on an sp³ carbon next to C=C (allylic) or a ring (benzylic), or on an sp² carbon (vinylic, phenol).",
        reaction: "sp³ C–OH or sp² C–OH",
      },
      count: {
        name: "Mono-, di- and trihydric alcohols",
        simple: "One, two or three –OH groups in one molecule.",
        technical:
          "Polyhydric alcohols form more hydrogen bonds, so they are viscous and boil high.",
        reaction: "Ethanol, ethylene glycol, glycerol",
      },
    },
  },
  "bond-shape": {
    title: "Bond Angles and C–O Bond Length: Alcohol, Phenol, Ether",
    modes: {
      alcohol: {
        name: "Shape of methanol",
        simple: "The two lone pairs on oxygen push the bonds together.",
        technical:
          "Oxygen is sp³. Lone pair repulsion makes the C–O–H angle a little smaller than the tetrahedral angle.",
        reaction: "C–O–H = 108.9°",
      },
      phenol: {
        name: "Shape of phenol",
        simple: "The ring pulls the oxygen closer, so the bond is shorter.",
        technical:
          "The C–O bond (136 pm) has partial double bond character, and the carbon is sp².",
        reaction: "C–O–H = 109°",
      },
      ether: {
        name: "Shape of methoxymethane",
        simple: "Two bulky groups push each other apart, so the angle opens.",
        technical:
          "Repulsion of the two alkyl groups makes the C–O–C angle larger than the tetrahedral angle.",
        reaction: "C–O–C = 111.7°",
      },
    },
  },
  "making-alcohols": {
    title: "Preparation of Alcohols from Alkenes and Halides",
    modes: {
      acid: {
        name: "Acid-catalysed hydration",
        simple:
          "Water is added to the double bond. –OH goes to the middle carbon.",
        technical:
          "Protonation gives the more stable carbocation, water attacks, H⁺ is lost (Markovnikov).",
        reaction: "CH₃–CH=CH₂ + H₂O → CH₃–CH(OH)–CH₃ (H⁺)",
      },
      boron: {
        name: "Hydroboration–oxidation",
        simple:
          "Boron goes to the end carbon and later gives its place to –OH.",
        technical:
          "Syn addition of BH₃, then oxidation with H₂O₂/OH⁻. The result is anti-Markovnikov hydration.",
        reaction: "CH₃–CH=CH₂ → CH₃–CH₂–CH₂–OH",
      },
      mercury: {
        name: "Oxymercuration–demercuration",
        simple: "Mercury helps water to join, then NaBH₄ takes mercury away.",
        technical: "Markovnikov hydration without rearrangement.",
        reaction: "CH₃–CH=CH₂ → CH₃–CH(OH)–CH₃",
      },
      halide: {
        name: "Hydrolysis of a haloalkane",
        simple: "OH⁻ comes from the back and pushes bromide out.",
        technical: "Nucleophilic substitution with aqueous KOH.",
        reaction: "CH₃CH₂Br + KOH(aq) → CH₃CH₂OH + KBr",
      },
    },
  },
  "carbonyl-reduction": {
    title: "Reduction of Carbonyl Compounds to Alcohols",
    modes: {
      aldehyde: {
        name: "Catalytic hydrogenation of an aldehyde",
        simple:
          "Hydrogen splits on the metal, and one H goes to C and one to O.",
        technical:
          "H₂ adds to C=O on Pt, Pd or Ni. An aldehyde gives a primary alcohol.",
        reaction: "R–CHO + H₂ → R–CH₂OH",
      },
      ketone: {
        name: "Reduction of a ketone with NaBH₄",
        simple: "BH₄⁻ gives H⁻ to carbon. Water gives H⁺ to oxygen.",
        technical:
          "Hydride transfer, then protonation. A ketone gives a secondary alcohol.",
        reaction: "R–CO–R′ → R–CH(OH)–R′",
      },
      acid: {
        name: "Reduction of a carboxylic acid",
        simple: "A strong reducing agent takes one oxygen away.",
        technical: "LiAlH₄ (or B₂H₆) reduces –COOH to –CH₂OH. NaBH₄ does not.",
        reaction: "R–COOH + 4[H] → R–CH₂OH + H₂O",
      },
      ester: {
        name: "Reduction of an ester",
        simple: "The ester is cut into two alcohols.",
        technical: "Hydrogenolysis of the C–O bond gives R–CH₂OH and R′–OH.",
        reaction: "R–COO–R′ + 4[H] → R–CH₂OH + R′–OH",
      },
    },
  },
  "grignard-alcohols": {
    title: "Alcohols from Grignard Reagents and Carbonyls",
    modes: {
      methanal: {
        name: "Grignard reagent with methanal: 1° alcohol",
        simple:
          "R jumps to the carbon of methanal. Water sets the alcohol free.",
        technical:
          "Nucleophilic addition of R⁻ to C=O, then hydrolysis of the magnesium alkoxide.",
        reaction: "HCHO + RMgX → R–CH₂–OH",
      },
      ethanal: {
        name: "Grignard reagent with ethanal: 2° alcohol",
        simple: "The new alcohol carbon holds two carbon groups.",
        technical: "Every aldehyde except methanal gives a secondary alcohol.",
        reaction: "CH₃CHO + RMgX → R–CH(OH)–CH₃",
      },
      propanone: {
        name: "Grignard reagent with propanone: 3° alcohol",
        simple: "The new alcohol carbon holds three carbon groups.",
        technical: "Ketones give tertiary alcohols.",
        reaction: "CH₃COCH₃ + RMgX → R–C(OH)(CH₃)₂",
      },
    },
  },
  "phenol-routes": {
    title: "Preparation of Phenol: Four Routes",
    modes: {
      dow: {
        name: "Dow’s process",
        simple:
          "Great heat and pressure force OH⁻ onto the ring. Acid gives phenol.",
        technical:
          "Chlorobenzene is fused with NaOH at 623 K and 320 atm. Acidification of sodium phenoxide gives phenol.",
        reaction: "C₆H₅Cl + NaOH → C₆H₅ONa → C₆H₅OH",
      },
      sulphonic: {
        name: "From benzenesulphonic acid",
        simple: "The SO₃H group is replaced by oxygen in molten NaOH.",
        technical:
          "Fusion with NaOH gives sodium phenoxide, then acid gives phenol.",
        reaction: "C₆H₅SO₃H → C₆H₅ONa → C₆H₅OH",
      },
      diazonium: {
        name: "From a diazonium salt",
        simple: "Warm water pushes nitrogen gas out, and –OH takes its place.",
        technical: "Hydrolysis of benzenediazonium chloride on warming.",
        reaction: "C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl",
      },
      sodalime: {
        name: "Decarboxylation of sodium salicylate",
        simple: "Soda lime tears the acid group away as carbonate.",
        technical: "Heating with NaOH and CaO removes –COONa as Na₂CO₃.",
        reaction: "HOC₆H₄COONa + NaOH → C₆H₅OH + Na₂CO₃",
      },
    },
  },
  "cumene-process": {
    title: "Cumene Process: Phenol and Acetone",
    modes: {
      cumene: {
        name: "Oxidation of cumene",
        simple:
          "Air puts two oxygen atoms into cumene. Acid then splits it into phenol and acetone.",
        technical:
          "Cumene hydroperoxide rearranges in dilute acid: the phenyl group moves from C to O.",
        reaction: "C₆H₅CH(CH₃)₂ + O₂ → C₆H₅OH + CH₃COCH₃",
      },
    },
  },
  "hydrogen-bonds": {
    title: "Hydrogen Bonds, Boiling Point and Solubility",
    modes: {
      boiling: {
        name: "Boiling points and hydrogen bonds",
        simple:
          "Ethanol molecules hold hands. You need more heat to separate them.",
        technical:
          "Intermolecular O–H···O bonds make alcohols boil higher than ethers and alkanes of similar mass.",
        reaction: "Ethanol 351 K, methoxymethane 248 K, propane 231 K",
      },
      water: {
        name: "Solubility in water",
        simple: "–OH likes water. A long carbon chain does not.",
        technical:
          "Solubility comes from hydrogen bonds with water and falls as the alkyl group grows.",
        reaction: "R–O–H···OH₂",
      },
      ether: {
        name: "Butan-1-ol and ethoxyethane",
        simple:
          "The same atoms, but only one of them has an –OH group. It boils 82 K higher.",
        technical:
          "Ethers cannot form hydrogen bonds with each other, because they have no O–H bond.",
        reaction: "Isomers of C₄H₁₀O",
      },
    },
  },
  "sodium-and-base": {
    title: "Acidic Reactions of Alcohols and Phenols",
    modes: {
      sodium: {
        name: "Reaction with sodium",
        simple: "Sodium pushes hydrogen out. Bubbles of H₂ rise.",
        technical:
          "The O–H bond breaks, and an alkoxide is formed. Alcohols act as Brønsted acids.",
        reaction: "2R–OH + 2Na → 2R–ONa + H₂",
      },
      base: {
        name: "Phenol with NaOH",
        simple: "Phenol is acidic enough to give H⁺ to NaOH. Alcohols are not.",
        technical: "Proton transfer gives sodium phenoxide and water.",
        reaction: "C₆H₅OH + NaOH → C₆H₅ONa + H₂O",
      },
    },
  },
  "acid-strength": {
    title: "Why Phenol Is More Acidic Than Alcohol",
    modes: {
      phenoxide: {
        name: "Resonance in the phenoxide ion",
        simple:
          "The negative charge wanders around the ring. Shared trouble is half the trouble.",
        technical:
          "Delocalisation over O and the ortho and para carbons stabilises phenoxide.",
        reaction: "C₆H₅OH ⇌ C₆H₅O⁻ + H⁺",
      },
      alkoxide: {
        name: "Alkoxide ions and the +I effect",
        simple:
          "Alkyl groups push electrons to the oxygen that already has too many.",
        technical:
          "The +I effect destabilises the alkoxide, so acidity falls from 1° to 3°.",
        reaction: "1° > 2° > 3°",
      },
      ladder: {
        name: "Comparison of pKₐ values",
        simple: "A small number means a strong acid.",
        technical:
          "Nitro groups at ortho and para lower the pKₐ, alkyl groups raise it.",
        reaction: "pKₐ: phenol 10.0, water 15.7, ethanol 15.9",
      },
    },
  },
  esterification: {
    title: "Esterification and Acetylation (Aspirin)",
    modes: {
      acid: {
        name: "Fischer esterification",
        simple:
          "Acid and alcohol join and lose a water molecule. The product smells like fruit.",
        technical:
          "Nucleophilic acyl substitution over a tetrahedral intermediate, catalysed by conc. H₂SO₄. It is reversible.",
        reaction: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
      },
      chloride: {
        name: "Alcohol with an acid chloride",
        simple: "Chlorine leaves easily, so this way is fast.",
        technical:
          "Pyridine takes up HCl and shifts the equilibrium to the ester.",
        reaction: "CH₃COCl + R–OH → CH₃COOR + HCl",
      },
      aspirin: {
        name: "Synthesis of aspirin",
        simple: "The –OH group of salicylic acid gets an acetyl group.",
        technical:
          "Acetylation of salicylic acid with ethanoic anhydride and H⁺.",
        reaction: "C₇H₆O₃ + (CH₃CO)₂O → C₉H₈O₄ + CH₃COOH",
      },
    },
  },
  "lucas-test": {
    title: "Lucas Test: 1°, 2° or 3° Alcohol",
    modes: {
      tubes: {
        name: "Lucas test",
        simple: "The tube that gets cloudy at once is the tertiary alcohol.",
        technical:
          "With conc. HCl and ZnCl₂ the insoluble chloride forms at once (3°), in 5 minutes (2°) or only on heating (1°).",
        reaction: "R–OH + HCl → R–Cl + H₂O (ZnCl₂)",
      },
      mechanism: {
        name: "Why 3° alcohols react fastest",
        simple:
          "Water leaves and a stable cation is left. Chloride joins at once.",
        technical: "SN1 over a tertiary carbocation.",
        reaction: "(CH₃)₃C–OH + HCl → (CH₃)₃C–Cl + H₂O",
      },
    },
  },
  "replace-oh": {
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
  dehydration: {
    title: "Acid-Catalysed Dehydration of Alcohols",
    modes: {
      steps: {
        name: "Mechanism of dehydration (E1)",
        simple:
          "H⁺ joins the oxygen, water leaves, and one H goes away. A double bond is left.",
        technical:
          "Oxonium ion (fast), carbocation (slow), loss of a β-proton (fast).",
        reaction: "CH₃–CH(OH)–CH₃ → CH₃–CH=CH₂ + H₂O",
      },
      ease: {
        name: "Ease of dehydration",
        simple: "The tertiary alcohol loses water already at low temperature.",
        technical: "The order follows the stability of the carbocation.",
        reaction: "3° > 2° > 1°",
      },
    },
  },
  oxidation: {
    title: "Oxidation and Dehydrogenation of Alcohols",
    modes: {
      primary: {
        name: "Oxidation of a primary alcohol",
        simple: "First two H atoms go: aldehyde. Then one O comes: acid.",
        technical:
          "PCC stops at the aldehyde. Acidified KMnO₄ or K₂Cr₂O₇ goes on to the carboxylic acid.",
        reaction: "R–CH₂OH → R–CHO → R–COOH",
      },
      secondary: {
        name: "Oxidation of a secondary alcohol",
        simple: "Two H atoms go, and a ketone is left.",
        technical:
          "CrO₃ removes the H of O–H and the H of the carbinol carbon.",
        reaction: "R–CH(OH)–R′ → R–CO–R′",
      },
      tertiary: {
        name: "Tertiary alcohols resist oxidation",
        simple:
          "There is no H on the carbon that holds –OH. So nothing happens.",
        technical:
          "Only strong oxidising agents at high temperature break C–C bonds.",
        reaction: "(CH₃)₃C–OH → no reaction",
      },
      copper: {
        name: "Dehydrogenation over hot copper",
        simple: "Hot copper pulls two H atoms out of the vapour.",
        technical:
          "At 573 K over Cu: 1° gives an aldehyde, 2° a ketone, 3° an alkene.",
        reaction: "CH₃CH₂OH → CH₃CHO + H₂ (Cu, 573 K)",
      },
    },
  },
  "phenol-substitution": {
    title: "Electrophilic Substitution of Phenol",
    modes: {
      nitration: {
        name: "Nitration of phenol",
        simple: "The nitro group goes next to –OH or opposite to it.",
        technical:
          "–OH activates the ring and directs to ortho and para. Dilute HNO₃ at 298 K gives both isomers.",
        reaction: "C₆H₅OH + HNO₃ → O₂N–C₆H₄–OH + H₂O",
      },
      bonds: {
        name: "o- and p-nitrophenol: hydrogen bonds",
        simple:
          "The ortho molecule holds itself. The para molecules hold each other.",
        technical:
          "Intramolecular hydrogen bonds make the ortho isomer volatile in steam. Intermolecular ones raise the boiling point of the para isomer.",
        reaction: "Ortho: intramolecular, para: intermolecular",
      },
      bromine: {
        name: "Phenol with bromine water",
        simple:
          "Three bromine atoms go in at once, and a white solid falls down.",
        technical:
          "In water phenol ionises to phenoxide, which is so reactive that no catalyst is needed.",
        reaction: "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr",
      },
    },
  },
  "kolbe-reimer": {
    title: "Kolbe’s Reaction and Reimer–Tiemann Reaction",
    modes: {
      kolbe: {
        name: "Kolbe’s reaction",
        simple:
          "Phenoxide takes CO₂ next to its oxygen. Acid gives salicylic acid.",
        technical:
          "The electron-rich ortho carbon attacks the weak electrophile CO₂.",
        reaction: "C₆H₅ONa + CO₂ → salicylic acid (after H⁺)",
      },
      reimer: {
        name: "Reimer–Tiemann reaction",
        simple:
          "Chloroform and NaOH make a hungry CCl₂. It goes to the ortho place and becomes –CHO.",
        technical:
          "Dichlorocarbene is the electrophile. Hydrolysis of the CHCl₂ group gives salicylaldehyde.",
        reaction: "C₆H₅OH + CHCl₃ + NaOH → salicylaldehyde",
      },
    },
  },
  "phenol-reactions": {
    title: "Phenol: Zinc Dust, Oxidation and FeCl₃ Test",
    modes: {
      zinc: {
        name: "Reduction with zinc dust",
        simple: "Zinc takes the oxygen away, and benzene is left.",
        technical:
          "Heating phenol with zinc dust gives benzene and zinc oxide.",
        reaction: "C₆H₅OH + Zn → C₆H₆ + ZnO",
      },
      quinone: {
        name: "Oxidation to benzoquinone",
        simple: "Phenol gets a second oxygen at the opposite place.",
        technical:
          "Chromic acid (Na₂Cr₂O₇/H₂SO₄) oxidises phenol to the conjugated diketone benzoquinone.",
        reaction: "C₆H₅OH + 2[O] → O=C₆H₄=O + H₂O",
      },
      ferric: {
        name: "Ferric chloride test for phenol",
        simple:
          "Six phenol molecules hold one iron ion. The solution turns violet.",
        technical: "Neutral FeCl₃ forms a violet complex with phenols.",
        reaction: "6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ + 6H⁺",
      },
    },
  },
  "methanol-fermentation": {
    title: "Industrial Methanol and Ethanol",
    modes: {
      methanol: {
        name: "Methanol from carbon monoxide",
        simple: "CO and hydrogen meet on a hot catalyst under pressure.",
        technical:
          "Catalytic hydrogenation at 573–673 K and 200–300 atm on ZnO–Cr₂O₃.",
        reaction: "CO + 2H₂ → CH₃OH",
      },
      ethanol: {
        name: "Ethanol by fermentation",
        simple: "Yeast eats sugar and gives alcohol and gas.",
        technical:
          "Invertase splits sucrose, and zymase turns glucose into ethanol and CO₂.",
        reaction: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
      },
    },
  },
  "iodoform-test": {
    title: "Iodoform Test (Haloform Reaction)",
    modes: {
      reaction: {
        name: "Mechanism of the iodoform reaction",
        simple:
          "Three iodine atoms go to the CH₃ next to C=O. Then this piece falls off as a yellow solid.",
        technical:
          "The α-hydrogens are replaced by iodine. OH⁻ attacks C=O, and CI₃⁻ leaves and becomes CHI₃.",
        reaction: "R–CO–CH₃ + 3I₂ + 4NaOH → CHI₃↓ + R–COONa + 3NaI + 3H₂O",
      },
      tubes: {
        name: "Which alcohols give the test?",
        simple: "Only alcohols with CH₃–CH(OH)– give yellow crystals.",
        technical:
          "The alcohol is first oxidised to a methyl ketone or to ethanal.",
        reaction: "CH₃–CH(OH)–R → CHI₃",
      },
    },
  },
  "ether-making": {
    title: "Preparation of Ethers: Dehydration and Williamson Synthesis",
    modes: {
      dehydration: {
        name: "Ether from ethanol (dehydration, 413 K)",
        simple: "Two ethanol molecules join and lose one water.",
        technical:
          "SN2 attack of ethanol on protonated ethanol. At 443 K ethene forms instead.",
        reaction: "2C₂H₅OH → C₂H₅–O–C₂H₅ + H₂O (H₂SO₄, 413 K)",
      },
      williamson: {
        name: "Williamson ether synthesis",
        simple: "The alkoxide attacks a small halide from the back.",
        technical:
          "SN2 reaction of an alkoxide with a methyl or primary halide.",
        reaction: "(CH₃)₃C–ONa + CH₃Br → (CH₃)₃C–O–CH₃ + NaBr",
      },
      wrong: {
        name: "Wrong choice: a tertiary halide",
        simple:
          "A bulky halide has no free back side. The base takes an H, and an alkene forms.",
        technical:
          "Alkoxides are strong bases, so a 3° halide gives elimination (E2).",
        reaction: "(CH₃)₃C–Br + C₂H₅O⁻ → (CH₃)₂C=CH₂",
      },
    },
  },
  "ether-cleavage": {
    title: "Cleavage of Ethers by HI",
    modes: {
      sn2: {
        name: "Cleavage by SN2",
        simple: "Iodide takes the smaller side.",
        technical:
          "The protonated ether is attacked by I⁻ at the less hindered alkyl group.",
        reaction: "CH₃–O–C₂H₅ + HI → CH₃I + C₂H₅OH",
      },
      sn1: {
        name: "Cleavage by SN1",
        simple: "If one side is tertiary, the bond breaks by itself there.",
        technical:
          "The stable tertiary carbocation forms first and then takes I⁻.",
        reaction: "(CH₃)₃C–O–CH₃ + HI → (CH₃)₃C–I + CH₃OH",
      },
      anisole: {
        name: "Cleavage of anisole",
        simple: "The bond at the ring is too strong. So the CH₃ side breaks.",
        technical:
          "The aryl–O bond has partial double bond character. The products are phenol and iodomethane.",
        reaction: "C₆H₅–O–CH₃ + HI → C₆H₅OH + CH₃I",
      },
    },
  },
  "anisole-substitution": {
    title: "Electrophilic Substitution of Anisole",
    modes: {
      bromination: {
        name: "Bromination of anisole",
        simple: "Bromine goes mostly to the place opposite to –OCH₃.",
        technical:
          "–OCH₃ activates the ring, so no Lewis acid is needed. The para isomer is about 90 %.",
        reaction: "C₆H₅OCH₃ + Br₂ → BrC₆H₄OCH₃ + HBr",
      },
      methylation: {
        name: "Friedel–Crafts alkylation of anisole",
        simple: "A methyl group goes to the ring.",
        technical:
          "CH₃Cl with anhydrous AlCl₃ in CS₂ gives CH₃⁺ as electrophile.",
        reaction: "C₆H₅OCH₃ + CH₃Cl → CH₃C₆H₄OCH₃ + HCl",
      },
      acetylation: {
        name: "Friedel–Crafts acylation of anisole",
        simple: "An acetyl group goes to the ring.",
        technical: "CH₃COCl with anhydrous AlCl₃ gives the acylium ion.",
        reaction: "C₆H₅OCH₃ + CH₃COCl → CH₃COC₆H₄OCH₃ + HCl",
      },
      nitration: {
        name: "Nitration of anisole",
        simple: "A nitro group goes to the ring, mostly opposite.",
        technical:
          "Conc. H₂SO₄ and HNO₃ give NO₂⁺, and the ortho and para isomers form.",
        reaction: "C₆H₅OCH₃ + HNO₃ → O₂NC₆H₄OCH₃ + H₂O",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
