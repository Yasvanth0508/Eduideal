import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "carbonyl-group": {
    title: "Structure and Polarity of the Carbonyl Group (C=O)",
    modes: {
      shape: {
        name: "Shape and bonds of C=O",
        simple:
          "The carbon and its three neighbours lie flat. Two bonds join carbon and oxygen.",
        technical:
          "The carbonyl carbon is sp². It forms three σ bonds at about 120° and one π bond by sideways overlap of p orbitals.",
        reaction: "C=O = one σ bond + one π bond",
      },
      polarity: {
        name: "Polarity of the C=O bond",
        simple:
          "Oxygen pulls the shared electrons, so carbon becomes slightly positive.",
        technical:
          "Carbon is the electrophilic centre (Lewis acid) and oxygen the nucleophilic centre (Lewis base).",
        reaction: "C^(δ+)=O^(δ−)",
      },
      family: {
        name: "Aldehyde, ketone and carboxylic acid",
        simple: "All have C=O. What stands next to it decides the family.",
        technical:
          "Aldehydes have at least one H on C=O, ketones have two carbon groups, and carboxylic acids have –OH.",
        reaction: "R–CHO, R–CO–R′, R–COOH",
      },
      derivatives: {
        name: "Derivatives of carboxylic acids",
        simple: "Take the –OH of an acid away and put another group there.",
        technical: "–OH of –COOH is replaced by –Cl, –NH₂, –OR′ or –OCOR.",
        reaction: "RCOCl, RCONH₂, RCOOR′, (RCO)₂O",
      },
    },
  },
  "alcohol-oxidation": {
    title: "Aldehydes and Ketones by Oxidation of Alcohols",
    modes: {
      primary: {
        name: "Oxidation of a primary alcohol",
        simple:
          "Two hydrogens leave and an aldehyde is formed. More oxidant makes an acid.",
        technical:
          "PCC stops at the aldehyde. Acidified KMnO₄ or K₂Cr₂O₇ goes on to the carboxylic acid.",
        reaction: "R–CH₂OH → R–CHO → R–COOH",
      },
      secondary: {
        name: "Oxidation of a secondary alcohol",
        simple: "Two hydrogens leave and a ketone is formed. It stops there.",
        technical:
          "CrO₃ removes the hydrogen of –OH and the one on the carbinol carbon.",
        reaction: "R–CH(OH)–R′ → R–CO–R′",
      },
      tertiary: {
        name: "Tertiary alcohols resist oxidation",
        simple:
          "The carbon with –OH has no hydrogen to lose, so nothing happens.",
        technical:
          "Without an α-hydrogen on the carbinol carbon no C=O can form. Strong conditions break C–C bonds.",
        reaction: "(CH₃)₃C–OH → no reaction",
      },
      copper: {
        name: "Dehydrogenation over hot copper",
        simple:
          "Alcohol vapour passes over hot copper and gives off hydrogen gas.",
        technical:
          "At 573 K copper removes H₂. 1° alcohols give aldehydes and 2° alcohols give ketones.",
        reaction: "CH₃CH₂OH → CH₃CHO + H₂ (Cu, 573 K)",
      },
    },
  },
  "hydrocarbon-routes": {
    title: "Ozonolysis of Alkenes and Hydration of Alkynes",
    modes: {
      ozonolysis: {
        name: "Ozonolysis of an alkene",
        simple: "Ozone cuts the double bond. Each half gets an oxygen.",
        technical:
          "O₃ adds to C=C and gives an ozonide. Zn and H₂O split it into two carbonyl compounds.",
        reaction: "CH₃CH=CH₂ → CH₃CHO + HCHO (O₃, then Zn/H₂O)",
      },
      propyne: {
        name: "Hydration of an alkyne",
        simple:
          "Water joins the triple bond. Then one hydrogen moves and a ketone is formed.",
        technical:
          "Markovnikov addition of water with HgSO₄/H₂SO₄ gives an enol, which changes into the keto form.",
        reaction: "CH₃C≡CH + H₂O → CH₃–CO–CH₃",
      },
    },
  },
  "rosenmund-reduction": {
    title: "Rosenmund Reduction of Acid Chlorides",
    modes: {
      reduction: {
        name: "Rosenmund reduction",
        simple:
          "Hydrogen takes the place of chlorine, and the acid chloride becomes an aldehyde.",
        technical:
          "Catalytic hydrogenation of an acyl chloride over palladium on barium sulphate.",
        reaction: "C₆H₅COCl + H₂ → C₆H₅CHO + HCl (Pd–BaSO₄)",
      },
      poison: {
        name: "Role of BaSO₄ (catalyst poison)",
        simple:
          "BaSO₄ makes the metal lazy, so the reaction stops at the aldehyde.",
        technical:
          "Partly poisoned palladium does not reduce the aldehyde further to a primary alcohol.",
        reaction: "RCOCl → RCHO, not RCH₂OH",
      },
      cadmium: {
        name: "Ketones from acid chlorides and R′₂Cd",
        simple: "Each acid chloride swaps its chlorine for an alkyl group.",
        technical:
          "Dialkylcadmium, made from R′MgX and CdCl₂, reacts with acyl chlorides and stops at the ketone.",
        reaction: "2RCOCl + R′₂Cd → 2RCOR′ + CdCl₂",
      },
    },
  },
  "nitrile-routes": {
    title: "Stephen Reaction, DIBAL-H Reduction and Ketones from Nitriles",
    modes: {
      stephen: {
        name: "Stephen reaction",
        simple: "Hydrogen joins the C≡N bond. Then water changes C=N into C=O.",
        technical:
          "SnCl₂ and HCl reduce a nitrile to an imine, and hydrolysis gives the aldehyde.",
        reaction: "RCN → RCH=NH → RCHO (SnCl₂/HCl, then H₃O⁺)",
      },
      dibal: {
        name: "Reduction of an ester with DIBAL-H",
        simple:
          "Only one hydride is given at low temperature, so the ester becomes an aldehyde.",
        technical:
          "Diisobutylaluminium hydride reduces esters and nitriles to aldehydes. Water completes the reaction.",
        reaction: "RCOOR′ → RCHO + R′OH (DIBAL-H, then H₂O)",
      },
      grignard: {
        name: "Ketone from a nitrile and R′MgX",
        simple:
          "The alkyl group joins the carbon of C≡N. Acid then changes C=N into C=O.",
        technical:
          "R′MgX adds to the nitrile and gives an imine magnesium salt, which is hydrolysed to a ketone.",
        reaction: "RCN + R′MgX → RCOR′ (then H₃O⁺)",
      },
    },
  },
  "etard-reaction": {
    title: "Etard and Gattermann–Koch Reactions: Making Benzaldehyde",
    modes: {
      etard: {
        name: "Etard reaction",
        simple:
          "Chromyl chloride grips the CH₃ group. Water then sets the aldehyde free.",
        technical:
          "CrO₂Cl₂ in CS₂ oxidises –CH₃ to a chromium complex. Hydrolysis gives benzaldehyde.",
        reaction: "C₆H₅CH₃ → C₆H₅CHO (CrO₂Cl₂/CS₂, then H₃O⁺)",
      },
      chlorination: {
        name: "Side-chain chlorination and hydrolysis",
        simple:
          "Light puts two chlorines on CH₃. Water then swaps them for one oxygen.",
        technical:
          "Toluene gives benzal chloride with Cl₂ in light. Hydrolysis at 373 K gives benzaldehyde.",
        reaction: "C₆H₅CH₃ → C₆H₅CHCl₂ → C₆H₅CHO",
      },
      gattermann: {
        name: "Gattermann–Koch reaction",
        simple: "Carbon monoxide and HCl put a –CHO group on the ring.",
        technical:
          "CO and HCl with anhydrous AlCl₃/CuCl act as HCO⁺, which substitutes a ring hydrogen.",
        reaction: "C₆H₆ + CO → C₆H₅CHO (HCl, AlCl₃/CuCl)",
      },
    },
  },
  "carbonyl-boiling": {
    title: "Boiling Points and Solubility of Carbonyl Compounds",
    modes: {
      boiling: {
        name: "Comparison of boiling points",
        simple:
          "The stronger the molecules hold each other, the more heat they need to boil.",
        technical:
          "For similar molar mass: van der Waals forces, then dipole forces, then hydrogen bonds, then acid dimers.",
        reaction: "Alkane < ether < aldehyde, ketone < alcohol < acid",
      },
      dipole: {
        name: "Dipole–dipole attraction",
        simple:
          "The positive carbon of one molecule attracts the negative oxygen of the next.",
        technical:
          "Polar C=O groups attract each other. This is stronger than van der Waals forces but weaker than hydrogen bonds.",
        reaction: "C^(δ+)=O^(δ−) ··· C^(δ+)=O^(δ−)",
      },
      dimer: {
        name: "Dimer of a carboxylic acid",
        simple: "Two acid molecules hold each other with two hydrogen bonds.",
        technical:
          "Most carboxylic acids exist as dimers in the vapour or in aprotic solvents.",
        reaction: "2RCOOH ⇌ (RCOOH)₂",
      },
      water: {
        name: "Solubility in water",
        simple: "Water holds the C=O end. A long carbon chain spoils it.",
        technical:
          "The oxygen of C=O forms hydrogen bonds with water. Solubility falls as the alkyl chain gets longer.",
        reaction: "C=O ··· H–O–H",
      },
    },
  },
  "nucleophilic-addition": {
    title: "Nucleophilic Addition to C=O: Mechanism and Reactivity",
    modes: {
      mechanism: {
        name: "Mechanism of nucleophilic addition",
        simple:
          "An electron-rich particle attacks carbon. Then oxygen takes H⁺.",
        technical:
          "Nu⁻ attacks the sp² carbon from above or below the plane. A tetrahedral alkoxide forms and is protonated.",
        reaction: "R₂C=O + Nu⁻ → R₂C(Nu)–O⁻ → R₂C(Nu)–OH",
      },
      crowding: {
        name: "Aldehydes react faster than ketones",
        simple:
          "Alkyl groups block the way and push electrons to carbon, so the attack is harder.",
        technical:
          "Steric hindrance and the +I effect of two alkyl groups make the carbon of a ketone less electrophilic.",
        reaction: "HCHO > CH₃CHO > CH₃COCH₃",
      },
      order: {
        name: "Order of reactivity",
        simple: "Methanal is the fastest. Bulky ketones are the slowest.",
        technical:
          "Reactivity falls with more and larger alkyl groups. Resonance with a ring makes C=O less reactive.",
        reaction: "Methanal > ethanal > propanone",
      },
    },
  },
  "carbonyl-additions": {
    title: "Addition of HCN, NaHSO₃ and Water to C=O",
    modes: {
      hcn: {
        name: "Cyanohydrin formation",
        simple: "Cyanide joins the carbon of C=O, and oxygen takes hydrogen.",
        technical:
          "CN⁻, set free by a base, is the nucleophile. The alkoxide then takes H⁺.",
        reaction: "CH₃CHO + HCN → CH₃CH(OH)CN",
      },
      bisulphite: {
        name: "Addition of sodium hydrogensulphite",
        simple: "Sulphur joins the carbon and white crystals are formed.",
        technical:
          "The addition compound is water-soluble. Dilute acid or alkali gives back the aldehyde, so it is used for purification.",
        reaction: "CH₃CHO + NaHSO₃ ⇌ CH₃CH(OH)SO₃Na",
      },
      water: {
        name: "Hydration: gem-diol",
        simple: "Water adds to C=O, so one carbon holds two –OH groups.",
        technical:
          "The equilibrium lies on the diol side for methanal and on the ketone side for propanone.",
        reaction: "R–CO–R′ + H₂O ⇌ R–C(OH)₂–R′",
      },
    },
  },
  "grignard-addition": {
    title: "Addition of Grignard Reagents to C=O",
    modes: {
      methanal: {
        name: "Methanal gives a primary alcohol",
        simple:
          "R joins the carbon of methanal. Acid and water then set the alcohol free.",
        technical:
          "R^(δ−) of RMgX attacks the carbonyl carbon. Hydrolysis of the adduct gives a 1° alcohol.",
        reaction: "HCHO + RMgX → R–CH₂–OH",
      },
      ethanal: {
        name: "Other aldehydes give a secondary alcohol",
        simple:
          "The new carbon group joins, so the carbon with –OH now holds two groups.",
        technical:
          "Nucleophilic addition of RMgX to an aldehyde, then hydrolysis, gives a 2° alcohol.",
        reaction: "CH₃CHO + RMgX → R–CH(OH)–CH₃",
      },
      propanone: {
        name: "Ketones give a tertiary alcohol",
        simple: "The carbon with –OH now holds three carbon groups.",
        technical:
          "Nucleophilic addition of RMgX to a ketone, then hydrolysis, gives a 3° alcohol.",
        reaction: "CH₃COCH₃ + RMgX → R–C(OH)(CH₃)₂",
      },
    },
  },
  "acetal-formation": {
    title: "Formation of Hemiacetals, Acetals and Ketals",
    modes: {
      acetal: {
        name: "Hemiacetal and acetal formation",
        simple:
          "One alcohol adds to the aldehyde. A second alcohol then takes the place of –OH.",
        technical:
          "Dry HCl protonates the oxygen and makes the carbon more electrophilic. Aqueous acid reverses the reaction.",
        reaction: "RCHO + 2R′OH ⇌ RCH(OR′)₂ + H₂O (dry HCl)",
      },
      cyclic: {
        name: "Cyclic ketal with ethylene glycol",
        simple: "Both ends of glycol hold the same carbon and close a ring.",
        technical:
          "Ketones react with ethylene glycol in dry HCl. The ring protects C=O and dilute acid removes it.",
        reaction: "R₂CO + HOCH₂CH₂OH ⇌ cyclic ketal + H₂O",
      },
    },
  },
  "ammonia-derivatives": {
    title: "Addition–Elimination with Ammonia Derivatives (H₂N–Z)",
    modes: {
      mechanism: {
        name: "Addition of H₂N–Z and loss of water",
        simple:
          "Nitrogen joins the carbon, then a water molecule leaves and C=N remains.",
        technical:
          "Nucleophilic addition gives a carbinolamine. Acid-catalysed dehydration gives >C=N–Z.",
        reaction: "R₂C=O + H₂N–Z ⇌ R₂C=N–Z + H₂O",
      },
      products: {
        name: "Imine, oxime, hydrazone, semicarbazone",
        simple: "The group Z on nitrogen decides the name of the product.",
        technical:
          "Z = H imine, OH oxime, NH₂ hydrazone, NHC₆H₅ phenylhydrazone, NHCONH₂ semicarbazone.",
        reaction: "R₂C=N–Z",
      },
      dnp: {
        name: "2,4-DNP test (Brady's test)",
        simple: "A yellow, orange or red solid shows that C=O is present.",
        technical:
          "Aldehydes and ketones give crystalline 2,4-dinitrophenylhydrazones.",
        reaction: "R₂C=O + 2,4-DNPH → 2,4-DNP hydrazone↓ + H₂O",
      },
    },
  },
  "carbonyl-reduction": {
    title: "Reduction of Aldehydes, Ketones, Acids and Esters to Alcohols",
    modes: {
      aldehyde: {
        name: "Aldehyde to primary alcohol",
        simple:
          "Hydrogen splits on the metal. One H goes to carbon and one to oxygen.",
        technical:
          "Catalytic hydrogenation on Ni, Pt or Pd, or reduction with NaBH₄ or LiAlH₄.",
        reaction: "R–CHO + H₂ → R–CH₂OH",
      },
      ketone: {
        name: "Ketone to secondary alcohol",
        simple: "BH₄⁻ gives H⁻ to carbon. Water gives H⁺ to oxygen.",
        technical:
          "Hydride transfer to the carbonyl carbon, then protonation of the alkoxide.",
        reaction: "R–CO–R′ → R–CH(OH)–R′ (NaBH₄)",
      },
      acid: {
        name: "Carboxylic acid to primary alcohol",
        simple: "A strong reducing agent takes one oxygen away.",
        technical:
          "LiAlH₄, or better diborane, reduces –COOH to –CH₂OH. NaBH₄ does not reduce it.",
        reaction: "R–COOH + 4[H] → R–CH₂OH + H₂O",
      },
      ester: {
        name: "Ester to two alcohols",
        simple: "The ester is cut into two alcohols.",
        technical: "LiAlH₄, or H₂ with a catalyst, breaks the acyl C–O bond.",
        reaction: "R–COO–R′ + 4[H] → R–CH₂OH + R′–OH",
      },
    },
  },
  deoxygenation: {
    title: "Clemmensen and Wolff–Kishner Reductions",
    modes: {
      clemmensen: {
        name: "Clemmensen reduction",
        simple: "Zinc and acid take the oxygen away as water. C=O becomes CH₂.",
        technical: "Zinc amalgam and concentrated HCl reduce >C=O to >CH₂.",
        reaction: "R–CO–R′ + 4[H] → R–CH₂–R′ + H₂O (Zn–Hg/HCl)",
      },
      wolff: {
        name: "Wolff–Kishner reduction",
        simple: "Hydrazine takes the oxygen's place. Then nitrogen gas leaves.",
        technical:
          "The hydrazone is heated with KOH in ethylene glycol and loses N₂.",
        reaction: "R₂C=O → R₂C=NNH₂ → R₂CH₂ + N₂",
      },
    },
  },
  "aldehyde-tests": {
    title: "Tollens' and Fehling's Tests for Aldehydes",
    modes: {
      electrons: {
        name: "Oxidation of an aldehyde by silver ions",
        simple:
          "The aldehyde gives electrons to silver ions and becomes an acid ion.",
        technical:
          "R–CHO is oxidised to RCOO⁻, and [Ag(NH₃)₂]⁺ is reduced to silver.",
        reaction: "RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag + 2H₂O + 4NH₃",
      },
      tollens: {
        name: "Tollens' test (silver mirror)",
        simple:
          "An aldehyde coats the glass with shiny silver. A ketone does not.",
        technical:
          "Ammoniacal silver nitrate is reduced to metallic silver by aldehydes.",
        reaction: "Ag⁺ + e⁻ → Ag (mirror)",
      },
      fehling: {
        name: "Fehling's test",
        simple:
          "Aliphatic aldehydes turn the blue solution into a red-brown solid.",
        technical:
          "Cu²⁺, held by tartrate ions, is reduced to copper(I) oxide. Aromatic aldehydes do not respond.",
        reaction: "RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ + 3H₂O",
      },
    },
  },
  "haloform-reaction": {
    title: "Haloform Reaction of Methyl Ketones",
    modes: {
      reaction: {
        name: "Mechanism of the iodoform reaction",
        simple:
          "Three iodines join the CH₃ carbon. Then the bond next to C=O breaks.",
        technical:
          "Base helps to replace all three α-hydrogens. OH⁻ attacks C=O and CI₃⁻ leaves, then takes H⁺.",
        reaction: "RCOCH₃ + 3I₂ + 4NaOH → RCOONa + CHI₃↓ + 3NaI + 3H₂O",
      },
      tubes: {
        name: "Iodoform test",
        simple:
          "A yellow solid shows a CH₃CO– group, or an alcohol that can turn into one.",
        technical:
          "Positive for CH₃CO– compounds and for CH₃CH(OH)–, which is first oxidised.",
        reaction: "CH₃CO– or CH₃CH(OH)– → CHI₃ (yellow)",
      },
    },
  },
  "aldol-condensation": {
    title: "Aldol Addition and Aldol Condensation",
    modes: {
      enolate: {
        name: "Acidity of the α-hydrogen: enolate ion",
        simple: "A base takes a hydrogen from the carbon next to C=O.",
        technical:
          "C=O withdraws electrons and the enolate ion is stabilised by resonance, so the α-hydrogen is acidic.",
        reaction: "CH₃CHO + OH⁻ ⇌ ⁻CH₂CHO + H₂O",
      },
      aldol: {
        name: "Aldol addition",
        simple:
          "Two molecules of ethanal join through a new carbon–carbon bond.",
        technical:
          "The enolate adds to C=O of a second molecule and gives a β-hydroxy aldehyde (aldol).",
        reaction: "2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO (dil. NaOH)",
      },
      heat: {
        name: "Aldol condensation: loss of water",
        simple: "On heating the aldol loses water and gets a double bond.",
        technical:
          "Dehydration gives an α,β-unsaturated aldehyde, here but-2-enal.",
        reaction: "CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO + H₂O",
      },
      crossed: {
        name: "Crossed aldol condensation",
        simple:
          "Two different aldehydes join. Here the product smells of cinnamon.",
        technical:
          "Benzaldehyde has no α-hydrogen, so only ethanal forms the enolate and one main product is obtained.",
        reaction: "C₆H₅CHO + CH₃CHO → C₆H₅CH=CHCHO + H₂O",
      },
    },
  },
  cannizzaro: {
    title: "Cannizzaro Reaction (Disproportionation)",
    modes: {
      benzaldehyde: {
        name: "Cannizzaro reaction of benzaldehyde",
        simple:
          "One molecule gives a hydrogen to the other. One becomes a salt, the other an alcohol.",
        technical:
          "Aldehydes without an α-hydrogen undergo self oxidation and reduction in concentrated alkali by hydride transfer.",
        reaction: "2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa",
      },
      methanal: {
        name: "Cannizzaro reaction of methanal",
        simple:
          "Of two methanal molecules, one becomes methanol and one a salt of methanoic acid.",
        technical:
          "Hydride transfer in concentrated alkali: one molecule is reduced, the other is oxidised.",
        reaction: "2HCHO + NaOH → CH₃OH + HCOONa",
      },
    },
  },
  "meta-substitution": {
    title: "Electrophilic Substitution of Benzaldehyde and Benzoic Acid",
    modes: {
      aldehyde: {
        name: "Nitration of benzaldehyde",
        simple: "–CHO sends the new group to the meta place.",
        technical:
          "–CHO withdraws electrons from ortho and para, so NO₂⁺ attacks at meta.",
        reaction: "C₆H₅CHO + HNO₃ → m-O₂N–C₆H₄–CHO + H₂O",
      },
      acid: {
        name: "Nitration of benzoic acid",
        simple: "–COOH sends the new group to the meta place.",
        technical: "–COOH is deactivating and meta-directing.",
        reaction: "C₆H₅COOH + HNO₃ → m-O₂N–C₆H₄–COOH + H₂O",
      },
      bromine: {
        name: "Bromination of benzoic acid",
        simple: "Bromine takes the place of hydrogen at the meta carbon.",
        technical:
          "FeBr₃ helps Br₂ to attack. No Friedel–Crafts reaction takes place with benzoic acid.",
        reaction: "C₆H₅COOH + Br₂ → m-Br–C₆H₄–COOH + HBr",
      },
    },
  },
  "making-acids": {
    title: "Preparation of Carboxylic Acids",
    modes: {
      alkylbenzene: {
        name: "Oxidation of an alkylbenzene",
        simple: "The whole side chain is cut down to one –COOH group.",
        technical:
          "Alkaline KMnO₄ oxidises any side chain with a benzylic hydrogen to –COOH.",
        reaction: "C₆H₅CH₂CH₃ → C₆H₅COOH (KMnO₄/KOH, then H₃O⁺)",
      },
      nitrile: {
        name: "Hydrolysis of a nitrile",
        simple: "Water joins twice. First an amide forms, then the acid.",
        technical:
          "H⁺ or OH⁻ catalyses the hydrolysis. Mild conditions stop at the amide.",
        reaction: "RCN → RCONH₂ → RCOOH",
      },
      grignard: {
        name: "Grignard reagent with dry ice",
        simple:
          "R joins the carbon of CO₂. Acid then sets the carboxylic acid free.",
        technical:
          "Nucleophilic addition of RMgX to CO₂ gives RCOOMgX. The chain gains one carbon.",
        reaction: "RMgX + CO₂ → RCOOMgX → RCOOH",
      },
      ester: {
        name: "Hydrolysis of an ester (saponification)",
        simple: "Alkali cuts the ester into an acid salt and an alcohol.",
        technical:
          "OH⁻ adds to the acyl carbon, R′O⁻ leaves, and the acid is changed into its salt.",
        reaction: "RCOOR′ + NaOH → RCOONa + R′OH",
      },
      chloride: {
        name: "Hydrolysis of an acid chloride",
        simple: "Water pushes chlorine out at once.",
        technical:
          "Nucleophilic acyl substitution of Cl by water. HCl is formed.",
        reaction: "RCOCl + H₂O → RCOOH + HCl",
      },
    },
  },
  "acid-strength": {
    title: "Acidity of Carboxylic Acids",
    modes: {
      ionise: {
        name: "Ionisation of a carboxylic acid in water",
        simple:
          "The acid gives H⁺ to water. The charge left behind is shared by two oxygens.",
        technical:
          "The carboxylate ion is stabilised by two equivalent resonance forms.",
        reaction: "RCOOH + H₂O ⇌ RCOO⁻ + H₃O⁺",
      },
      resonance: {
        name: "Resonance in the carboxylate ion",
        simple:
          "In the ion both C–O bonds are equal, because the charge is shared.",
        technical:
          "In HCOOH the bonds are 120 pm and 134 pm. In HCOO⁻ both are 127 pm.",
        reaction: "R–C(=O)–O⁻ ⟷ R–C(–O⁻)=O",
      },
      strength: {
        name: "Effect of substituents on acid strength",
        simple:
          "Groups that pull electrons make the acid stronger. Groups that push make it weaker.",
        technical:
          "Electron-withdrawing groups stabilise the carboxylate ion by the −I effect and lower the pK_a.",
        reaction: "CF₃COOH > FCH₂COOH > ClCH₂COOH > HCOOH > CH₃COOH",
      },
      bicarbonate: {
        name: "Sodium hydrogencarbonate test",
        simple:
          "A carboxylic acid makes the solution fizz. An alcohol or phenol does not.",
        technical:
          "Carboxylic acids are stronger than carbonic acid, so they set CO₂ free from NaHCO₃.",
        reaction: "RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂↑",
      },
    },
  },
  "ester-formation": {
    title: "Esterification of Carboxylic Acids",
    modes: {
      acid: {
        name: "Fischer esterification (mechanism)",
        simple:
          "Acid and alcohol join and water leaves. The oxygen of the alcohol stays in the ester.",
        technical:
          "Nucleophilic acyl substitution with conc. H₂SO₄ or dry HCl as catalyst. The reaction is reversible.",
        reaction: "RCOOH + R′OH ⇌ RCOOR′ + H₂O (H⁺)",
      },
      chloride: {
        name: "Ester from an acid chloride",
        simple: "An acid chloride reacts fast, and chlorine leaves.",
        technical:
          "Alcoholysis of the acyl chloride. Pyridine takes up the HCl.",
        reaction: "CH₃COCl + R–OH → CH₃COOR + HCl",
      },
      aspirin: {
        name: "Acetylation of salicylic acid: aspirin",
        simple: "The –OH group of salicylic acid gets a CH₃CO– group.",
        technical:
          "Acetic anhydride acetylates the phenolic –OH and gives acetylsalicylic acid.",
        reaction: "C₇H₆O₃ + (CH₃CO)₂O → C₉H₈O₄ + CH₃COOH",
      },
    },
  },
  "acid-derivatives": {
    title: "Acid Anhydride, Acid Chloride and Amide from –COOH",
    modes: {
      anhydride: {
        name: "Formation of an acid anhydride",
        simple: "Two acid molecules join and one water molecule leaves.",
        technical:
          "Heating with a dehydrating agent such as P₂O₅ or conc. H₂SO₄ gives the anhydride.",
        reaction: "2CH₃COOH → (CH₃CO)₂O + H₂O",
      },
      chloride: {
        name: "Acid chloride with SOCl₂",
        simple:
          "Chlorine takes the place of –OH. The other products escape as gases.",
        technical:
          "Thionyl chloride is preferred, because SO₂ and HCl are gases and leave the product pure.",
        reaction: "RCOOH + SOCl₂ → RCOCl + SO₂↑ + HCl↑",
      },
      amide: {
        name: "Reaction with ammonia: amide",
        simple: "Ammonia first forms a salt. On heating the salt loses water.",
        technical:
          "The ammonium carboxylate loses water at high temperature and gives the amide.",
        reaction: "CH₃COOH + NH₃ → CH₃COO⁻NH₄⁺ → CH₃CONH₂ + H₂O",
      },
    },
  },
  "acid-reactions": {
    title: "Decarboxylation and Hell–Volhard–Zelinsky Reaction",
    modes: {
      decarboxylation: {
        name: "Decarboxylation with soda lime",
        simple:
          "The acid group leaves as carbonate, so the chain loses one carbon.",
        technical:
          "The sodium salt is heated with soda lime (NaOH and CaO in the ratio 3 : 1).",
        reaction: "RCOONa + NaOH → R–H + Na₂CO₃ (CaO, heat)",
      },
      hvz: {
        name: "Hell–Volhard–Zelinsky (HVZ) reaction",
        simple:
          "Chlorine takes the place of a hydrogen on the carbon next to –COOH.",
        technical:
          "Acids with an α-hydrogen react with Cl₂ or Br₂ and a little red phosphorus.",
        reaction: "RCH₂COOH + Cl₂ → RCHClCOOH + HCl (red P)",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
