import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "The Amine Family",
    icon: "amine",
    doodle: "N : lone",
    formulas: [
      {
        name: "Primary (1°)",
        tex: String.raw`\mathrm{R{-}NH_2}`,
      },
      {
        name: "Secondary (2°)",
        tex: String.raw`\mathrm{R_2NH}`,
      },
      {
        name: "Tertiary (3°)",
        tex: String.raw`\mathrm{R_3N}`,
      },
      {
        name: "Quaternary salt",
        tex: String.raw`\mathrm{R_4N^+X^-}`,
      },
      {
        name: "Nitrogen",
        tex: String.raw`sp^3,\ \text{pyramidal}`,
      },
      {
        name: "Bond angle",
        tex: String.raw`<109.5^\circ`,
      },
      {
        name: "Diazonium salt",
        tex: String.raw`\mathrm{RN_2^+X^-}`,
      },
      {
        name: "Salt of an amine",
        tex: String.raw`\mathrm{RNH_3^+X^-}`,
      },
    ],
  },
  {
    title: "Names",
    icon: "nametag",
    doodle: "-amine",
    formulas: [
      {
        name: "Methanamine",
        tex: String.raw`\mathrm{CH_3NH_2}`,
      },
      {
        name: "Ethanamine",
        tex: String.raw`\mathrm{C_2H_5NH_2}`,
      },
      {
        name: "Propan-2-amine",
        tex: String.raw`\mathrm{CH_3CH(NH_2)CH_3}`,
      },
      {
        name: "N-Methylmethanamine",
        tex: String.raw`\mathrm{(CH_3)_2NH}`,
      },
      {
        name: "N-Methylethanamine",
        tex: String.raw`\mathrm{CH_3NHC_2H_5}`,
      },
      {
        name: "N,N-Dimethylmethanamine",
        tex: String.raw`\mathrm{(CH_3)_3N}`,
      },
      {
        name: "Benzenamine (aniline)",
        tex: String.raw`\mathrm{C_6H_5NH_2}`,
      },
      {
        name: "Phenylmethanamine",
        tex: String.raw`\mathrm{C_6H_5CH_2NH_2}`,
      },
    ],
  },
  {
    title: "Base Strength",
    icon: "scale",
    doodle: "strong?",
    formulas: [
      {
        name: "In water",
        tex: String.raw`\mathrm{RNH_2+H_2O\rightleftharpoons RNH_3^++OH^-}`,
        wide: true,
      },
      {
        name: "Base constant",
        tex: String.raw`K_b=\dfrac{[\mathrm{BH^+}][\mathrm{OH^-}]}{[\mathrm{B}]}`,
      },
      {
        name: "Protonated amine",
        tex: String.raw`[\mathrm{BH^+}]=\dfrac{K_b[\mathrm{B}]}{[\mathrm{OH^-}]}`,
      },
      {
        name: "Hydroxide",
        tex: String.raw`[\mathrm{OH^-}]=\dfrac{K_b[\mathrm{B}]}{[\mathrm{BH^+}]}`,
      },
      {
        name: "Free amine",
        tex: String.raw`[\mathrm{B}]=\dfrac{[\mathrm{BH^+}][\mathrm{OH^-}]}{K_b}`,
      },
      {
        name: "p of base constant",
        tex: String.raw`pK_b=-\log_{10}K_b`,
      },
      {
        name: "Base constant from p",
        tex: String.raw`K_b=10^{-pK_b}`,
      },
      {
        name: "Conjugate acid (25 °C)",
        tex: String.raw`pK_a=14-pK_b`,
      },
      {
        name: "Amine",
        tex: String.raw`pK_b=14-pK_a`,
      },
      {
        name: "Protonated (%)",
        tex: String.raw`P=\dfrac{100}{1+10^{\,pH-pK_a}}`,
      },
    ],
  },
  {
    title: "Orders to Remember",
    icon: "steps",
    doodle: "rank it",
    formulas: [
      {
        name: "Basicity",
        tex: String.raw`\text{aliphatic}>\mathrm{NH_3}>\text{aromatic}`,
        wide: true,
      },
      {
        name: "Gas phase",
        tex: String.raw`\mathrm{NH_3}<1^\circ<2^\circ<3^\circ`,
        wide: true,
      },
      {
        name: "Methylamines in water",
        tex: String.raw`\mathrm{(CH_3)_2NH>CH_3NH_2>(CH_3)_3N>NH_3}`,
        wide: true,
      },
      {
        name: "Ethylamines in water",
        tex: String.raw`\mathrm{(C_2H_5)_2NH>(C_2H_5)_3N>C_2H_5NH_2>NH_3}`,
        wide: true,
      },
      {
        name: "Boiling point (isomers)",
        tex: String.raw`1^\circ>2^\circ>3^\circ`,
      },
      {
        name: "Halides with ammonia",
        tex: String.raw`\mathrm{RI>RBr>RCl}`,
      },
    ],
  },
  {
    title: "Amines by Reduction",
    icon: "flask",
    doodle: "add H",
    formulas: [
      {
        name: "Nitrobenzene + hydrogen",
        tex: String.raw`\mathrm{C_6H_5NO_2+3H_2}\xrightarrow{\ \mathrm{Pd}\ }\mathrm{C_6H_5NH_2+2H_2O}`,
        wide: true,
      },
      {
        name: "Iron and acid",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5NO_2+3Fe+6HCl}\\&\to\mathrm{C_6H_5NH_2+3FeCl_2+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Acid comes back",
        tex: String.raw`\mathrm{FeCl_2+2H_2O\rightleftharpoons Fe(OH)_2+2HCl}`,
        wide: true,
      },
      {
        name: "Nitrile",
        tex: String.raw`\mathrm{CH_3CN+2H_2}\xrightarrow{\ \mathrm{Ni}\ }\mathrm{CH_3CH_2NH_2}`,
        wide: true,
      },
      {
        name: "Amide",
        tex: String.raw`\mathrm{CH_3CONH_2+4[H]}\xrightarrow{\ \mathrm{LiAlH_4}\ }\mathrm{CH_3CH_2NH_2+H_2O}`,
        wide: true,
      },
      {
        name: "Isocyanide: 2° amine",
        tex: String.raw`\mathrm{C_2H_5NC+2H_2}\xrightarrow{\ \mathrm{Pt}\ }\mathrm{C_2H_5NHCH_3}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ammonolysis & Salts",
    icon: "chain",
    doodle: "R for H",
    formulas: [
      {
        name: "1° amine",
        tex: String.raw`\mathrm{RX+NH_3\to RNH_2+HX}`,
        wide: true,
      },
      {
        name: "2° amine",
        tex: String.raw`\mathrm{RNH_2+RX\to R_2NH+HX}`,
        wide: true,
      },
      {
        name: "3° amine",
        tex: String.raw`\mathrm{R_2NH+RX\to R_3N+HX}`,
        wide: true,
      },
      {
        name: "Quaternary salt",
        tex: String.raw`\mathrm{R_3N+RX\to R_4N^+X^-}`,
        wide: true,
      },
      {
        name: "Mostly 1° amine",
        tex: String.raw`\mathrm{NH_3}\ \text{in excess}`,
      },
      {
        name: "Salt forms",
        tex: String.raw`\mathrm{RNH_2+HX\to RNH_3^+X^-}`,
        wide: true,
      },
      {
        name: "Aniline",
        tex: String.raw`\mathrm{C_6H_5NH_2+HCl\to C_6H_5NH_3^+Cl^-}`,
        wide: true,
      },
      {
        name: "Amine comes back",
        tex: String.raw`\mathrm{RNH_3^+X^-+NaOH\to RNH_2+NaX+H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Hofmann & Gabriel",
    icon: "scissors",
    doodle: "– 1 C",
    formulas: [
      {
        name: "Hofmann bromamide",
        tex: String.raw`\begin{aligned}&\mathrm{RCONH_2+Br_2+4NaOH}\\&\to\mathrm{RNH_2+Na_2CO_3+2NaBr+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Gabriel: 1. make the salt",
        tex: String.raw`\mathrm{C_6H_4(CO)_2NH+KOH\to C_6H_4(CO)_2NK+H_2O}`,
        wide: true,
      },
      {
        name: "2. Add the alkyl group",
        tex: String.raw`\mathrm{C_6H_4(CO)_2NK+RX\to C_6H_4(CO)_2NR+KX}`,
        wide: true,
      },
      {
        name: "3. Hydrolyse",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_4(CO)_2NR+2NaOH}\\&\to\mathrm{C_6H_4(COONa)_2+RNH_2}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Moles in Reactions",
    icon: "scale",
    doodle: "count",
    formulas: [
      {
        name: "Hydrogen (nitro group)",
        tex: String.raw`n_{\mathrm{H_2}}=3\,n_{\text{nitrobenzene}}`,
      },
      {
        name: "Nitrobenzene",
        tex: String.raw`n_{\text{nitrobenzene}}=\dfrac{n_{\mathrm{H_2}}}{3}`,
      },
      {
        name: "Bromine (tribromination)",
        tex: String.raw`n_{\mathrm{Br_2}}=3\,n_{\text{aniline}}`,
      },
      {
        name: "Aniline from bromine",
        tex: String.raw`n_{\text{aniline}}=\dfrac{n_{\mathrm{Br_2}}}{3}`,
      },
      {
        name: "Acid (diazotisation)",
        tex: String.raw`n_{\mathrm{HCl}}=2\,n_{\text{aniline}}`,
      },
      {
        name: "Aniline from acid",
        tex: String.raw`n_{\text{aniline}}=\dfrac{n_{\mathrm{HCl}}}{2}`,
      },
    ],
  },
  {
    title: "Alkylation & Acylation",
    icon: "swapping",
    doodle: "swap H",
    formulas: [
      {
        name: "Alkylation",
        tex: String.raw`\mathrm{RNH_2+R'X\to RNHR'+HX}`,
        wide: true,
      },
      {
        name: "Acid chloride",
        tex: String.raw`\mathrm{C_2H_5NH_2+CH_3COCl\to C_2H_5NHCOCH_3+HCl}`,
        wide: true,
      },
      {
        name: "2° amine",
        tex: String.raw`\mathrm{(C_2H_5)_2NH+CH_3COCl\to (C_2H_5)_2NCOCH_3+HCl}`,
        wide: true,
      },
      {
        name: "Acetanilide",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5NH_2+(CH_3CO)_2O}\\&\to\mathrm{C_6H_5NHCOCH_3+CH_3COOH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Benzoylation",
        tex: String.raw`\mathrm{CH_3NH_2+C_6H_5COCl\to C_6H_5CONHCH_3+HCl}`,
        wide: true,
      },
      {
        name: "3° amine: no acylation",
        tex: String.raw`\text{no N–H}`,
      },
    ],
  },
  {
    title: "Nitrous Acid",
    icon: "ice",
    doodle: "0–5 °C",
    formulas: [
      {
        name: "Made fresh",
        tex: String.raw`\mathrm{NaNO_2+HCl\to HNO_2+NaCl}`,
        wide: true,
      },
      {
        name: "Aliphatic 1°",
        tex: String.raw`\begin{aligned}&\mathrm{RNH_2+NaNO_2+2HCl}\\&\to\mathrm{RN_2^+Cl^-+NaCl+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Then with water",
        tex: String.raw`\mathrm{RN_2^+Cl^-+H_2O\to ROH+N_2{\uparrow}+HCl}`,
        wide: true,
      },
      {
        name: "Aniline: diazotisation",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5NH_2+NaNO_2+2HCl}\\&\xrightarrow{\ 273\text{–}278\ \mathrm{K}\ }\mathrm{C_6H_5N_2^+Cl^-+NaCl+2H_2O}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Tests: 1°, 2° or 3°?",
    icon: "funnel",
    doodle: "which?",
    formulas: [
      {
        name: "Carbylamine (only 1°)",
        tex: String.raw`\begin{aligned}&\mathrm{RNH_2+CHCl_3+3KOH}\\&\xrightarrow{\ \Delta\ }\mathrm{RNC+3KCl+3H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Hinsberg reagent",
        tex: String.raw`\mathrm{C_6H_5SO_2Cl}`,
      },
      {
        name: "Hinsberg 3°",
        tex: String.raw`\text{no reaction}`,
      },
      {
        name: "Hinsberg 1°: dissolves in alkali",
        tex: String.raw`\begin{aligned}&\mathrm{C_2H_5NH_2+C_6H_5SO_2Cl}\\&\to\mathrm{C_6H_5SO_2NHC_2H_5+HCl}\end{aligned}`,
        wide: true,
      },
      {
        name: "Hinsberg 2°: stays insoluble",
        tex: String.raw`\begin{aligned}&\mathrm{(C_2H_5)_2NH+C_6H_5SO_2Cl}\\&\to\mathrm{C_6H_5SO_2N(C_2H_5)_2+HCl}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Bromination & Sulphonation",
    icon: "ringx",
    doodle: "o and p",
    formulas: [
      {
        name: "Bromine water",
        tex: String.raw`\mathrm{C_6H_5NH_2+3Br_2\to C_6H_2Br_3NH_2{\downarrow}+3HBr}`,
        wide: true,
      },
      {
        name: "Only one Br: protect",
        tex: String.raw`\mathrm{C_6H_5NHCOCH_3}\xrightarrow{\ \mathrm{Br_2;\ H_3O^+}\ }\mathrm{p\text{-}BrC_6H_4NH_2}`,
        wide: true,
      },
      {
        name: "Sulphuric acid",
        tex: String.raw`\mathrm{C_6H_5NH_2+H_2SO_4\to C_6H_5NH_3^+HSO_4^-}`,
        wide: true,
      },
      {
        name: "On heating",
        tex: String.raw`\mathrm{C_6H_5NH_3^+HSO_4^-}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{p\text{-}H_2NC_6H_4SO_3H+H_2O}`,
        wide: true,
      },
      {
        name: "Zwitter ion",
        tex: String.raw`\mathrm{p\text{-}H_3N^+C_6H_4SO_3^-}`,
        wide: true,
      },
    ],
  },
  {
    title: "Aniline: Nitration",
    icon: "ring",
    doodle: "protect",
    formulas: [
      {
        name: "Nitronium ion",
        tex: String.raw`\mathrm{HNO_3+2H_2SO_4\rightleftharpoons NO_2^++H_3O^++2HSO_4^-}`,
        wide: true,
      },
      {
        name: "Direct nitration",
        tex: String.raw`p\ 51\%,\quad m\ 47\%,\quad o\ 2\%`,
        wide: true,
      },
      {
        name: "Why meta forms",
        tex: String.raw`\mathrm{C_6H_5NH_2+H^+\to C_6H_5NH_3^+}`,
        wide: true,
      },
      {
        name: "Protect first",
        tex: String.raw`\mathrm{C_6H_5NH_2}\xrightarrow{\ \mathrm{(CH_3CO)_2O}\ }\mathrm{C_6H_5NHCOCH_3}`,
        wide: true,
      },
      {
        name: "Then nitrate and hydrolyse",
        tex: String.raw`\mathrm{C_6H_5NHCOCH_3}\xrightarrow{\ \mathrm{HNO_3,\ H_2SO_4;\ H_3O^+}\ }\mathrm{p\text{-}O_2NC_6H_4NH_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Diazonium with Copper",
    icon: "swapping",
    doodle: "Cu helps",
    formulas: [
      {
        name: "Sandmeyer: Cl",
        tex: String.raw`\mathrm{ArN_2^+X^-}\xrightarrow{\ \mathrm{CuCl/HCl}\ }\mathrm{ArCl+N_2}`,
        wide: true,
      },
      {
        name: "Sandmeyer: Br",
        tex: String.raw`\mathrm{ArN_2^+X^-}\xrightarrow{\ \mathrm{CuBr/HBr}\ }\mathrm{ArBr+N_2}`,
        wide: true,
      },
      {
        name: "Sandmeyer: CN",
        tex: String.raw`\mathrm{ArN_2^+X^-}\xrightarrow{\ \mathrm{CuCN/KCN}\ }\mathrm{ArCN+N_2}`,
        wide: true,
      },
      {
        name: "Gattermann: Cl",
        tex: String.raw`\mathrm{ArN_2^+X^-}\xrightarrow{\ \mathrm{Cu/HCl}\ }\mathrm{ArCl+N_2}`,
        wide: true,
      },
      {
        name: "Gattermann: Br",
        tex: String.raw`\mathrm{ArN_2^+X^-}\xrightarrow{\ \mathrm{Cu/HBr}\ }\mathrm{ArBr+N_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Diazonium: More Swaps",
    icon: "nitrogen",
    doodle: "N₂ gas",
    formulas: [
      {
        name: "Water, warm",
        tex: String.raw`\mathrm{ArN_2^+Cl^-}\xrightarrow{\ \mathrm{H_2O,\ \Delta}\ }\mathrm{ArOH+N_2}`,
        wide: true,
      },
      {
        name: "Iodide",
        tex: String.raw`\mathrm{ArN_2^+Cl^-+KI\to ArI+KCl+N_2}`,
        wide: true,
      },
      {
        name: "Balz–Schiemann",
        tex: String.raw`\mathrm{ArN_2^+BF_4^-}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{ArF+BF_3+N_2}`,
        wide: true,
      },
      {
        name: "H with phosphinic acid",
        tex: String.raw`\begin{aligned}&\mathrm{ArN_2^+Cl^-+H_3PO_2+H_2O}\\&\to\mathrm{ArH+N_2+H_3PO_3+HCl}\end{aligned}`,
        wide: true,
      },
      {
        name: "H with ethanol",
        tex: String.raw`\begin{aligned}&\mathrm{ArN_2^+Cl^-+C_2H_5OH}\\&\to\mathrm{ArH+N_2+CH_3CHO+HCl}\end{aligned}`,
        wide: true,
      },
      {
        name: "Nitro group",
        tex: String.raw`\mathrm{ArN_2^+BF_4^-+NaNO_2}\xrightarrow{\ \mathrm{Cu,\ \Delta}\ }\mathrm{ArNO_2+N_2+NaBF_4}`,
        wide: true,
      },
    ],
  },
  {
    title: "Azo Coupling: Nitrogen Stays",
    icon: "dye",
    doodle: "–N=N–",
    formulas: [
      {
        name: "Fluoroborate",
        tex: String.raw`\mathrm{ArN_2^+Cl^-+HBF_4\to ArN_2^+BF_4^-{\downarrow}+HCl}`,
        wide: true,
      },
      {
        name: "Phenol: orange dye",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5N_2^+Cl^-+C_6H_5OH+NaOH}\\&\to\mathrm{p\text{-}C_6H_5N{=}NC_6H_4OH+NaCl+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Aniline: yellow dye",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5N_2^+Cl^-+C_6H_5NH_2}\\&\xrightarrow{\ \mathrm{H^+}\ }\mathrm{p\text{-}C_6H_5N{=}NC_6H_4NH_2+HCl}\end{aligned}`,
        wide: true,
      },
    ],
  },
];
