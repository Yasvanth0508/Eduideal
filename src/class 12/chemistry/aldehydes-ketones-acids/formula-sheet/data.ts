import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "The Family",
    icon: "nametag",
    doodle: "C = O",
    formulas: [
      {
        name: "Aldehyde",
        tex: String.raw`\mathrm{R{-}CHO}`,
      },
      {
        name: "Ketone",
        tex: String.raw`\mathrm{R{-}CO{-}R'}`,
      },
      {
        name: "Carboxylic acid",
        tex: String.raw`\mathrm{R{-}COOH}`,
      },
      {
        name: "Ester",
        tex: String.raw`\mathrm{R{-}COOR'}`,
      },
      {
        name: "Acid chloride",
        tex: String.raw`\mathrm{R{-}COCl}`,
      },
      {
        name: "Amide",
        tex: String.raw`\mathrm{R{-}CONH_2}`,
      },
      {
        name: "Anhydride",
        tex: String.raw`\mathrm{(RCO)_2O}`,
      },
      {
        name: "Nitrile",
        tex: String.raw`\mathrm{R{-}CN}`,
      },
    ],
  },
  {
    title: "Orders to Remember",
    icon: "steps",
    doodle: "rank it",
    formulas: [
      {
        name: "Reactivity to nucleophiles",
        tex: String.raw`\mathrm{HCHO>CH_3CHO>CH_3COCH_3}`,
        wide: true,
      },
      {
        name: "Boiling point",
        tex: String.raw`\text{alkane}<\text{ether}<\text{carbonyl}<\text{alcohol}<\text{acid}`,
        wide: true,
      },
      {
        name: "Acidity",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3COOH<HCOOH<ClCH_2COOH}\\&\mathrm{<FCH_2COOH<CF_3COOH}\end{aligned}`,
        wide: true,
      },
      {
        name: "Acids compared",
        tex: String.raw`\text{alcohol}<\text{phenol}<\text{carboxylic acid}`,
        wide: true,
      },
      {
        name: "C=O carbon",
        tex: String.raw`sp^2,\ 120^\circ`,
      },
      {
        name: "Polarity",
        tex: String.raw`\mathrm{C^{\delta+}{=}O^{\delta-}}`,
      },
    ],
  },
  {
    title: "Carbonyls from Alcohols & Alkenes",
    icon: "flask",
    doodle: "oxidise",
    formulas: [
      {
        name: "1° alcohol",
        tex: String.raw`\mathrm{RCH_2OH}\xrightarrow{\ \mathrm{PCC}\ }\mathrm{RCHO}`,
        wide: true,
      },
      {
        name: "2° alcohol",
        tex: String.raw`\mathrm{R_2CHOH}\xrightarrow{\ \mathrm{CrO_3}\ }\mathrm{R_2CO}`,
        wide: true,
      },
      {
        name: "Copper, 573 K",
        tex: String.raw`\mathrm{RCH_2OH}\xrightarrow{\ \mathrm{Cu,\ 573\ K}\ }\mathrm{RCHO+H_2}`,
        wide: true,
      },
      {
        name: "Ozonolysis",
        tex: String.raw`\mathrm{CH_3CH{=}CH_2}\xrightarrow{\ \mathrm{O_3;\ Zn,\ H_2O}\ }\mathrm{CH_3CHO+HCHO}`,
        wide: true,
      },
      {
        name: "Ethyne + water",
        tex: String.raw`\mathrm{HC{\equiv}CH+H_2O}\xrightarrow{\ \mathrm{H_2SO_4,\ HgSO_4}\ }\mathrm{CH_3CHO}`,
        wide: true,
      },
      {
        name: "Propyne + water",
        tex: String.raw`\mathrm{CH_3C{\equiv}CH+H_2O}\xrightarrow{\ \mathrm{H_2SO_4,\ HgSO_4}\ }\mathrm{CH_3COCH_3}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Aldehydes",
    icon: "carbonyl",
    doodle: "RCHO",
    formulas: [
      {
        name: "Rosenmund",
        tex: String.raw`\mathrm{RCOCl+H_2}\xrightarrow{\ \mathrm{Pd/BaSO_4}\ }\mathrm{RCHO+HCl}`,
        wide: true,
      },
      {
        name: "Stephen",
        tex: String.raw`\mathrm{RCN}\xrightarrow{\ \mathrm{SnCl_2,\ HCl;\ H_3O^+}\ }\mathrm{RCHO}`,
        wide: true,
      },
      {
        name: "DIBAL-H (nitrile or ester)",
        tex: String.raw`\mathrm{RCN}\xrightarrow{\ \mathrm{DIBAL{-}H;\ H_2O}\ }\mathrm{RCHO}`,
        wide: true,
      },
      {
        name: "Etard",
        tex: String.raw`\mathrm{C_6H_5CH_3}\xrightarrow{\ \mathrm{CrO_2Cl_2,\ CS_2;\ H_3O^+}\ }\mathrm{C_6H_5CHO}`,
        wide: true,
      },
      {
        name: "Side-chain chlorination",
        tex: String.raw`\mathrm{C_6H_5CH_3}\xrightarrow{\ \mathrm{Cl_2,\ h\nu;\ H_2O}\ }\mathrm{C_6H_5CHO}`,
        wide: true,
      },
      {
        name: "Gattermann–Koch",
        tex: String.raw`\mathrm{C_6H_6+CO+HCl}\xrightarrow{\ \mathrm{AlCl_3,\ CuCl}\ }\mathrm{C_6H_5CHO}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Ketones",
    icon: "carbonyl",
    doodle: "RCOR",
    formulas: [
      {
        name: "From acid chloride",
        tex: String.raw`\mathrm{2RCOCl+R'_2Cd\to 2RCOR'+CdCl_2}`,
        wide: true,
      },
      {
        name: "From nitrile",
        tex: String.raw`\mathrm{RCN+R'MgX}\xrightarrow{\ \mathrm{ether;\ H_3O^+}\ }\mathrm{RCOR'}`,
        wide: true,
      },
      {
        name: "Friedel–Crafts",
        tex: String.raw`\mathrm{C_6H_6+RCOCl}\xrightarrow{\ \mathrm{AlCl_3}\ }\mathrm{C_6H_5COR+HCl}`,
        wide: true,
      },
    ],
  },
  {
    title: "Nucleophilic Addition",
    icon: "swapping",
    doodle: "Nu adds",
    formulas: [
      {
        name: "HCN: cyanohydrin",
        tex: String.raw`\mathrm{R_2CO+HCN\rightleftharpoons R_2C(OH)CN}`,
        wide: true,
      },
      {
        name: "NaHSO₃",
        tex: String.raw`\mathrm{R_2CO+NaHSO_3\rightleftharpoons R_2C(OH)SO_3Na}`,
        wide: true,
      },
      {
        name: "Grignard",
        tex: String.raw`\mathrm{R_2CO+R'MgX}\xrightarrow{\ \mathrm{H_2O}\ }\mathrm{R_2R'COH}`,
        wide: true,
      },
      {
        name: "Alcohol: hemiacetal",
        tex: String.raw`\mathrm{RCHO+R'OH}\xrightleftharpoons{\ \mathrm{H^+}\ }\mathrm{RCH(OH)OR'}`,
        wide: true,
      },
      {
        name: "More alcohol: acetal",
        tex: String.raw`\mathrm{RCH(OH)OR'+R'OH}\xrightleftharpoons{\ \mathrm{H^+}\ }\mathrm{RCH(OR')_2+H_2O}`,
        wide: true,
      },
      {
        name: "Water: hydrate",
        tex: String.raw`\mathrm{R_2CO+H_2O\rightleftharpoons R_2C(OH)_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "With Ammonia Derivatives",
    icon: "bottles",
    doodle: "C = N",
    formulas: [
      {
        name: "General",
        tex: String.raw`\mathrm{R_2CO+H_2N{-}Z\to R_2C{=}N{-}Z+H_2O}`,
        wide: true,
      },
      {
        name: "Ammonia: imine",
        tex: String.raw`\mathrm{R_2C{=}NH}`,
      },
      {
        name: "Amine: Schiff base",
        tex: String.raw`\mathrm{R_2C{=}NR'}`,
      },
      {
        name: "NH₂OH: oxime",
        tex: String.raw`\mathrm{R_2C{=}NOH}`,
      },
      {
        name: "NH₂NH₂: hydrazone",
        tex: String.raw`\mathrm{R_2C{=}NNH_2}`,
      },
      {
        name: "Phenylhydrazine",
        tex: String.raw`\mathrm{R_2C{=}NNHC_6H_5}`,
      },
      {
        name: "Semicarbazide",
        tex: String.raw`\mathrm{R_2C{=}NNHCONH_2}`,
      },
      {
        name: "2,4-DNP (orange solid)",
        tex: String.raw`\mathrm{R_2C{=}NNHC_6H_3(NO_2)_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Reduction",
    icon: "chain",
    doodle: "+ H",
    formulas: [
      {
        name: "To alcohol",
        tex: String.raw`\mathrm{RCHO}\xrightarrow{\ \mathrm{NaBH_4\ or\ LiAlH_4}\ }\mathrm{RCH_2OH}`,
        wide: true,
      },
      {
        name: "Clemmensen",
        tex: String.raw`\mathrm{R_2CO}\xrightarrow{\ \mathrm{Zn(Hg),\ conc.\ HCl}\ }\mathrm{R_2CH_2}`,
        wide: true,
      },
      {
        name: "Wolff–Kishner",
        tex: String.raw`\mathrm{R_2CO}\xrightarrow{\ \mathrm{NH_2NH_2;\ KOH,\ \Delta}\ }\mathrm{R_2CH_2+N_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Oxidation & Tests",
    icon: "silver",
    doodle: "mirror!",
    formulas: [
      {
        name: "Aldehyde to acid",
        tex: String.raw`\mathrm{RCHO+[O]\to RCOOH}`,
        wide: true,
      },
      {
        name: "Tollens (silver mirror)",
        tex: String.raw`\begin{aligned}&\mathrm{RCHO+2[Ag(NH_3)_2]^++3OH^-}\\&\to\mathrm{RCOO^-+2Ag+4NH_3+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Fehling (red solid)",
        tex: String.raw`\begin{aligned}&\mathrm{RCHO+2Cu^{2+}+5OH^-}\\&\to\mathrm{RCOO^-+Cu_2O+3H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Iodoform (yellow solid)",
        tex: String.raw`\begin{aligned}&\mathrm{RCOCH_3+3I_2+4NaOH}\\&\to\mathrm{CHI_3+RCOONa+3NaI+3H_2O}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Aldol & Cannizzaro",
    icon: "collide",
    doodle: "two join",
    formulas: [
      {
        name: "Aldol",
        tex: String.raw`\mathrm{2CH_3CHO}\xrightarrow{\ \mathrm{dil.\ NaOH}\ }\mathrm{CH_3CH(OH)CH_2CHO}`,
        wide: true,
      },
      {
        name: "Aldol, then heat",
        tex: String.raw`\mathrm{CH_3CH(OH)CH_2CHO}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{CH_3CH{=}CHCHO}`,
        wide: true,
      },
      {
        name: "Crossed aldol",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5CHO+CH_3CHO}\\&\xrightarrow{\ \mathrm{dil.\ NaOH}\ }\mathrm{C_6H_5CH{=}CHCHO+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Cannizzaro (methanal)",
        tex: String.raw`\mathrm{2HCHO+NaOH\to CH_3OH+HCOONa}`,
        wide: true,
      },
      {
        name: "Cannizzaro (benzaldehyde)",
        tex: String.raw`\begin{aligned}&\mathrm{2C_6H_5CHO+NaOH}\\&\to\mathrm{C_6H_5CH_2OH+C_6H_5COONa}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Meta Substitution",
    icon: "ringx",
    doodle: "meta",
    formulas: [
      {
        name: "Benzaldehyde",
        tex: String.raw`\mathrm{C_6H_5CHO}\xrightarrow{\ \mathrm{HNO_3,\ H_2SO_4}\ }\mathrm{m\text{-}NO_2C_6H_4CHO}`,
        wide: true,
      },
      {
        name: "Benzoic acid: nitration",
        tex: String.raw`\mathrm{C_6H_5COOH}\xrightarrow{\ \mathrm{HNO_3,\ H_2SO_4}\ }\mathrm{m\text{-}NO_2C_6H_4COOH}`,
        wide: true,
      },
      {
        name: "Benzoic acid: bromination",
        tex: String.raw`\mathrm{C_6H_5COOH}\xrightarrow{\ \mathrm{Br_2,\ FeBr_3}\ }\mathrm{m\text{-}BrC_6H_4COOH}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Carboxylic Acids",
    icon: "vinegar",
    doodle: "COOH",
    formulas: [
      {
        name: "From 1° alcohol",
        tex: String.raw`\mathrm{RCH_2OH}\xrightarrow{\ \mathrm{KMnO_4\ or\ CrO_3,\ H^+}\ }\mathrm{RCOOH}`,
        wide: true,
      },
      {
        name: "From alkylbenzene",
        tex: String.raw`\mathrm{C_6H_5CH_3}\xrightarrow{\ \mathrm{KMnO_4,\ KOH,\ \Delta;\ H_3O^+}\ }\mathrm{C_6H_5COOH}`,
        wide: true,
      },
      {
        name: "From nitrile",
        tex: String.raw`\mathrm{RCN}\xrightarrow{\ \mathrm{H_3O^+}\ }\mathrm{RCONH_2}\to\mathrm{RCOOH}`,
        wide: true,
      },
      {
        name: "From Grignard reagent",
        tex: String.raw`\mathrm{RMgX+CO_2}\xrightarrow{\ \mathrm{H_3O^+}\ }\mathrm{RCOOH}`,
        wide: true,
      },
      {
        name: "From acid chloride",
        tex: String.raw`\mathrm{RCOCl+H_2O\to RCOOH+HCl}`,
        wide: true,
      },
      {
        name: "From anhydride",
        tex: String.raw`\mathrm{(RCO)_2O+H_2O\to 2RCOOH}`,
        wide: true,
      },
      {
        name: "From ester",
        tex: String.raw`\mathrm{RCOOR'+H_2O}\xrightleftharpoons{\ \mathrm{H^+}\ }\mathrm{RCOOH+R'OH}`,
        wide: true,
      },
    ],
  },
  {
    title: "Acid Reactions",
    icon: "hplus",
    doodle: "CO2 fizz",
    formulas: [
      {
        name: "In water",
        tex: String.raw`\mathrm{RCOOH+H_2O\rightleftharpoons RCOO^-+H_3O^+}`,
        wide: true,
      },
      {
        name: "With sodium",
        tex: String.raw`\mathrm{2RCOOH+2Na\to 2RCOONa+H_2}`,
        wide: true,
      },
      {
        name: "With NaOH",
        tex: String.raw`\mathrm{RCOOH+NaOH\to RCOONa+H_2O}`,
        wide: true,
      },
      {
        name: "NaHCO₃ test (fizz)",
        tex: String.raw`\begin{aligned}&\mathrm{RCOOH+NaHCO_3}\\&\to\mathrm{RCOONa+H_2O+CO_2}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "OH of the Acid Replaced",
    icon: "swapping",
    doodle: "OH out",
    formulas: [
      {
        name: "Anhydride",
        tex: String.raw`\mathrm{2RCOOH}\xrightarrow{\ \mathrm{P_2O_5,\ \Delta}\ }\mathrm{(RCO)_2O+H_2O}`,
        wide: true,
      },
      {
        name: "Ester",
        tex: String.raw`\mathrm{RCOOH+R'OH}\xrightleftharpoons{\ \mathrm{H_2SO_4}\ }\mathrm{RCOOR'+H_2O}`,
        wide: true,
      },
      {
        name: "PCl₅",
        tex: String.raw`\mathrm{RCOOH+PCl_5\to RCOCl+POCl_3+HCl}`,
        wide: true,
      },
      {
        name: "PCl₃",
        tex: String.raw`\mathrm{3RCOOH+PCl_3\to 3RCOCl+H_3PO_3}`,
        wide: true,
      },
      {
        name: "SOCl₂",
        tex: String.raw`\mathrm{RCOOH+SOCl_2\to RCOCl+SO_2+HCl}`,
        wide: true,
      },
      {
        name: "Ammonia: amide",
        tex: String.raw`\mathrm{RCOOH+NH_3\to RCOONH_4}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{RCONH_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Other Acid Reactions",
    icon: "scissors",
    doodle: "CO2 out",
    formulas: [
      {
        name: "Reduction",
        tex: String.raw`\mathrm{RCOOH}\xrightarrow{\ \mathrm{LiAlH_4;\ H_3O^+}\ }\mathrm{RCH_2OH}`,
        wide: true,
      },
      {
        name: "Decarboxylation",
        tex: String.raw`\mathrm{RCOONa+NaOH}\xrightarrow{\ \mathrm{CaO,\ \Delta}\ }\mathrm{RH+Na_2CO_3}`,
        wide: true,
      },
      {
        name: "HVZ reaction",
        tex: String.raw`\mathrm{RCH_2COOH}\xrightarrow{\ \mathrm{X_2,\ red\ P;\ H_2O}\ }\mathrm{RCHXCOOH}`,
        wide: true,
      },
    ],
  },
  {
    title: "Common Names",
    icon: "perfume",
    doodle: "smells",
    formulas: [
      {
        name: "Formaldehyde",
        tex: String.raw`\mathrm{HCHO}`,
      },
      {
        name: "Acetaldehyde",
        tex: String.raw`\mathrm{CH_3CHO}`,
      },
      {
        name: "Acetone",
        tex: String.raw`\mathrm{CH_3COCH_3}`,
      },
      {
        name: "Benzaldehyde",
        tex: String.raw`\mathrm{C_6H_5CHO}`,
      },
      {
        name: "Acetophenone",
        tex: String.raw`\mathrm{C_6H_5COCH_3}`,
      },
      {
        name: "Benzophenone",
        tex: String.raw`\mathrm{C_6H_5COC_6H_5}`,
      },
      {
        name: "Formic acid",
        tex: String.raw`\mathrm{HCOOH}`,
      },
      {
        name: "Acetic acid",
        tex: String.raw`\mathrm{CH_3COOH}`,
      },
      {
        name: "Oxalic acid",
        tex: String.raw`\mathrm{(COOH)_2}`,
      },
      {
        name: "Benzoic acid",
        tex: String.raw`\mathrm{C_6H_5COOH}`,
      },
    ],
  },
];
