import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Dipole & Density",
    icon: "ions",
    doodle: "d+  d-",
    formulas: [
      {
        name: "Bond dipole moment",
        tex: String.raw`\mu=q\times d`,
      },
      {
        name: "Density",
        tex: String.raw`\rho=\dfrac{m}{V}`,
      },
      {
        name: "Distance",
        tex: String.raw`d=\dfrac{\mu}{q}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\rho V`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{\mu}{d}`,
      },
      {
        name: "Volume",
        tex: String.raw`V=\dfrac{m}{\rho}`,
      },
    ],
  },
  {
    title: "Rates of Reaction",
    icon: "stopwatch",
    doodle: "how fast",
    formulas: [
      {
        name: "SN2 (one step)",
        tex: String.raw`r=k[RX][Nu^-]`,
      },
      {
        name: "SN1 (two steps)",
        tex: String.raw`r=k[RX]`,
      },
      {
        name: "E2",
        tex: String.raw`r=k[RX][\text{base}]`,
      },
      {
        name: "E1",
        tex: String.raw`r=k[RX]`,
      },
      {
        name: "SN2: nucleophile",
        tex: String.raw`[Nu^-]=\dfrac{r}{k[RX]}`,
      },
      {
        name: "SN2: halide",
        tex: String.raw`[RX]=\dfrac{r}{k[Nu^-]}`,
      },
      {
        name: "SN2: rate constant",
        tex: String.raw`k=\dfrac{r}{[RX][Nu^-]}`,
      },
      {
        name: "SN1: halide, k",
        tex: String.raw`[RX]=\dfrac rk,\ \ k=\dfrac{r}{[RX]}`,
      },
    ],
  },
  {
    title: "Optical Rotation & Mole Ratios",
    icon: "mirror",
    doodle: "twist",
    formulas: [
      {
        name: "Rotation (p = % of + form)",
        tex: String.raw`\alpha=\left(\dfrac{p}{50}-1\right)\alpha_+`,
      },
      {
        name: "% of + form",
        tex: String.raw`p=50\left(1+\dfrac{\alpha}{\alpha_+}\right)`,
      },
      {
        name: "Racemic mixture",
        tex: String.raw`p=50\ \Rightarrow\ \alpha=0`,
      },
      {
        name: "Wurtz: alkane formed",
        tex: String.raw`n_{RR}=\dfrac{n_{RX}}{2}`,
      },
      {
        name: "Wurtz: halide needed",
        tex: String.raw`n_{RX}=2\,n_{RR}`,
      },
      {
        name: "Alcohol for PCl₃",
        tex: String.raw`n_{ROH}=3\,n_{PCl_3}`,
      },
      {
        name: "PCl₃ needed",
        tex: String.raw`n_{PCl_3}=\dfrac{n_{ROH}}{3}`,
      },
    ],
  },
  {
    title: "Orders to Remember",
    icon: "steps",
    doodle: "rank it",
    formulas: [
      {
        name: "HX with alcohol",
        tex: String.raw`\mathrm{HI>HBr>HCl}`,
      },
      {
        name: "Alcohols with HX",
        tex: String.raw`3^\circ>2^\circ>1^\circ`,
      },
      {
        name: "SN2",
        tex: String.raw`\mathrm{CH_3X}>1^\circ>2^\circ>3^\circ`,
      },
      {
        name: "SN1 and carbocations",
        tex: String.raw`3^\circ>2^\circ>1^\circ>\mathrm{CH_3^+}`,
      },
      {
        name: "Halogen, SN1 and SN2",
        tex: String.raw`\mathrm{RI>RBr>RCl>RF}`,
      },
      {
        name: "Boiling point",
        tex: String.raw`\mathrm{RI>RBr>RCl>RF}`,
      },
      {
        name: "Dipole of CH₃X",
        tex: String.raw`\mathrm{Cl>F>Br>I}`,
      },
      {
        name: "C–X bond length",
        tex: String.raw`\mathrm{F<Cl<Br<I}`,
      },
    ],
  },
  {
    title: "Halides from Alcohols",
    icon: "flask",
    doodle: "OH out",
    formulas: [
      {
        name: "Hydrogen halide",
        tex: String.raw`\mathrm{R{-}OH+HX}\xrightarrow{\ \mathrm{ZnCl_2}\ }\mathrm{R{-}X+H_2O}`,
        wide: true,
      },
      {
        name: "PCl₅",
        tex: String.raw`\mathrm{ROH+PCl_5\to RCl+POCl_3+HCl}`,
        wide: true,
      },
      {
        name: "PCl₃",
        tex: String.raw`\mathrm{3ROH+PCl_3\to 3RCl+H_3PO_3}`,
        wide: true,
      },
      {
        name: "Thionyl chloride (best)",
        tex: String.raw`\mathrm{ROH+SOCl_2\to RCl+SO_2+HCl}`,
        wide: true,
      },
      {
        name: "Making HI",
        tex: String.raw`\mathrm{NaI+H_3PO_4\to HI+NaH_2PO_4}`,
        wide: true,
      },
    ],
  },
  {
    title: "Halides from Hydrocarbons",
    icon: "chain",
    doodle: "add X",
    formulas: [
      {
        name: "Free radical (light)",
        tex: String.raw`\mathrm{CH_4+Cl_2}\xrightarrow{\ \mathrm{h\nu}\ }\mathrm{CH_3Cl+HCl}`,
        wide: true,
      },
      {
        name: "Markovnikov",
        tex: String.raw`\mathrm{CH_3CH{=}CH_2+HBr}\to\mathrm{CH_3CHBrCH_3}`,
        wide: true,
      },
      {
        name: "With peroxide",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3CH{=}CH_2+HBr}\\&\xrightarrow{\ \mathrm{peroxide}\ }\mathrm{CH_3CH_2CH_2Br}\end{aligned}`,
        wide: true,
      },
      {
        name: "Test for C=C (colour goes)",
        tex: String.raw`\mathrm{CH_2{=}CH_2+Br_2}\xrightarrow{\ \mathrm{CCl_4}\ }\mathrm{BrCH_2CH_2Br}`,
        wide: true,
      },
    ],
  },
  {
    title: "Halogen Exchange",
    icon: "swapping",
    doodle: "swap X",
    formulas: [
      {
        name: "Finkelstein",
        tex: String.raw`\mathrm{R{-}Cl+NaI}\xrightarrow{\ \mathrm{dry\ acetone}\ }\mathrm{R{-}I+NaCl}`,
        wide: true,
      },
      {
        name: "Swarts",
        tex: String.raw`\mathrm{CH_3Br+AgF\to CH_3F+AgBr}`,
        wide: true,
      },
      {
        name: "Hunsdiecker",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3COOAg+Br_2}\\&\xrightarrow{\ \mathrm{CCl_4}\ }\mathrm{CH_3Br+CO_2+AgBr}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Haloarenes",
    icon: "ringx",
    doodle: "ring + X",
    formulas: [
      {
        name: "Chlorination",
        tex: String.raw`\mathrm{C_6H_6+Cl_2}\xrightarrow{\ \mathrm{FeCl_3}\ }\mathrm{C_6H_5Cl+HCl}`,
        wide: true,
      },
      {
        name: "Bromination",
        tex: String.raw`\mathrm{C_6H_6+Br_2}\xrightarrow{\ \mathrm{FeBr_3}\ }\mathrm{C_6H_5Br+HBr}`,
        wide: true,
      },
      {
        name: "Diazotisation",
        tex: String.raw`\begin{aligned}&\mathrm{C_6H_5NH_2+NaNO_2+2HCl}\\&\xrightarrow{\ \mathrm{273{-}278\ K}\ }\mathrm{C_6H_5N_2^+Cl^-+NaCl+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Sandmeyer (X = Cl, Br)",
        tex: String.raw`\mathrm{C_6H_5N_2^+X^-}\xrightarrow{\ \mathrm{Cu_2X_2}\ }\mathrm{C_6H_5X+N_2}`,
        wide: true,
      },
      {
        name: "Iodobenzene",
        tex: String.raw`\mathrm{C_6H_5N_2^+Cl^-+KI\to C_6H_5I+N_2+KCl}`,
        wide: true,
      },
    ],
  },
  {
    title: "Nucleophilic Substitution",
    icon: "swapping",
    doodle: "Nu in",
    formulas: [
      {
        name: "General",
        tex: String.raw`\mathrm{R{-}X+Nu^-\to R{-}Nu+X^-}`,
        wide: true,
      },
      {
        name: "Aqueous KOH: alcohol",
        tex: String.raw`\mathrm{RX+KOH(aq)\to ROH+KX}`,
        wide: true,
      },
      {
        name: "KCN: nitrile",
        tex: String.raw`\mathrm{RX+KCN\to R{-}C{\equiv}N+KX}`,
        wide: true,
      },
      {
        name: "AgCN: isocyanide",
        tex: String.raw`\mathrm{RX+AgCN\to R{-}N{\equiv}C+AgX}`,
        wide: true,
      },
      {
        name: "KNO₂: alkyl nitrite",
        tex: String.raw`\mathrm{RX+KNO_2\to R{-}O{-}N{=}O+KX}`,
        wide: true,
      },
      {
        name: "AgNO₂: nitroalkane",
        tex: String.raw`\mathrm{RX+AgNO_2\to R{-}NO_2+AgX}`,
        wide: true,
      },
    ],
  },
  {
    title: "Elimination",
    icon: "scissors",
    doodle: "HX out",
    formulas: [
      {
        name: "Alcoholic KOH",
        tex: String.raw`\begin{aligned}&\mathrm{RCH_2CH_2X+KOH}\\&\xrightarrow{\ \mathrm{alcohol,\ \Delta}\ }\mathrm{RCH{=}CH_2+KX+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Saytzeff (main product)",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3CH_2CHBrCH_3}\\&\xrightarrow{\ \mathrm{alc.\ KOH}\ }\mathrm{CH_3CH{=}CHCH_3}\end{aligned}`,
        wide: true,
      },
      {
        name: "Bulky base (main product)",
        tex: String.raw`\begin{aligned}&\mathrm{CH_3CH_2CHBrCH_3}\\&\xrightarrow{\ \mathrm{(CH_3)_3COK}\ }\mathrm{CH_3CH_2CH{=}CH_2}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Haloalkanes with Metals",
    icon: "metal",
    doodle: "Mg, Na",
    formulas: [
      {
        name: "Grignard reagent",
        tex: String.raw`\mathrm{R{-}X+Mg}\xrightarrow{\ \mathrm{dry\ ether}\ }\mathrm{R{-}Mg{-}X}`,
        wide: true,
      },
      {
        name: "Grignard with water",
        tex: String.raw`\mathrm{CH_3MgBr+H_2O\to CH_4+Mg(OH)Br}`,
        wide: true,
      },
      {
        name: "Wurtz",
        tex: String.raw`\mathrm{2RX+2Na}\xrightarrow{\ \mathrm{dry\ ether}\ }\mathrm{R{-}R+2NaX}`,
        wide: true,
      },
    ],
  },
  {
    title: "Haloarenes with Metals",
    icon: "ring",
    doodle: "join up",
    formulas: [
      {
        name: "Fittig",
        tex: String.raw`\mathrm{2C_6H_5X+2Na}\xrightarrow{\ \mathrm{dry\ ether}\ }\mathrm{C_6H_5{-}C_6H_5+2NaX}`,
        wide: true,
      },
      {
        name: "Wurtz–Fittig",
        tex: String.raw`\mathrm{C_6H_5X+RX+2Na}\xrightarrow{\ \mathrm{ether}\ }\mathrm{C_6H_5{-}R+2NaX}`,
        wide: true,
      },
      {
        name: "Ullmann",
        tex: String.raw`\mathrm{2C_6H_5I+2Cu}\xrightarrow{\ \mathrm{\Delta}\ }\mathrm{C_6H_5{-}C_6H_5+2CuI}`,
        wide: true,
      },
    ],
  },
  {
    title: "Haloarene to Phenol",
    icon: "thermometer",
    doodle: "tough",
    formulas: [
      {
        name: "Chlorobenzene",
        tex: String.raw`\mathrm{C_6H_5Cl}\xrightarrow{\ \mathrm{NaOH,\ 623\ K,\ 300\ atm;\ H^+}\ }\mathrm{C_6H_5OH}`,
        wide: true,
      },
      {
        name: "One nitro group (para)",
        tex: String.raw`\begin{aligned}&\mathrm{4\text{-}ClC_6H_4NO_2}\\&\xrightarrow{\ \mathrm{NaOH,\ 443\ K;\ H^+}\ }\mathrm{4\text{-}nitrophenol}\end{aligned}`,
        wide: true,
      },
      {
        name: "Two nitro groups",
        tex: String.raw`\begin{aligned}&\mathrm{1\text{-}chloro\text{-}2{,}4\text{-}dinitrobenzene}\\&\xrightarrow{\ \mathrm{NaOH,\ 368\ K;\ H^+}\ }\mathrm{2{,}4\text{-}dinitrophenol}\end{aligned}`,
        wide: true,
      },
      {
        name: "Three nitro groups",
        tex: String.raw`\begin{aligned}&\mathrm{2{,}4{,}6\text{-}trinitrochlorobenzene}\\&\xrightarrow{\ \mathrm{warm\ H_2O}\ }\mathrm{picric\ acid}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ring Reactions of Chlorobenzene",
    icon: "ringx",
    doodle: "o and p",
    formulas: [
      {
        name: "Chlorination",
        tex: String.raw`\mathrm{C_6H_5Cl+Cl_2}\xrightarrow{\ \mathrm{FeCl_3}\ }\mathrm{o{,}p\text{-}C_6H_4Cl_2}`,
        wide: true,
      },
      {
        name: "Nitration",
        tex: String.raw`\mathrm{C_6H_5Cl}\xrightarrow{\ \mathrm{HNO_3,\ H_2SO_4}\ }\mathrm{o{,}p\text{-}ClC_6H_4NO_2}`,
        wide: true,
      },
      {
        name: "Sulphonation",
        tex: String.raw`\mathrm{C_6H_5Cl}\xrightarrow{\ \mathrm{H_2SO_4,\ \Delta}\ }\mathrm{o{,}p\text{-}ClC_6H_4SO_3H}`,
        wide: true,
      },
      {
        name: "Alkylation",
        tex: String.raw`\mathrm{C_6H_5Cl+CH_3Cl}\xrightarrow{\ \mathrm{AlCl_3}\ }\mathrm{o{,}p\text{-}ClC_6H_4CH_3}`,
        wide: true,
      },
      {
        name: "Acylation",
        tex: String.raw`\mathrm{C_6H_5Cl+CH_3COCl}\xrightarrow{\ \mathrm{AlCl_3}\ }\mathrm{o{,}p\text{-}ClC_6H_4COCH_3}`,
        wide: true,
      },
    ],
  },
  {
    title: "Polyhalogen Compounds",
    icon: "bottles",
    doodle: "careful",
    formulas: [
      {
        name: "Dichloromethane (paint remover)",
        tex: String.raw`\mathrm{CH_2Cl_2}`,
      },
      {
        name: "Chloroform",
        tex: String.raw`\mathrm{CHCl_3}`,
      },
      {
        name: "Iodoform (antiseptic)",
        tex: String.raw`\mathrm{CHI_3}`,
      },
      {
        name: "Carbon tetrachloride",
        tex: String.raw`\mathrm{CCl_4}`,
      },
      {
        name: "Freon-12",
        tex: String.raw`\mathrm{CCl_2F_2}`,
      },
      {
        name: "DDT (insecticide)",
        tex: String.raw`\mathrm{(ClC_6H_4)_2CHCCl_3}`,
      },
      {
        name: "Chloroform in air: phosgene",
        tex: String.raw`\mathrm{2CHCl_3+O_2}\xrightarrow{\ \mathrm{light}\ }\mathrm{2COCl_2+2HCl}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ozone Damage",
    icon: "ozone",
    doodle: "O3 gone",
    formulas: [
      {
        name: "UV light frees chlorine",
        tex: String.raw`\mathrm{CCl_2F_2}\xrightarrow{\ \mathrm{UV}\ }\mathrm{\dot{C}ClF_2+\dot{Cl}}`,
        wide: true,
      },
      {
        name: "Step 1",
        tex: String.raw`\mathrm{\dot{Cl}+O_3\to Cl\dot{O}+O_2}`,
        wide: true,
      },
      {
        name: "Step 2 (chlorine is back)",
        tex: String.raw`\mathrm{Cl\dot{O}+O\to\dot{Cl}+O_2}`,
        wide: true,
      },
    ],
  },
];
