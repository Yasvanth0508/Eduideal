import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Sugars",
    icon: "sugar",
    doodle: "sweet!",
    formulas: [
      {
        name: "Glucose, fructose",
        tex: String.raw`\mathrm{C_6H_{12}O_6}`,
      },
      {
        name: "Sucrose, maltose, lactose",
        tex: String.raw`\mathrm{C_{12}H_{22}O_{11}}`,
      },
      {
        name: "Starch, cellulose",
        tex: String.raw`\mathrm{(C_6H_{10}O_5)_n}`,
      },
      {
        name: "Raffinose",
        tex: String.raw`\mathrm{C_{18}H_{32}O_{16}}`,
      },
      {
        name: "Ribose (RNA)",
        tex: String.raw`\mathrm{C_5H_{10}O_5}`,
      },
      {
        name: "Deoxyribose (DNA)",
        tex: String.raw`\mathrm{C_5H_{10}O_4}`,
      },
    ],
  },
  {
    title: "Glucose & Fructose",
    icon: "nametag",
    doodle: "D-sugars",
    formulas: [
      {
        name: "Glucose: aldohexose",
        tex: String.raw`\mathrm{CHO(CHOH)_4CH_2OH}`,
        wide: true,
      },
      {
        name: "Fructose: ketohexose",
        tex: String.raw`\mathrm{CH_2OH{-}CO{-}(CHOH)_3{-}CH_2OH}`,
        wide: true,
      },
      {
        name: "Anomers (differ at C-1)",
        tex: String.raw`\alpha\text{-form}\rightleftharpoons\text{open chain}\rightleftharpoons\beta\text{-form}`,
        wide: true,
      },
      {
        name: "D-series",
        tex: String.raw`\text{lowest chiral C: OH right}`,
      },
      {
        name: "Molar mass of glucose",
        tex: String.raw`180\ \mathrm{g\,mol^{-1}}`,
      },
    ],
  },
  {
    title: "Making Glucose",
    icon: "flask",
    doodle: "+ water",
    formulas: [
      {
        name: "From sucrose",
        tex: String.raw`\mathrm{C_{12}H_{22}O_{11}+H_2O}\xrightarrow{\ \mathrm{H^+}\ }\mathrm{C_6H_{12}O_6+C_6H_{12}O_6}`,
        wide: true,
      },
      {
        name: "From starch or cellulose",
        tex: String.raw`\begin{aligned}&\mathrm{(C_6H_{10}O_5)}_n+n\,\mathrm{H_2O}\\&\xrightarrow{\ \mathrm{H^+,\ 393\ K,\ 2\text{–}3\ atm}\ }n\,\mathrm{C_6H_{12}O_6}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Mass of Glucose",
    icon: "scale",
    doodle: "in grams",
    formulas: [
      {
        name: "Glucose from sucrose",
        tex: String.raw`m_{\text{glucose}}=\dfrac{180}{342}\,m_{\text{sucrose}}`,
      },
      {
        name: "Sucrose needed",
        tex: String.raw`m_{\text{sucrose}}=\dfrac{342}{180}\,m_{\text{glucose}}`,
      },
      {
        name: "Glucose from starch",
        tex: String.raw`m_{\text{glucose}}=\dfrac{180}{162}\,m_{\text{starch}}`,
      },
      {
        name: "Starch needed",
        tex: String.raw`m_{\text{starch}}=\dfrac{162}{180}\,m_{\text{glucose}}`,
      },
    ],
  },
  {
    title: "Reactions of Glucose",
    icon: "swapping",
    doodle: "proof",
    formulas: [
      {
        name: "HI: six C in a straight chain",
        tex: String.raw`\mathrm{C_6H_{12}O_6}\xrightarrow{\ \mathrm{HI,\ \Delta}\ }\mathrm{CH_3(CH_2)_4CH_3}`,
        wide: true,
      },
      {
        name: "Hydroxylamine: has C=O",
        tex: String.raw`\begin{aligned}&\mathrm{CHO(CHOH)_4CH_2OH+NH_2OH}\\&\to\mathrm{HON{=}CH(CHOH)_4CH_2OH+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "HCN: has C=O",
        tex: String.raw`\begin{aligned}&\mathrm{CHO(CHOH)_4CH_2OH+HCN}\\&\to\mathrm{NC{-}CH(OH)(CHOH)_4CH_2OH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Bromine water: has CHO",
        tex: String.raw`\mathrm{C_6H_{12}O_6}\xrightarrow{\ \mathrm{Br_2,\ H_2O}\ }\mathrm{HOOC(CHOH)_4CH_2OH}`,
        wide: true,
      },
      {
        name: "Nitric acid: has a 1° OH",
        tex: String.raw`\mathrm{C_6H_{12}O_6}\xrightarrow{\ \mathrm{HNO_3}\ }\mathrm{HOOC(CHOH)_4COOH}`,
        wide: true,
      },
    ],
  },
  {
    title: "Glucose Acetylation",
    icon: "flask",
    doodle: "five OH",
    formulas: [
      {
        name: "Pentaacetate",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6+5(CH_3CO)_2O}\\&\to\mathrm{C_6H_7O(OCOCH_3)_5+5CH_3COOH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Anhydride (moles)",
        tex: String.raw`n_{\text{anhydride}}=5\,n_{\text{glucose}}`,
      },
      {
        name: "Glucose (moles)",
        tex: String.raw`n_{\text{glucose}}=\dfrac{n_{\text{anhydride}}}{5}`,
      },
      {
        name: "Pentaacetate + hydroxylamine",
        tex: String.raw`\text{no reaction: no free CHO}`,
        wide: true,
      },
      {
        name: "Ring glucose",
        tex: String.raw`\text{no Schiff test, no bisulphite product}`,
        wide: true,
      },
    ],
  },
  {
    title: "Disaccharides",
    icon: "chain",
    doodle: "–O–",
    formulas: [
      {
        name: "Sucrose link",
        tex: String.raw`\alpha\text{-glucose C1–O–C2 }\beta\text{-fructose}`,
        wide: true,
      },
      {
        name: "Maltose link",
        tex: String.raw`\alpha\text{-glucose C1–O–C4 glucose}`,
        wide: true,
      },
      {
        name: "Lactose link",
        tex: String.raw`\beta\text{-galactose C1–O–C4 glucose}`,
        wide: true,
      },
      {
        name: "Reducing",
        tex: String.raw`\text{maltose, lactose}`,
      },
      {
        name: "Non-reducing",
        tex: String.raw`\text{sucrose}`,
      },
    ],
  },
  {
    title: "Invert Sugar",
    icon: "turn",
    doodle: "+ to –",
    formulas: [
      {
        name: "Rotation of the mixture",
        tex: String.raw`R=52.5\,\dfrac{p}{100}-92.4\left(1-\dfrac{p}{100}\right)`,
        wide: true,
      },
      {
        name: "Glucose (%)",
        tex: String.raw`p=\dfrac{100\,(R+92.4)}{144.9}`,
        wide: true,
      },
      {
        name: "D-Glucose",
        tex: String.raw`+52.5^\circ`,
      },
      {
        name: "D-Fructose",
        tex: String.raw`-92.4^\circ`,
      },
      {
        name: "Equal masses",
        tex: String.raw`\dfrac{52.5-92.4}{2}=-19.95^\circ`,
        wide: true,
      },
    ],
  },
  {
    title: "Starch & Other Chains",
    icon: "wheat",
    doodle: "storage",
    formulas: [
      {
        name: "Amylopectin (%)",
        tex: String.raw`B=100-A`,
      },
      {
        name: "Amylose (%)",
        tex: String.raw`A=100-B`,
      },
      {
        name: "Amylose",
        tex: String.raw`\alpha,\ \text{C1–C4}`,
      },
      {
        name: "Amylopectin",
        tex: String.raw`\alpha,\ \text{C1–C4 and C1–C6}`,
      },
      {
        name: "Cellulose",
        tex: String.raw`\beta,\ \text{C1–C4}`,
      },
      {
        name: "Glycogen",
        tex: String.raw`\text{like amylopectin}`,
      },
    ],
  },
  {
    title: "Amino Acids",
    icon: "plusminus",
    doodle: "+ and –",
    formulas: [
      {
        name: "General form",
        tex: String.raw`\mathrm{H_2N{-}CHR{-}COOH}`,
      },
      {
        name: "Zwitter ion",
        tex: String.raw`\mathrm{H_3N^+{-}CHR{-}COO^-}`,
      },
      {
        name: "Glycine",
        tex: String.raw`\mathrm{H_2NCH_2COOH}`,
      },
      {
        name: "Alanine",
        tex: String.raw`\mathrm{H_2NCH(CH_3)COOH}`,
      },
      {
        name: "In acid",
        tex: String.raw`\mathrm{H_3N^+CHRCOO^-+H^+\to H_3N^+CHRCOOH}`,
        wide: true,
      },
      {
        name: "In base",
        tex: String.raw`\mathrm{H_3N^+CHRCOO^-+OH^-\to H_2NCHRCOO^-+H_2O}`,
        wide: true,
      },
      {
        name: "Neutral",
        tex: String.raw`\mathrm{NH_2}=\mathrm{COOH}`,
      },
      {
        name: "Basic",
        tex: String.raw`\mathrm{NH_2}>\mathrm{COOH}`,
      },
      {
        name: "Acidic",
        tex: String.raw`\mathrm{NH_2}<\mathrm{COOH}`,
      },
    ],
  },
  {
    title: "Peptides",
    icon: "beads",
    doodle: "– H₂O",
    formulas: [
      {
        name: "Glycine + alanine",
        tex: String.raw`\begin{aligned}&\mathrm{H_2NCH_2COOH+H_2NCH(CH_3)COOH}\\&\to\mathrm{H_2NCH_2CONHCH(CH_3)COOH+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Peptide bond",
        tex: String.raw`\mathrm{{-}CO{-}NH{-}}`,
      },
      {
        name: "Water lost",
        tex: String.raw`n_{\text{water}}=b`,
      },
      {
        name: "Peptide bonds",
        tex: String.raw`b=n-1`,
      },
      {
        name: "Residues",
        tex: String.raw`n=b+1`,
      },
      {
        name: "Protein (rough rule)",
        tex: String.raw`n>100,\quad M>10{,}000\ \mathrm{u}`,
        wide: true,
      },
    ],
  },
  {
    title: "Protein Structure",
    icon: "egg",
    doodle: "folding",
    formulas: [
      {
        name: "Primary",
        tex: String.raw`\text{order of amino acids}`,
        wide: true,
      },
      {
        name: "Secondary",
        tex: String.raw`\alpha\text{-helix or }\beta\text{-sheet (H-bonds)}`,
        wide: true,
      },
      {
        name: "Tertiary",
        tex: String.raw`\text{full folding of one chain}`,
        wide: true,
      },
      {
        name: "Quaternary",
        tex: String.raw`\text{two or more chains together}`,
        wide: true,
      },
      {
        name: "Denaturation",
        tex: String.raw`2^\circ,\ 3^\circ\ \text{lost};\quad 1^\circ\ \text{stays}`,
        wide: true,
      },
    ],
  },
  {
    title: "Enzymes",
    icon: "lockkey",
    doodle: "-ase",
    formulas: [
      {
        name: "Invertase",
        tex: String.raw`\mathrm{C_{12}H_{22}O_{11}+H_2O}\xrightarrow{\ \mathrm{\text{invertase}}\ }\mathrm{\text{glucose + fructose}}`,
        wide: true,
      },
      {
        name: "Maltase",
        tex: String.raw`\mathrm{C_{12}H_{22}O_{11}+H_2O}\xrightarrow{\ \mathrm{\text{maltase}}\ }\mathrm{2\,C_6H_{12}O_6}`,
        wide: true,
      },
      {
        name: "Lactase",
        tex: String.raw`\mathrm{C_{12}H_{22}O_{11}+H_2O}\xrightarrow{\ \mathrm{\text{lactase}}\ }\mathrm{\text{glucose + galactose}}`,
        wide: true,
      },
      {
        name: "Trypsin",
        tex: String.raw`\text{protein}\to\text{shorter peptides}`,
        wide: true,
      },
    ],
  },
  {
    title: "Vitamins: Deficiency",
    icon: "orange",
    doodle: "eat well",
    formulas: [
      {
        name: "Vitamin A",
        tex: String.raw`\text{night blindness}`,
      },
      {
        name: "Vitamin B1",
        tex: String.raw`\text{beri-beri}`,
      },
      {
        name: "Vitamin B2",
        tex: String.raw`\text{cheilosis}`,
      },
      {
        name: "Vitamin B6",
        tex: String.raw`\text{convulsions}`,
      },
      {
        name: "Vitamin B12",
        tex: String.raw`\text{anaemia}`,
      },
      {
        name: "Vitamin C",
        tex: String.raw`\text{scurvy}`,
      },
      {
        name: "Vitamin D",
        tex: String.raw`\text{rickets}`,
      },
      {
        name: "Vitamin E",
        tex: String.raw`\text{fragile red blood cells}`,
      },
      {
        name: "Vitamin K",
        tex: String.raw`\text{slow blood clotting}`,
      },
      {
        name: "Fat-soluble",
        tex: String.raw`\text{A, D, E, K}`,
      },
    ],
  },
  {
    title: "Nucleic Acids",
    icon: "nametag",
    doodle: "A T G C",
    formulas: [
      {
        name: "Nucleoside",
        tex: String.raw`\text{sugar + base}`,
      },
      {
        name: "Nucleotide",
        tex: String.raw`\text{sugar + base + phosphate}`,
        wide: true,
      },
      {
        name: "DNA bases",
        tex: String.raw`\text{A, G, C, T}`,
      },
      {
        name: "RNA bases",
        tex: String.raw`\text{A, G, C, U}`,
      },
      {
        name: "Purines",
        tex: String.raw`\text{A, G}`,
      },
      {
        name: "Pyrimidines",
        tex: String.raw`\text{C, T, U}`,
      },
      {
        name: "Linkage",
        tex: String.raw`\text{phosphodiester},\ 5'\to 3'`,
        wide: true,
      },
    ],
  },
  {
    title: "DNA Pairs",
    icon: "helix",
    doodle: "helix",
    formulas: [
      {
        name: "Hydrogen bonds",
        tex: String.raw`H=2a+3g`,
      },
      {
        name: "A–T pairs",
        tex: String.raw`a=\dfrac{H-3g}{2}`,
      },
      {
        name: "G–C pairs",
        tex: String.raw`g=\dfrac{H-2a}{3}`,
      },
      {
        name: "A with T",
        tex: String.raw`2\ \text{H-bonds}`,
      },
      {
        name: "G with C",
        tex: String.raw`3\ \text{H-bonds}`,
      },
      {
        name: "Equal amounts",
        tex: String.raw`[\mathrm{A}]=[\mathrm{T}],\quad [\mathrm{G}]=[\mathrm{C}]`,
        wide: true,
      },
    ],
  },
];
