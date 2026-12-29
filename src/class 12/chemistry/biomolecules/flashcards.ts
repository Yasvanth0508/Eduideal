import type { FlashCardGroup } from "@/components/flash-cards";
export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "carbohydrate-classification",
    title: "Carbohydrates: Definition and Classification",
    description: "Counting sugar units · Reducing sugars",
    tone: "sky",
    cards: [
      {
        id: "bio-1-1",
        title: "Counting sugar units",
        intro: "**Monosaccharides** cannot hydrolyse into simpler sugars.",
        points: [
          "An oligosaccharide yields 2–10 units.",
          "Polysaccharides contain many linked units.",
        ],
        remember: ["Raffinose gives glucose, fructose and galactose."],
      },
      {
        id: "bio-1-2",
        title: "Reducing sugars",
        intro: "Look for a **free anomeric centre**.",
        points: [
          "Maltose and lactose reduce Fehling’s solution.",
          "Sucrose cannot open at either anomeric centre.",
        ],
        remember: [
          "Fructose rearranges in alkaline solution and gives a positive test.",
        ],
      },
    ],
  },
  {
    slug: "glucose-and-fructose",
    title: "Glucose and Fructose",
    description: "Evidence for glucose · D or L? · Anomers",
    tone: "emerald",
    cards: [
      {
        id: "bio-2-1",
        title: "Evidence for glucose",
        intro: "Open-chain glucose is an **aldohexose**.",
        points: [
          "Formation of n-hexane supports an unbranched six-carbon skeleton.",
          "Bromine water gives gluconic acid, pointing to an aldehyde.",
        ],
        remember: ["Pentaacetate formation accounts for five hydroxyl groups."],
      },
      {
        id: "bio-2-2",
        title: "D or L?",
        intro:
          "Read the **lowest chiral centre** in the standard Fischer projection.",
        points: [
          "OH on the right indicates D.",
          "D-glucose rotates light right; D-fructose rotates it left.",
        ],
        remember: ["Configuration does not predict the sign of rotation."],
      },
      {
        id: "bio-2-3",
        title: "Anomers",
        intro: "Ring closure creates an **anomeric carbon**.",
        points: [
          "Glucose uses C-1; fructose uses C-2.",
          "In standard D-glucopyranose drawings, the α OH points down and the β OH up.",
        ],
        remember: ["Anomers differ only at this centre."],
      },
    ],
  },
  {
    slug: "disaccharides",
    title: "Disaccharides",
    description: "Sucrose · Milk or malt?",
    tone: "violet",
    cards: [
      {
        id: "bio-3-1",
        title: "Sucrose",
        intro: "Glucose C-1 joins fructose C-2.",
        points: [
          "Both anomeric centres participate.",
          "Hydrolysis releases both reducing sugars.",
        ],
        remember: ["Fructose dominates the rotation of invert sugar."],
      },
      {
        id: "bio-3-2",
        title: "Milk or malt?",
        intro: "Both sugars have a **1→4** link.",
        points: [
          "Maltose joins glucose to glucose via an α linkage.",
          "Lactose joins galactose to glucose via a β linkage.",
        ],
        remember: ["The second glucose has a free anomeric carbon."],
      },
    ],
  },
  {
    slug: "polysaccharides",
    title: "Polysaccharides and Importance of Carbohydrates",
    description: "Starch branches · Storage or support?",
    tone: "amber",
    cards: [
      {
        id: "bio-4-1",
        title: "Starch branches",
        intro: "**Amylose** is the unbranched fraction.",
        points: [
          "The backbone has α(1→4) bonds.",
          "Amylopectin also has α(1→6) branch points.",
        ],
        remember: ["Amylopectin makes up about 80–85% of starch."],
      },
      {
        id: "bio-4-2",
        title: "Storage or support?",
        intro: "**Cellulose** supports plant cell walls.",
        points: [
          "β(1→4) linkages give extended chains.",
          "Glycogen stores glucose in liver and muscle.",
        ],
        remember: ["Glycogen branches more frequently than amylopectin."],
      },
    ],
  },
  {
    slug: "amino-acids",
    title: "Amino Acids",
    description: "Zwitter ions · Glycine exception",
    tone: "rose",
    cards: [
      {
        id: "bio-5-1",
        title: "Zwitter ions",
        intro: "An amino acid can carry **both signs of charge**.",
        points: [
          "The amino group accepts a proton.",
          "The carboxyl group loses one.",
        ],
        remember: ["Zero net charge does not mean no charged groups."],
      },
      {
        id: "bio-5-2",
        title: "Glycine exception",
        intro: "Glycine has hydrogen as its side chain.",
        points: [
          "Two identical H atoms attach to the α-carbon.",
          "This makes glycine achiral.",
        ],
        remember: ["Essential amino acids must be supplied by the diet."],
      },
    ],
  },
  {
    slug: "peptides-and-proteins",
    title: "Peptides and Classification of Proteins",
    description: "Peptide linkage · Protein shapes",
    tone: "orange",
    cards: [
      {
        id: "bio-6-1",
        title: "Peptide linkage",
        intro: "The **–CO–NH–** bond joins residues.",
        points: [
          "A dipeptide has one linkage.",
          "A linear tetrapeptide has three.",
        ],
        remember: ["Gly–Ala and Ala–Gly have different sequences."],
      },
      {
        id: "bio-6-2",
        title: "Protein shapes",
        intro: "**Fibrous** proteins form extended structures.",
        points: [
          "Keratin is generally insoluble in water.",
          "Globular proteins such as albumin fold compactly.",
        ],
        remember: ["Shape affects solubility and function."],
      },
    ],
  },
  {
    slug: "protein-structure-and-enzymes",
    title: "Structure of Proteins, Denaturation and Enzymes",
    description: "Four levels · Denaturation · Enzyme specificity",
    tone: "violet",
    cards: [
      {
        id: "bio-7-1",
        title: "Four levels",
        intro: "**Primary** means residue sequence.",
        points: [
          "Secondary describes helices and sheets.",
          "Tertiary describes the fold of one chain.",
        ],
        remember: ["Quaternary describes how multiple chains associate."],
      },
      {
        id: "bio-7-2",
        title: "Denaturation",
        intro: "Heat or altered pH can disrupt a protein’s fold.",
        points: [
          "The peptide sequence usually survives.",
          "Loss of shape can destroy biological activity.",
        ],
        remember: [
          "Boiled egg white illustrates denaturation followed by coagulation.",
        ],
      },
      {
        id: "bio-7-3",
        title: "Enzyme specificity",
        intro: "Enzymes lower **activation energy**.",
        points: [
          "Maltase releases two glucose molecules from maltose.",
          "Lactase releases glucose and galactose from lactose.",
        ],
        remember: ["An enzyme changes rate, not the equilibrium position."],
      },
    ],
  },
  {
    slug: "vitamins",
    title: "Vitamins",
    description: "Solubility · Deficiency clues · B vitamins",
    tone: "orange",
    cards: [
      {
        id: "bio-8-1",
        title: "Solubility",
        intro: "**A, D, E and K** dissolve in fats.",
        points: [
          "B vitamins and C are water-soluble.",
          "Vitamin B₁₂ can be stored in the liver.",
        ],
        remember: ["Vitamin C needs regular replenishment."],
      },
      {
        id: "bio-8-2",
        title: "Deficiency clues",
        intro: "Poor night vision suggests **vitamin A** deficiency.",
        points: [
          "Vitamin C deficiency causes scurvy.",
          "Vitamin D deficiency can cause rickets in children.",
        ],
        remember: ["Vitamin K is needed for normal clotting."],
      },
      {
        id: "bio-8-3",
        title: "B vitamins",
        intro: "**Thiamine** is vitamin B₁.",
        points: [
          "Deficiency of B₁ causes beri-beri.",
          "B₂ deficiency can cause cracks at the corners of the mouth.",
        ],
        remember: ["B₁₂ deficiency can cause megaloblastic anaemia."],
      },
    ],
  },
  {
    slug: "nucleic-acids",
    title: "Nucleic Acids",
    description: "Nucleotide parts · Complementary bases · RNA roles",
    tone: "teal",
    cards: [
      {
        id: "bio-9-1",
        title: "Nucleotide parts",
        intro: "A **nucleoside** contains a sugar and a base.",
        points: [
          "Adding phosphate gives a nucleotide.",
          "The base attaches at the 1′ carbon.",
        ],
        remember: ["A 3′–5′ phosphodiester bond links neighbouring sugars."],
      },
      {
        id: "bio-9-2",
        title: "Complementary bases",
        intro: "In duplex DNA, A pairs with T and G with C.",
        points: ["A–T has two hydrogen bonds.", "G–C has three."],
        remember: ["RNA uses uracil instead of thymine."],
      },
      {
        id: "bio-9-3",
        title: "RNA roles",
        intro: "**mRNA** carries the message.",
        points: [
          "tRNA delivers amino acids.",
          "rRNA forms part of the ribosome.",
        ],
        remember: ["Single-stranded RNA need not have equal A and U counts."],
      },
    ],
  },
  {
    slug: "hormones-and-intext-solutions",
    title: "Hormones and Intext Question Solutions",
    description: "Hormone classes · Solubility question · Oxime question",
    tone: "pink",
    cards: [
      {
        id: "bio-10-1",
        title: "Hormone classes",
        intro: "Hormones are **intercellular messengers**.",
        points: [
          "Insulin is a peptide hormone.",
          "Epinephrine is an amino acid derivative.",
        ],
        remember: ["Steroids form another hormone class."],
      },
      {
        id: "bio-10-2",
        title: "Solubility question",
        intro: "Why does glucose dissolve in water?",
        points: [
          "Its OH groups form hydrogen bonds with water.",
          "Cyclohexane lacks polar groups.",
        ],
        remember: ["Sucrose also hydrogen-bonds extensively with water."],
      },
      {
        id: "bio-10-3",
        title: "Oxime question",
        intro:
          "Glucose reacts with hydroxylamine, but its pentaacetate does not.",
        points: [
          "Glucose can equilibrate with an open-chain aldehyde.",
          "The cyclic pentaacetate lacks a free aldehyde.",
        ],
        remember: ["A carbonyl must be available to form an oxime."],
      },
    ],
  },
];
