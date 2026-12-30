import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Acid Strength",
    icon: "hplus",
    doodle: "H+ out",
    formulas: [
      {
        name: "pKa",
        tex: String.raw`pK_a=-\log_{10}K_a`,
      },
      {
        name: "Ka",
        tex: String.raw`K_a=10^{-pK_a}`,
      },
      {
        name: "Phenol",
        tex: String.raw`K_a=\dfrac{[PhO^-][H_3O^+]}{[PhOH]}`,
      },
      {
        name: "Phenoxide",
        tex: String.raw`[PhO^-]=\dfrac{K_a[PhOH]}{[H_3O^+]}`,
      },
      {
        name: "Hydronium",
        tex: String.raw`[H_3O^+]=\dfrac{K_a[PhOH]}{[PhO^-]}`,
      },
      {
        name: "Phenol left",
        tex: String.raw`[PhOH]=\dfrac{[PhO^-][H_3O^+]}{K_a}`,
        wide: true,
      },
      {
        name: "pKa: phenol, ethanol",
        tex: String.raw`10,\quad 15.9`,
      },
      {
        name: "Acidity",
        tex: String.raw`\text{phenol}>\text{water}>\text{ethanol}`,
        wide: true,
      },
    ],
  },
  {
    title: "Mole Ratios",
    icon: "balance",
    doodle: "count",
    formulas: [
      {
        name: "Alcohol + Na",
        tex: String.raw`n_{H_2}=\dfrac{n_{ROH}}{2}`,
      },
      {
        name: "Alcohol needed",
        tex: String.raw`n_{ROH}=2\,n_{H_2}`,
      },
      {
        name: "Phenol + Br₂ water",
        tex: String.raw`n_{Br_2}=3\,n_{PhOH}`,
      },
      {
        name: "Phenol",
        tex: String.raw`n_{PhOH}=\dfrac{n_{Br_2}}{3}`,
      },
      {
        name: "Methanol: hydrogen",
        tex: String.raw`n_{H_2}=2\,n_{CO}`,
      },
      {
        name: "Methanol: CO",
        tex: String.raw`n_{CO}=\dfrac{n_{H_2}}{2}`,
      },
      {
        name: "Fermentation",
        tex: String.raw`n_{EtOH}=2\,n_{glucose}`,
      },
      {
        name: "Glucose needed",
        tex: String.raw`n_{glucose}=\dfrac{n_{EtOH}}{2}`,
      },
      {
        name: "Ether from ethanol",
        tex: String.raw`n_{Et_2O}=\dfrac{n_{EtOH}}{2}`,
      },
      {
        name: "Ethanol for ether",
        tex: String.raw`n_{EtOH}=2\,n_{Et_2O}`,
      },
    ],
  },
  {
    title: "Bond Angles & Lengths",
    icon: "hydroxyl",
    doodle: "bent",
    formulas: [
      {
        name: "Alcohol C–O–H",
        tex: String.raw`108.9^\circ`,
      },
      {
        name: "Alcohol C–O",
        tex: String.raw`142\ \mathrm{pm}`,
      },
      {
        name: "Phenol C–O–H",
        tex: String.raw`109^\circ`,
      },
      {
        name: "Phenol C–O",
        tex: String.raw`136\ \mathrm{pm}`,
      },
      {
        name: "Ether C–O–C",
        tex: String.raw`111.7^\circ`,
      },
      {
        name: "Ether C–O",
        tex: String.raw`141\ \mathrm{pm}`,
      },
    ],
  },
  {
    title: "Orders & Boiling Points",
    icon: "steps",
    doodle: "rank it",
    formulas: [
      {
        name: "Acidity of alcohols",
        tex: String.raw`1^\circ>2^\circ>3^\circ`,
      },
      {
        name: "Dehydration, Lucas test",
        tex: String.raw`3^\circ>2^\circ>1^\circ`,
      },
      {
        name: "HX with ethers",
        tex: String.raw`\mathrm{HI>HBr>HCl}`,
      },
      {
        name: "Boiling point",
        tex: String.raw`\text{alcohol}>\text{ether}\approx\text{alkane}`,
        wide: true,
      },
      {
        name: "Example",
        tex: String.raw`\mathrm{C_2H_5OH}\ 351\ \mathrm K,\ \ \mathrm{CH_3OCH_3}\ 248\ \mathrm K`,
        wide: true,
      },
    ],
  },
  {
    title: "Alcohols from Alkenes",
    icon: "chain",
    doodle: "+ H2O",
    formulas: [
      {
        name: "Acid hydration (Markovnikov)",
        tex: String.raw`\mathrm{CH_3CH{=}CH_2+H_2O}\xrightarrow{\ \mathrm{H^+}\ }\mathrm{CH_3CH(OH)CH_3}`,
        wide: true,
      },
      {
        name: "Hydroboration (anti-Markovnikov)",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3CH{=}CH_2}\\&\xrightarrow{\ \mathrm{B_2H_6;\ H_2O_2,\ OH^-}\ }\mathrm{CH_3CH_2CH_2OH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Oxymercuration (no rearrangement)",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3CH{=}CH_2}\\&\xrightarrow{\ \mathrm{Hg(OAc)_2,\ H_2O;\ NaBH_4}\ }\mathrm{CH_3CH(OH)CH_3}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Alcohols by Reduction",
    icon: "flask",
    doodle: "+ 2 H",
    formulas: [
      {
        name: "Aldehyde: 1° alcohol",
        tex: String.raw`\mathrm{RCHO+H_2}\xrightarrow{\ \mathrm{Pd,\ Pt\ or\ Ni}\ }\mathrm{RCH_2OH}`,
        wide: true,
      },
      {
        name: "Ketone: 2° alcohol",
        tex: String.raw`\mathrm{RCOR'}\xrightarrow{\ \mathrm{NaBH_4}\ }\mathrm{RCH(OH)R'}`,
        wide: true,
      },
      {
        name: "Acid",
        tex: String.raw`\mathrm{RCOOH}\xrightarrow{\ \mathrm{LiAlH_4;\ H_2O}\ }\mathrm{RCH_2OH}`,
        wide: true,
      },
      {
        name: "Ester",
        tex: String.raw`\mathrm{RCOOR'+2H_2}\xrightarrow{\ \mathrm{catalyst}\ }\mathrm{RCH_2OH+R'OH}`,
        wide: true,
      },
      {
        name: "Haloalkane",
        tex: String.raw`\mathrm{RX+KOH(aq)\to ROH+KX}`,
        wide: true,
      },
    ],
  },
  {
    title: "Alcohols from Grignard",
    icon: "swapping",
    doodle: "R joins",
    formulas: [
      {
        name: "Methanal: 1° alcohol",
        tex: String.raw`\mathrm{HCHO+RMgX}\xrightarrow{\ \mathrm{H_2O}\ }\mathrm{RCH_2OH}`,
        wide: true,
      },
      {
        name: "Other aldehydes: 2° alcohol",
        tex: String.raw`\mathrm{R'CHO+RMgX}\xrightarrow{\ \mathrm{H_2O}\ }\mathrm{RR'CHOH}`,
        wide: true,
      },
      {
        name: "Ketones: 3° alcohol",
        tex: String.raw`\mathrm{R'COR''+RMgX}\xrightarrow{\ \mathrm{H_2O}\ }\mathrm{RR'R''COH}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Phenol",
    icon: "ring",
    doodle: "4 ways",
    formulas: [
      {
        name: "Dow process",
        tex: String.raw`\mathrm{C_6H_5Cl}\xrightarrow{\ \mathrm{NaOH,\ 623\ K,\ 300\ atm;\ H^+}\ }\mathrm{C_6H_5OH}`,
        wide: true,
      },
      {
        name: "From sulphonic acid",
        tex: String.raw`\mathrm{C_6H_5SO_3H}\xrightarrow{\ \mathrm{NaOH\ (fuse);\ H^+}\ }\mathrm{C_6H_5OH}`,
        wide: true,
      },
      {
        name: "From diazonium salt",
        tex: String.raw`\mathrm{C_6H_5N_2^+Cl^-+H_2O}\xrightarrow{\ \mathrm{warm}\ }\mathrm{C_6H_5OH+N_2+HCl}`,
        wide: true,
      },
      {
        name: "Cumene process",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5CH(CH_3)_2}\\&\xrightarrow{\ \mathrm{O_2;\ H^+,\ H_2O}\ }\mathrm{C_6H_5OH+CH_3COCH_3}\end{aligned}`,
        wide: true,
      },
      {
        name: "Soda lime",
        tex: String.raw`\mathrm{HOC_6H_4COONa+NaOH\to C_6H_5OH+Na_2CO_3}`,
        wide: true,
      },
    ],
  },
  {
    title: "O–H Bond Breaks",
    icon: "hplus",
    doodle: "O - H",
    formulas: [
      {
        name: "With sodium",
        tex: String.raw`\mathrm{2ROH+2Na\to 2RONa+H_2}`,
        wide: true,
      },
      {
        name: "Phenol with NaOH",
        tex: String.raw`\mathrm{C_6H_5OH+NaOH\to C_6H_5ONa+H_2O}`,
        wide: true,
      },
      {
        name: "Ester from acid",
        tex: String.raw`\mathrm{ROH+R'COOH}\xrightleftharpoons{\ \mathrm{H^+}\ }\mathrm{R'COOR+H_2O}`,
        wide: true,
      },
      {
        name: "Ester from acid chloride",
        tex: String.raw`\mathrm{ROH+R'COCl}\xrightarrow{\ \mathrm{pyridine}\ }\mathrm{R'COOR+HCl}`,
        wide: true,
      },
      {
        name: "Ester from anhydride",
        tex: String.raw`\mathrm{ROH+(R'CO)_2O\to R'COOR+R'COOH}`,
        wide: true,
      },
      {
        name: "Aspirin",
        tex: String.raw`\begin{aligned}&\mathrm{salicylic\ acid+(CH_3CO)_2O}\\&\xrightarrow{\ \mathrm{H^+}\ }\mathrm{aspirin+CH_3COOH}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "C–O Bond Breaks",
    icon: "scissors",
    doodle: "OH out",
    formulas: [
      {
        name: "Hydrogen halide",
        tex: String.raw`\mathrm{ROH+HX\to RX+H_2O}`,
        wide: true,
      },
      {
        name: "PCl₃",
        tex: String.raw`\mathrm{3ROH+PCl_3\to 3RCl+H_3PO_3}`,
        wide: true,
      },
      {
        name: "PCl₅",
        tex: String.raw`\mathrm{ROH+PCl_5\to RCl+POCl_3+HCl}`,
        wide: true,
      },
      {
        name: "SOCl₂",
        tex: String.raw`\mathrm{ROH+SOCl_2\to RCl+SO_2+HCl}`,
        wide: true,
      },
      {
        name: "Dehydration (443 K)",
        tex: String.raw`\mathrm{C_2H_5OH}\xrightarrow{\ \mathrm{H_2SO_4,\ 443\ K}\ }\mathrm{CH_2{=}CH_2+H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Oxidation of Alcohols",
    icon: "thermometer",
    doodle: "lose H",
    formulas: [
      {
        name: "1° to aldehyde",
        tex: String.raw`\mathrm{RCH_2OH}\xrightarrow{\ \mathrm{PCC}\ }\mathrm{RCHO}`,
        wide: true,
      },
      {
        name: "1° to acid",
        tex: String.raw`\mathrm{RCH_2OH}\xrightarrow{\ \mathrm{K_2Cr_2O_7,\ H^+}\ }\mathrm{RCOOH}`,
        wide: true,
      },
      {
        name: "2° to ketone",
        tex: String.raw`\mathrm{RCH(OH)R'}\xrightarrow{\ \mathrm{CrO_3}\ }\mathrm{RCOR'}`,
        wide: true,
      },
      {
        name: "Copper: 1° alcohol",
        tex: String.raw`\mathrm{CH_3CH_2OH}\xrightarrow{\ \mathrm{Cu,\ 573\ K}\ }\mathrm{CH_3CHO+H_2}`,
        wide: true,
      },
      {
        name: "Copper: 2° alcohol",
        tex: String.raw`\mathrm{(CH_3)_2CHOH}\xrightarrow{\ \mathrm{Cu,\ 573\ K}\ }\mathrm{CH_3COCH_3+H_2}`,
        wide: true,
      },
      {
        name: "Copper: 3° alcohol",
        tex: String.raw`\mathrm{(CH_3)_3COH}\xrightarrow{\ \mathrm{Cu,\ 573\ K}\ }\mathrm{(CH_3)_2C{=}CH_2+H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ring Reactions of Phenol",
    icon: "ringx",
    doodle: "o and p",
    formulas: [
      {
        name: "Dilute HNO₃",
        tex: String.raw`\mathrm{C_6H_5OH}\xrightarrow{\ \mathrm{dil.\ HNO_3}\ }\mathrm{o{,}p\text{-}nitrophenol}`,
        wide: true,
      },
      {
        name: "Conc. HNO₃",
        tex: String.raw`\mathrm{C_6H_5OH}\xrightarrow{\ \mathrm{conc.\ HNO_3}\ }\mathrm{picric\ acid}`,
        wide: true,
      },
      {
        name: "Br₂ in CS₂",
        tex: String.raw`\mathrm{C_6H_5OH}\xrightarrow{\ \mathrm{Br_2,\ CS_2}\ }\mathrm{o{,}p\text{-}bromophenol}`,
        wide: true,
      },
      {
        name: "Bromine water (white solid)",
        tex: String.raw`\mathrm{C_6H_5OH+3Br_2\to C_6H_2Br_3OH+3HBr}`,
        wide: true,
      },
    ],
  },
  {
    title: "Named Reactions of Phenol",
    icon: "ringx",
    doodle: "learn!",
    formulas: [
      {
        name: "Kolbe",
        tex: String.raw`\mathrm{C_6H_5ONa}\xrightarrow{\ \mathrm{CO_2;\ H^+}\ }\mathrm{salicylic\ acid}`,
        wide: true,
      },
      {
        name: "Reimer–Tiemann",
        tex: String.raw`\mathrm{C_6H_5OH}\xrightarrow{\ \mathrm{CHCl_3,\ NaOH;\ H^+}\ }\mathrm{salicylaldehyde}`,
        wide: true,
      },
      {
        name: "Zinc dust",
        tex: String.raw`\mathrm{C_6H_5OH+Zn}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{C_6H_6+ZnO}`,
        wide: true,
      },
      {
        name: "Oxidation",
        tex: String.raw`\mathrm{C_6H_5OH}\xrightarrow{\ \mathrm{Na_2Cr_2O_7,\ H_2SO_4}\ }\mathrm{benzoquinone}`,
        wide: true,
      },
      {
        name: "FeCl₃ test",
        tex: String.raw`\text{phenol}\to\text{violet colour}`,
        wide: true,
      },
    ],
  },
  {
    title: "Methanol & Ethanol",
    icon: "barrel",
    doodle: "ferment",
    formulas: [
      {
        name: "Methanol",
        tex: String.raw`\begin{aligned}&\mathrm{CO+2H_2}\\&\xrightarrow{\ \mathrm{ZnO{-}Cr_2O_3,\ 573{-}673\ K,\ 200{-}300\ atm}\ }\mathrm{CH_3OH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Sugar to glucose and fructose",
        tex: String.raw`\begin{aligned}&\mathrm{C_{12}H_{22}O_{11}+H_2O}\\&\xrightarrow{\ \mathrm{invertase}\ }\mathrm{C_6H_{12}O_6+C_6H_{12}O_6}\end{aligned}`,
        wide: true,
      },
      {
        name: "Fermentation",
        tex: String.raw`\mathrm{C_6H_{12}O_6}\xrightarrow{\ \mathrm{zymase}\ }\mathrm{2C_2H_5OH+2CO_2}`,
        wide: true,
      },
      {
        name: "Iodoform test (yellow solid)",
        tex: String.raw`\begin{aligned}&\mathrm{RCOCH_3+3I_2+4NaOH}\\&\to\mathrm{CHI_3+RCOONa+3NaI+3H_2O}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Ethers",
    icon: "etherbridge",
    doodle: "R-O-R",
    formulas: [
      {
        name: "Dehydration (413 K)",
        tex: String.raw`\begin{aligned}&\mathrm{2C_2H_5OH}\\&\xrightarrow{\ \mathrm{H_2SO_4,\ 413\ K}\ }\mathrm{C_2H_5OC_2H_5+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Williamson (1° halide)",
        tex: String.raw`\mathrm{RONa+R'X\to ROR'+NaX}`,
        wide: true,
      },
      {
        name: "3° halide gives an alkene",
        tex: String.raw`\begin{aligned}&\mathrm{(CH_3)_3CBr+C_2H_5ONa}\\&\to\mathrm{(CH_3)_2C{=}CH_2+C_2H_5OH+NaBr}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Reactions of Ethers",
    icon: "etherbridge",
    doodle: "cut it",
    formulas: [
      {
        name: "With HX",
        tex: String.raw`\mathrm{ROR+HX\to ROH+RX}`,
        wide: true,
      },
      {
        name: "Excess HX",
        tex: String.raw`\mathrm{ROH+HX\to RX+H_2O}`,
        wide: true,
      },
      {
        name: "Smaller group gets the iodide",
        tex: String.raw`\mathrm{CH_3OC_2H_5+HI\to CH_3I+C_2H_5OH}`,
        wide: true,
      },
      {
        name: "Aryl ether",
        tex: String.raw`\mathrm{C_6H_5OR+HX\to C_6H_5OH+RX}`,
        wide: true,
      },
      {
        name: "Anisole + Br₂",
        tex: String.raw`\mathrm{C_6H_5OCH_3}\xrightarrow{\ \mathrm{CH_3COOH}\ }\mathrm{p\text{-}bromoanisole}`,
        wide: true,
      },
      {
        name: "Anisole + CH₃COCl",
        tex: String.raw`\mathrm{C_6H_5OCH_3}\xrightarrow{\ \mathrm{AlCl_3}\ }\mathrm{4\text{-}methoxyacetophenone}`,
        wide: true,
      },
      {
        name: "Anisole + HNO₃",
        tex: String.raw`\mathrm{C_6H_5OCH_3}\xrightarrow{\ \mathrm{H_2SO_4}\ }\mathrm{o{,}p\text{-}nitroanisole}`,
        wide: true,
      },
    ],
  },
];
