import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "glucose-chain": {
    title: "Open-Chain Structure of Glucose and Fructose",
    modes: {
      glucose: {
        name: "D-Glucose: evidence for the open chain",
        simple:
          "Glucose has six carbons in a row. The top one is an aldehyde, and five carbons carry –OH.",
        technical:
          "Glucose is an aldohexose. HI, HCN, Br₂ water, acetic anhydride and HNO₃ each prove one part of the structure.",
        reaction: "CHO–(CHOH)₄–CH₂OH",
      },
      fructose: {
        name: "D-Fructose: a ketohexose",
        simple:
          "Fructose has the same formula, but its C=O is on the second carbon.",
        technical:
          "Fructose is a ketohexose with the ketone at C-2. From C-3 to C-6 it is like glucose. It is laevorotatory.",
        reaction: "CH₂OH–CO–(CHOH)₃–CH₂OH",
      },
    },
  },
  "ring-closure": {
    title: "Cyclic Structure of Glucose and Fructose (Haworth)",
    modes: {
      alpha: {
        name: "Formation of α-D-glucopyranose",
        simple:
          "The –OH on carbon 5 bites the aldehyde carbon and closes a ring of six.",
        technical:
          "The C-5 –OH adds to –CHO and gives a cyclic hemiacetal. In the α form the –OH on C-1 points down.",
        reaction: "Open chain ⇌ α-D-(+)-glucopyranose",
      },
      beta: {
        name: "Formation of β-D-glucopyranose",
        simple: "The same ring closes, but the new –OH on carbon 1 points up.",
        technical:
          "α and β forms differ only at C-1, the anomeric carbon. They are called anomers.",
        reaction: "Open chain ⇌ β-D-(+)-glucopyranose",
      },
      fructose: {
        name: "Formation of β-D-fructofuranose",
        simple:
          "The –OH on carbon 5 closes a ring of five with the C=O on carbon 2.",
        technical:
          "The C-5 –OH adds to the ketone at C-2 and gives a cyclic hemiacetal. C-2 is the anomeric carbon.",
        reaction: "Open chain ⇌ β-D-(−)-fructofuranose",
      },
    },
  },
  disaccharides: {
    title: "Glycosidic Linkage: Sucrose, Maltose and Lactose",
    modes: {
      sucrose: {
        name: "Sucrose: α-glucose + β-fructose",
        simple:
          "Two sugars join through oxygen and one water leaves. No free end is left.",
        technical:
          "Linkage between C-1 of α-D-glucose and C-2 of β-D-fructose. Both reducing groups are used, so it is non-reducing.",
        reaction: "C₁₂H₂₂O₁₁ + H₂O → glucose + fructose",
      },
      maltose: {
        name: "Maltose: glucose + glucose",
        simple: "Two glucose units join. The second one still has a free end.",
        technical:
          "C-1 of one α-D-glucose is linked to C-4 of another. The free C-1 makes it a reducing sugar.",
        reaction: "C₁₂H₂₂O₁₁ + H₂O → 2 glucose",
      },
      lactose: {
        name: "Lactose: β-galactose + β-glucose",
        simple: "The sugar of milk. One end stays free.",
        technical:
          "C-1 of β-D-galactose is linked to C-4 of β-D-glucose. It is a reducing sugar.",
        reaction: "C₁₂H₂₂O₁₁ + H₂O → galactose + glucose",
      },
    },
  },
  polysaccharides: {
    title: "Polysaccharides: Starch, Cellulose and Glycogen",
    modes: {
      amylose: {
        name: "Amylose: unbranched part of starch",
        simple: "One long chain of glucose that coils up like a spring.",
        technical:
          "Water-soluble, 15–20 % of starch. 200–1000 α-D-glucose units with C1–C4 glycosidic linkages.",
        reaction: "α(1→4) links",
      },
      amylopectin: {
        name: "Amylopectin: branched part of starch",
        simple: "A glucose chain with side branches.",
        technical:
          "Insoluble in water, 80–85 % of starch. C1–C4 linkages in the chain and C1–C6 linkages at the branches.",
        reaction: "α(1→4) chain, α(1→6) branch",
      },
      cellulose: {
        name: "Cellulose: straight chains",
        simple:
          "Straight glucose chains lie side by side and make plant cell walls strong.",
        technical:
          "A straight chain polymer of β-D-glucose with C1–C4 glycosidic linkages, held by hydrogen bonds between chains.",
        reaction: "β(1→4) links",
      },
      glycogen: {
        name: "Glycogen: animal starch",
        simple: "Glucose stored in liver and muscles, with very many branches.",
        technical:
          "Similar to amylopectin but more highly branched. Enzymes break it down to glucose when the body needs it.",
        reaction: "α(1→4) chain, many α(1→6) branches",
      },
    },
  },
  "mirror-images": {
    title: "Optical Isomerism of Amino Acids (D and L Forms)",
    modes: {
      alanine: {
        name: "Alanine: a chiral amino acid",
        simple:
          "Like a left and a right hand, the two forms do not fit on each other.",
        technical:
          "The α-carbon carries four different groups, so it is asymmetric. Natural amino acids have the L configuration.",
        reaction: "L-Alanine and D-alanine",
      },
      glycine: {
        name: "Glycine: an achiral amino acid",
        simple:
          "Glycine has two hydrogens on its carbon, so its mirror image is the same molecule.",
        technical:
          "The α-carbon has two identical groups. Glycine is the only common amino acid that is not optically active.",
        reaction: "H₂N–CH₂–COOH",
      },
    },
  },
  zwitterion: {
    title: "Zwitter Ion and Amphoteric Nature of Amino Acids",
    modes: {
      alanine: {
        name: "Zwitter ion of alanine",
        simple:
          "The acid end gives its H⁺ to the amine end, so one molecule carries both charges.",
        technical:
          "The zwitter ion is neutral but dipolar. It takes H⁺ from acids and gives H⁺ to bases, so it is amphoteric.",
        reaction: "⁺H₃N–CH(CH₃)–COO⁻",
      },
    },
  },
  "peptide-bond": {
    title: "Formation of a Peptide Bond (–CO–NH–)",
    modes: {
      "gly-ala": {
        name: "Glycylalanine (Gly–Ala)",
        simple:
          "The acid end of glycine joins the amine end of alanine, and water leaves.",
        technical:
          "Condensation of –COOH and –NH₂ gives an amide link, –CO–NH–. The product is a dipeptide.",
        reaction: "Gly + Ala → Gly–Ala + H₂O",
      },
      "ala-gly": {
        name: "Alanylglycine (Ala–Gly)",
        simple: "Swap the order and you get a different dipeptide.",
        technical:
          "Here –COOH of alanine reacts with –NH₂ of glycine. The sequence decides which peptide it is.",
        reaction: "Ala + Gly → Ala–Gly + H₂O",
      },
    },
  },
  "protein-levels": {
    title: "Primary, Secondary, Tertiary and Quaternary Structure of Proteins",
    modes: {
      levels: {
        name: "Four levels of protein structure",
        simple:
          "A chain of amino acids coils, folds up and joins other chains.",
        technical:
          "Primary: sequence. Secondary: α-helix or β-sheet. Tertiary: overall folding. Quaternary: arrangement of the subunits.",
        reaction: "Sequence → coil → fold → assembly",
      },
      sheet: {
        name: "β-Pleated sheet",
        simple:
          "Stretched chains lie side by side, like the folds of a curtain.",
        technical:
          "Intermolecular hydrogen bonds between C=O and N–H hold neighbouring peptide chains together.",
        reaction: "C=O ··· H–N between chains",
      },
    },
  },
  denaturation: {
    title: "Denaturation of Proteins (Boiling an Egg)",
    modes: {
      egg: {
        name: "Denaturation by heat",
        simple:
          "Heat opens the folded protein. The threads tangle and the egg white turns solid.",
        technical:
          "Hydrogen bonds are disturbed, so the 2° and 3° structures are destroyed. The 1° structure stays intact.",
        reaction: "Native protein → denatured protein (heat)",
      },
    },
  },
  "enzyme-action": {
    title: "Enzyme Action: Lock-and-Key Model",
    modes: {
      fits: {
        name: "Maltase splits maltose",
        simple:
          "Maltose fits the pocket of the enzyme like a key. The enzyme cuts it and is free again.",
        technical:
          "Enzymes are very specific biocatalysts. They lower the activation energy and are not used up.",
        reaction: "C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆ (maltase)",
      },
      wrong: {
        name: "Lactose does not fit maltase",
        simple: "The wrong key does not fit, so nothing happens.",
        technical:
          "Each enzyme acts on a particular substrate or type of linkage. Lactose needs the enzyme lactase.",
        reaction: "Maltase + lactose → no reaction",
      },
    },
  },
  vitamins: {
    title: "Fat-Soluble and Water-Soluble Vitamins",
    modes: {
      store: {
        name: "Storage of vitamins in the body",
        simple:
          "Vitamins A, D, E and K stay in body fat. B and C are washed out with urine.",
        technical:
          "Fat-soluble vitamins are stored in liver and adipose tissue. Water-soluble ones must be supplied regularly, except B₁₂.",
        reaction: "Fat: A, D, E, K. Water: B group, C",
      },
    },
  },
  "nucleotide-builder": {
    title: "Nucleosides, Nucleotides and the Phosphodiester Link",
    modes: {
      dna: {
        name: "Building a DNA nucleotide",
        simple:
          "Sugar and base make a nucleoside. Add a phosphate and you have a nucleotide.",
        technical:
          "β-D-2-deoxyribose holds the base at C-1′ and phosphate at C-5′. A phosphodiester link joins 3′ and 5′.",
        reaction: "Deoxyribose + base (A, G, C, T) + phosphate",
      },
      rna: {
        name: "Building an RNA nucleotide",
        simple:
          "The same plan with ribose sugar, and with uracil in place of thymine.",
        technical: "β-D-ribose has –OH at C-2′. The bases are A, G, C and U.",
        reaction: "Ribose + base (A, G, C, U) + phosphate",
      },
    },
  },
  "dna-helix": {
    title: "DNA Double Helix and Replication",
    modes: {
      helix: {
        name: "Double helix of DNA",
        simple:
          "Two strands wind around each other. A always meets T, and G always meets C.",
        technical:
          "Two antiparallel strands are held by hydrogen bonds between base pairs: two in A–T and three in G–C.",
        reaction: "A = T, G ≡ C",
      },
      copy: {
        name: "Self-replication of DNA",
        simple:
          "The strands open like a zip. Each old strand builds a new partner.",
        technical:
          "Each strand is a template for a new one. The two daughter molecules are identical to the parent.",
        reaction: "1 DNA → 2 identical DNA",
      },
    },
  },
  "protein-synthesis": {
    title: "Protein Synthesis: mRNA, tRNA and rRNA",
    modes: {
      translate: {
        name: "From mRNA to a protein chain",
        simple:
          "mRNA brings the message, tRNA brings the amino acids, and the ribosome joins them.",
        technical:
          "The message of DNA is copied on mRNA. RNA molecules in the ribosome then build the protein.",
        reaction: "DNA → mRNA → protein",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
