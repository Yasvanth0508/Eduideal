import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export type { Model3DItem };

export const biomolecules3DModels: Model3DItem[] = [
  {
    slug: "glucose-chain",
    poster: "/3d-posters/biomolecules/glucose-chain.webp",
    title: "Reading the Open Chain",
    category: "Carbohydrates",
    formula: "CHO–(CHOH)₄–CH₂OH",
    description:
      "Test glucose with five reagents and see what each one proves about its structure.",
    component: dynamic(() => import("./glucose-chain")),
  },
  {
    slug: "ring-closure",
    poster: "/3d-posters/biomolecules/ring-closure.webp",
    title: "How Glucose Closes into a Ring",
    category: "Carbohydrates",
    formula: "Open chain ⇌ α and β rings",
    description:
      "Pull the chain shut and watch the anomeric carbon form in α-glucose, β-glucose and fructose.",
    component: dynamic(() => import("./ring-closure")),
  },
  {
    slug: "disaccharides",
    poster: "/3d-posters/biomolecules/disaccharides.webp",
    title: "Building a Disaccharide",
    category: "Carbohydrates",
    formula: "2C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O",
    description:
      "Join two sugars into sucrose, maltose or lactose and find out which ones are reducing.",
    component: dynamic(() => import("./disaccharides")),
  },
  {
    slug: "polysaccharides",
    poster: "/3d-posters/biomolecules/polysaccharides.webp",
    title: "Four Polymers of Glucose",
    category: "Carbohydrates",
    formula: "(C₆H₁₀O₅)ₙ",
    description:
      "Amylose coils, amylopectin branches, cellulose stays straight and glycogen branches most.",
    component: dynamic(() => import("./polysaccharides")),
  },
  {
    slug: "mirror-images",
    poster: "/3d-posters/biomolecules/mirror-images.webp",
    title: "Mirror-Image Amino Acids",
    category: "Amino Acids and Peptides",
    formula: "L-alanine and D-alanine",
    description:
      "Slide one molecule onto its mirror image. Alanine never matches. Glycine always does.",
    component: dynamic(() => import("./mirror-images")),
  },
  {
    slug: "zwitterion",
    poster: "/3d-posters/biomolecules/zwitterion.webp",
    title: "The Zwitter Ion and pH",
    category: "Amino Acids and Peptides",
    formula: "⁺H₃N–CHR–COO⁻",
    description:
      "Change the pH, watch protons come and go, and see which plate the amino acid drifts to.",
    component: dynamic(() => import("./zwitterion")),
  },
  {
    slug: "peptide-bond",
    poster: "/3d-posters/biomolecules/peptide-bond.webp",
    title: "Making a Peptide Bond",
    category: "Amino Acids and Peptides",
    formula: "–CO–NH–",
    description:
      "Join glycine and alanine, release one water molecule and find the flat peptide linkage.",
    component: dynamic(() => import("./peptide-bond")),
  },
  {
    slug: "protein-levels",
    poster: "/3d-posters/biomolecules/protein-levels.webp",
    title: "Four Levels of Protein Structure",
    category: "Proteins",
    formula: "Sequence → coil → fold → assembly",
    description:
      "Fold one chain from a string of amino acids into an α-helix, a compact fold and finally haemoglobin.",
    component: dynamic(() => import("./protein-levels")),
  },
  {
    slug: "denaturation",
    poster: "/3d-posters/biomolecules/denaturation.webp",
    title: "Boiling an Egg: Denaturation",
    category: "Proteins",
    formula: "Fold lost, sequence kept",
    description:
      "Raise the temperature and watch egg-white proteins unfold, tangle and set.",
    component: dynamic(() => import("./denaturation")),
  },
  {
    slug: "enzyme-action",
    poster: "/3d-posters/biomolecules/enzyme-action.webp",
    title: "How an Enzyme Works",
    category: "Proteins",
    formula: "E + S → ES → E + P",
    description:
      "See maltose click into its active site and split, then try lactose, which does not fit.",
    component: dynamic(() => import("./enzyme-action")),
  },
  {
    slug: "vitamins",
    poster: "/3d-posters/biomolecules/vitamins.webp",
    title: "Fat-Soluble or Water-Soluble?",
    category: "Vitamins",
    formula: "A, D, E, K · B group, C",
    description:
      "Sort nine vitamins into fat and water, then stop the supply and see which ones run out.",
    component: dynamic(() => import("./vitamins")),
  },
  {
    slug: "nucleotide-builder",
    poster: "/3d-posters/biomolecules/nucleotide-builder.webp",
    title: "Building a Nucleotide",
    category: "Nucleic Acids",
    formula: "Sugar + base + phosphate",
    description:
      "Assemble a nucleotide piece by piece, compare DNA with RNA and make the 3′–5′ link.",
    component: dynamic(() => import("./nucleotide-builder")),
  },
  {
    slug: "dna-helix",
    poster: "/3d-posters/biomolecules/dna-helix.webp",
    title: "The DNA Double Helix",
    category: "Nucleic Acids",
    formula: "A = T · G ≡ C",
    description:
      "Explore the base pairs of a double helix, then unzip it and build two identical copies.",
    component: dynamic(() => import("./dna-helix")),
  },
  {
    slug: "protein-synthesis",
    poster: "/3d-posters/biomolecules/protein-synthesis.webp",
    title: "From Message to Protein",
    category: "Nucleic Acids",
    formula: "mRNA → tRNA → protein",
    description:
      "Watch a ribosome read a message codon by codon and string amino acids into a chain.",
    component: dynamic(() => import("./protein-synthesis")),
  },
];
