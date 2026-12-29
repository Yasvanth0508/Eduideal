import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "amine-types": {
    title: "Structure and Classification of Amines (1°, 2°, 3°)",
    modes: {
      types: {
        name: "Primary, secondary and tertiary amines",
        simple:
          "Take ammonia and replace its hydrogens by carbon groups, one after the other.",
        technical:
          "Nitrogen is sp³ and pyramidal with one lone pair. The class is the number of alkyl or aryl groups on nitrogen.",
        reaction: "NH₃, RNH₂ (1°), R₂NH (2°), R₃N (3°)",
      },
    },
  },
  "nitro-reduction": {
    title: "Aniline by Reduction of Nitrobenzene",
    modes: {
      palladium: {
        name: "Catalytic reduction of nitrobenzene",
        simple: "Hydrogen takes both oxygens away as water. –NO₂ becomes –NH₂.",
        technical:
          "H₂ gas with finely divided Pd, Pt or Ni in ethanol reduces nitroarenes to arylamines.",
        reaction: "C₆H₅NO₂ + 3H₂ → C₆H₅NH₂ + 2H₂O",
      },
      iron: {
        name: "Reduction with iron and hydrochloric acid",
        simple:
          "Iron and acid make the hydrogen. The acid comes back, so a little is enough.",
        technical:
          "FeCl₂ is hydrolysed and sets HCl free again, so only a small amount of HCl is needed to start.",
        reaction: "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O (Fe/HCl)",
      },
    },
  },
  "carbon-count": {
    title: "Amines from Nitriles, Amides and Isocyanides",
    modes: {
      nitrile: {
        name: "Reduction of a nitrile",
        simple:
          "Hydrogen opens the triple bond. The chain gains one carbon compared with the halide.",
        technical:
          "LiAlH₄ or catalytic hydrogenation reduces R–C≡N to the primary amine R–CH₂–NH₂.",
        reaction: "CH₃C≡N + 2H₂ → CH₃CH₂NH₂",
      },
      amide: {
        name: "Reduction of an amide",
        simple: "The oxygen leaves as water and C=O becomes CH₂.",
        technical:
          "LiAlH₄ reduces an amide to an amine with the same number of carbons.",
        reaction: "CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O",
      },
      isocyanide: {
        name: "Reduction of an isocyanide",
        simple:
          "Nitrogen has carbon on both sides, so a secondary amine is formed.",
        technical: "Hydrogenation of R–N≡C gives the N-methyl amine R–NH–CH₃.",
        reaction: "CH₃CH₂NC + 4[H] → CH₃CH₂NHCH₃",
      },
    },
  },
  ammonolysis: {
    title: "Ammonolysis of Alkyl Halides",
    modes: {
      steps: {
        name: "Four steps of ammonolysis",
        simple:
          "Nitrogen takes one R group after another, until no hydrogen is left.",
        technical:
          "Nucleophilic substitution by NH₃, then by the amines formed. The end product is a quaternary ammonium salt.",
        reaction: "NH₃ → RNH₂ → R₂NH → R₃N → R₄N⁺X⁻",
      },
      excess: {
        name: "Effect of excess ammonia",
        simple:
          "With plenty of ammonia the halide meets ammonia first, so mostly 1° amine forms.",
        technical:
          "A large excess of NH₃ makes the primary amine the main product.",
        reaction: "RX + excess NH₃ → RNH₂ (main product)",
      },
    },
  },
  "hofmann-bromamide": {
    title: "Hofmann Bromamide Degradation",
    modes: {
      ethanamide: {
        name: "Hofmann bromamide reaction",
        simple:
          "The C=O carbon is cut out, and the CH₃ group moves over to nitrogen.",
        technical:
          "An amide with Br₂ and NaOH or KOH gives a 1° amine with one carbon less. The alkyl group migrates to nitrogen.",
        reaction: "CH₃CONH₂ + Br₂ + 4KOH → CH₃NH₂ + K₂CO₃ + 2KBr + 2H₂O",
      },
    },
  },
  "gabriel-synthesis": {
    title: "Gabriel Phthalimide Synthesis of Primary Amines",
    modes: {
      gabriel: {
        name: "Gabriel phthalimide synthesis",
        simple: "Nitrogen is held in a ring, so it can take only one R group.",
        technical:
          "Potassium phthalimide reacts with R–X. Alkaline hydrolysis then gives a pure aliphatic 1° amine.",
        reaction: "Phthalimide → N-alkylphthalimide → R–NH₂",
      },
    },
  },
  "hydrogen-bonding": {
    title: "Hydrogen Bonding, Boiling Point and Solubility of Amines",
    modes: {
      boiling: {
        name: "Boiling points of isomeric amines",
        simple: "More N–H hydrogens mean more links between the molecules.",
        technical:
          "1° amines have two N–H hydrogens, 2° have one, and 3° have none for intermolecular association.",
        reaction: "1° > 2° > 3°",
      },
      water: {
        name: "Solubility of amines in water",
        simple:
          "Small amines mix with water. A long carbon chain keeps water away.",
        technical:
          "Lower aliphatic amines form hydrogen bonds with water. O–H···O bonds of alcohols are stronger than N–H···N bonds.",
        reaction: "R–NH₂ ··· H–O–H",
      },
    },
  },
  "basic-nature": {
    title: "Amines as Bases: Salt Formation and Separation",
    modes: {
      salt: {
        name: "Salt formation of an amine",
        simple:
          "The lone pair of nitrogen takes H⁺. A strong base gives the amine back.",
        technical:
          "The amine is a Lewis base. Its ammonium salt is soluble in water and is reversed by NaOH.",
        reaction: "RNH₂ + HCl ⇌ RNH₃⁺Cl⁻",
      },
      separate: {
        name: "Separation of an amine by its salt",
        simple:
          "Acid moves the amine from the ether layer into the water layer.",
        technical:
          "Ammonium salts dissolve in water but not in ether, so amines can be separated from non-basic compounds.",
        reaction: "RNH₂ (ether) → RNH₃⁺ (water) → RNH₂",
      },
    },
  },
  "basic-strength": {
    title: "Basic Strength of Aliphatic Amines",
    modes: {
      gas: {
        name: "Basicity in the gas phase",
        simple:
          "Each alkyl group pushes electrons to nitrogen, so it holds H⁺ better.",
        technical:
          "Only the +I effect acts, so basicity rises with the number of alkyl groups.",
        reaction: "3° > 2° > 1° > NH₃",
      },
      solvation: {
        name: "Solvation of ammonium ions",
        simple:
          "Water holds the ion by its hydrogens. More hydrogens give a firmer hold.",
        technical:
          "Hydrogen bonding with water stabilises the ions in the order 1° > 2° > 3°.",
        reaction: "RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻",
      },
      methyl: {
        name: "Methylamines in water",
        simple:
          "Push, water and crowding act together, and dimethylamine wins.",
        technical:
          "+I effect, solvation and steric hindrance decide. The smaller the pK_b, the stronger the base.",
        reaction: "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃",
      },
      ethyl: {
        name: "Ethylamines in water",
        simple:
          "Ethyl groups push harder, so here the 3° amine beats the 1° amine.",
        technical:
          "With C₂H₅ groups the +I effect is stronger, so the order of 1° and 3° changes.",
        reaction: "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃",
      },
    },
  },
  "aniline-resonance": {
    title: "Resonance in Aniline: Why It Is a Weak Base",
    modes: {
      resonance: {
        name: "Five resonance structures of aniline",
        simple:
          "The lone pair of nitrogen moves into the ring, so it is less free.",
        technical:
          "The lone pair is delocalised over the ortho and para carbons.",
        reaction: "C₆H₅–NH₂ ⟷ ⁻C₆H₅=NH₂⁺",
      },
      proton: {
        name: "Aniline compared with ammonia",
        simple:
          "Aniline loses its sharing with the ring when it takes H⁺, so it does not like to.",
        technical:
          "The anilinium ion has only two resonance structures, aniline has five. So aniline is a weaker base than NH₃.",
        reaction: "NH₃ (pK_b 4.75) > C₆H₅NH₂ (pK_b 9.38)",
      },
    },
  },
  acylation: {
    title: "Acylation and Benzoylation of Amines",
    modes: {
      ethanoyl: {
        name: "Acylation of ethanamine",
        simple:
          "Nitrogen joins the C=O carbon and pushes chlorine out. An amide is formed.",
        technical:
          "Nucleophilic substitution of H of –NH₂ by CH₃CO–. Pyridine takes up the HCl.",
        reaction: "C₂H₅NH₂ + CH₃COCl → C₂H₅NHCOCH₃ + HCl",
      },
      benzoyl: {
        name: "Benzoylation of methanamine",
        simple:
          "The same reaction with benzoyl chloride gives an amide of benzoic acid.",
        technical: "The amine attacks C₆H₅COCl and gives N-methylbenzamide.",
        reaction: "CH₃NH₂ + C₆H₅COCl → CH₃NHCOC₆H₅ + HCl",
      },
      tertiary: {
        name: "Tertiary amines cannot be acylated",
        simple:
          "There is no hydrogen on nitrogen to give away, so no amide forms.",
        technical:
          "A 3° amine has no N–H hydrogen that an acyl group could replace.",
        reaction: "R₃N + CH₃COCl → no amide",
      },
    },
  },
  "carbylamine-test": {
    title: "Carbylamine Reaction (Isocyanide Test)",
    modes: {
      primary: {
        name: "Carbylamine reaction of a 1° amine",
        simple:
          "The amine takes the carbon of chloroform and makes a bad-smelling isocyanide.",
        technical:
          "KOH and CHCl₃ give dichlorocarbene :CCl₂, which reacts with the 1° amine and loses 2HCl.",
        reaction: "RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O",
      },
      secondary: {
        name: "2° and 3° amines do not respond",
        simple:
          "Two hydrogens on nitrogen are needed. A 2° amine has only one.",
        technical: "Without two N–H hydrogens the N≡C bond cannot form.",
        reaction: "R₂NH + CHCl₃ + KOH → no isocyanide",
      },
    },
  },
  "nitrous-acid": {
    title: "Reaction of Primary Amines with Nitrous Acid",
    modes: {
      aryl: {
        name: "Diazotisation of aniline",
        simple:
          "On ice, aniline changes into a diazonium salt. When warm it loses nitrogen.",
        technical:
          "At 273–278 K NaNO₂ and HCl give benzenediazonium chloride. The ring stabilises the ion by resonance.",
        reaction: "C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O",
      },
      alkyl: {
        name: "Aliphatic amine with nitrous acid",
        simple:
          "The diazonium ion falls apart at once. Nitrogen gas and an alcohol are left.",
        technical:
          "Alkyl diazonium salts are unstable. N₂ is set free quantitatively, which is used to estimate amino acids.",
        reaction: "RNH₂ + HNO₂ → ROH + N₂↑ + H₂O",
      },
    },
  },
  "hinsberg-test": {
    title: "Hinsberg Test for 1°, 2° and 3° Amines",
    modes: {
      primary: {
        name: "Hinsberg test: 1° amine",
        simple:
          "The product still has one hydrogen on nitrogen. Alkali takes it and the product dissolves.",
        technical:
          "The N–H of the sulphonamide is acidic, because –SO₂– withdraws electrons strongly.",
        reaction: "C₂H₅NH₂ → C₆H₅SO₂NHC₂H₅ (soluble in alkali)",
      },
      secondary: {
        name: "Hinsberg test: 2° amine",
        simple:
          "The product has no hydrogen on nitrogen, so alkali cannot dissolve it.",
        technical:
          "An N,N-dialkylsulphonamide has no acidic hydrogen and is insoluble in alkali.",
        reaction: "(C₂H₅)₂NH → C₆H₅SO₂N(C₂H₅)₂ (insoluble)",
      },
      tertiary: {
        name: "Hinsberg test: 3° amine",
        simple: "A 3° amine has no hydrogen to give, so it does not react.",
        technical: "3° amines do not react with benzenesulphonyl chloride.",
        reaction: "(C₂H₅)₃N + C₆H₅SO₂Cl → no reaction",
      },
    },
  },
  "aniline-bromination": {
    title: "Bromination of Aniline",
    modes: {
      direct: {
        name: "Aniline with bromine water",
        simple:
          "–NH₂ makes the ring so active that three bromines enter at once.",
        technical:
          "–NH₂ is strongly activating and ortho/para directing. A white precipitate of 2,4,6-tribromoaniline forms.",
        reaction: "C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr",
      },
      protected: {
        name: "p-Bromoaniline by protection of –NH₂",
        simple:
          "Cover the –NH₂ group, add one bromine, then take the cover off.",
        technical:
          "Acetylation reduces the activating effect. Bromination at para and hydrolysis give p-bromoaniline.",
        reaction: "Aniline → acetanilide → p-bromoaniline",
      },
    },
  },
  "aniline-nitration": {
    title: "Nitration of Aniline",
    modes: {
      direct: {
        name: "Direct nitration of aniline",
        simple:
          "In strong acid aniline takes H⁺. That changes the place where NO₂ goes.",
        technical:
          "The anilinium ion –NH₃⁺ is meta-directing, so a large amount of m-nitroaniline forms.",
        reaction: "Para 51 %, meta 47 %, ortho 2 %",
      },
      protected: {
        name: "p-Nitroaniline by protection of –NH₂",
        simple: "Cover the –NH₂ group first. NO₂ then goes mainly to para.",
        technical:
          "Acetanilide is nitrated at para. Hydrolysis gives p-nitroaniline as the main product.",
        reaction: "Aniline → acetanilide → p-nitroaniline",
      },
    },
  },
  sulphonation: {
    title: "Sulphonation of Aniline: Sulphanilic Acid",
    modes: {
      zwitterion: {
        name: "Sulphanilic acid and its zwitter ion",
        simple:
          "Heat moves the sulphur group to the ring. Then the molecule carries both charges itself.",
        technical:
          "Anilinium hydrogensulphate gives p-aminobenzenesulphonic acid at 453–473 K, which exists as a zwitter ion.",
        reaction: "C₆H₅NH₂ + H₂SO₄ → ⁺H₃N–C₆H₄–SO₃⁻ + H₂O",
      },
    },
  },
  "diazonium-reactions": {
    title: "Replacement Reactions of Diazonium Salts (Sandmeyer and Others)",
    modes: {
      chloro: {
        name: "Sandmeyer reaction: chlorobenzene",
        simple: "Nitrogen leaves as a gas and chlorine takes its place.",
        technical:
          "Cu(I) chloride in HCl replaces N₂⁺ by Cl. With copper powder and HCl it is the Gattermann reaction.",
        reaction: "C₆H₅N₂⁺ → C₆H₅Cl + N₂↑ (CuCl/HCl)",
      },
      bromo: {
        name: "Sandmeyer reaction: bromobenzene",
        simple: "Nitrogen leaves as a gas and bromine takes its place.",
        technical: "Cu(I) bromide in HBr replaces the diazonium group by Br.",
        reaction: "C₆H₅N₂⁺ → C₆H₅Br + N₂↑ (CuBr/HBr)",
      },
      cyano: {
        name: "Sandmeyer reaction: benzonitrile",
        simple: "Nitrogen leaves and a –CN group takes its place.",
        technical:
          "Cu(I) cyanide with KCN gives the nitrile, which can be changed into benzoic acid.",
        reaction: "C₆H₅N₂⁺ → C₆H₅CN + N₂↑ (CuCN/KCN)",
      },
      iodo: {
        name: "Replacement by iodide",
        simple: "Shake with potassium iodide. No copper is needed.",
        technical: "I⁻ replaces the diazonium group directly.",
        reaction: "C₆H₅N₂⁺ → C₆H₅I + N₂↑ (KI)",
      },
      fluoro: {
        name: "Balz–Schiemann reaction",
        simple: "Fluorine from HBF₄ enters the ring when the salt is heated.",
        technical:
          "Arenediazonium fluoroborate precipitates and gives the aryl fluoride on heating.",
        reaction: "C₆H₅N₂⁺BF₄⁻ → C₆H₅F + BF₃ + N₂↑",
      },
      hydroxy: {
        name: "Replacement by –OH",
        simple: "Warm the solution. Water puts an –OH group on the ring.",
        technical: "At 283 K or above the salt is hydrolysed to phenol.",
        reaction: "C₆H₅N₂⁺ + H₂O → C₆H₅OH + N₂↑ + H⁺",
      },
      hydro: {
        name: "Replacement by hydrogen",
        simple: "A mild reducing agent puts hydrogen where nitrogen was.",
        technical:
          "Hypophosphorous acid or ethanol reduces the salt to the arene and is itself oxidised.",
        reaction: "C₆H₅N₂⁺ → C₆H₆ + N₂↑ (H₃PO₂ + H₂O)",
      },
      nitro: {
        name: "Replacement by –NO₂",
        simple:
          "Fluoroborate salt, sodium nitrite and copper put –NO₂ on the ring.",
        technical:
          "The diazonium fluoroborate is heated with aqueous NaNO₂ and copper.",
        reaction: "C₆H₅N₂⁺BF₄⁻ → C₆H₅NO₂ + N₂↑ (NaNO₂, Cu)",
      },
    },
  },
  "azo-coupling": {
    title: "Azo Coupling: Making an Azo Dye",
    modes: {
      phenol: {
        name: "Coupling with phenol: orange dye",
        simple: "Two rings join through both nitrogens and a colour appears.",
        technical:
          "The diazonium ion is a weak electrophile. It attacks the para place of phenoxide and gives p-hydroxyazobenzene.",
        reaction: "C₆H₅N₂⁺ + C₆H₅OH → C₆H₅–N=N–C₆H₄–OH + H⁺",
      },
      aniline: {
        name: "Coupling with aniline: yellow dye",
        simple: "Two rings join through both nitrogens and a colour appears.",
        technical:
          "Coupling at the para place of aniline in mild acid gives p-aminoazobenzene.",
        reaction: "C₆H₅N₂⁺ + C₆H₅NH₂ → C₆H₅–N=N–C₆H₄–NH₂ + H⁺",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
