import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Parts of a Complex",
    icon: "brackets",
    doodle: "[ ML6 ]",
    formulas: [
      {
        name: "Cationic complex",
        tex: String.raw`[ML_n]B_y`,
      },
      {
        name: "Anionic complex",
        tex: String.raw`A_x[ML_n]`,
      },
      {
        name: "Coordination number",
        tex: String.raw`CN=\text{ligands}\times\text{denticity}`,
        wide: true,
      },
      {
        name: "Oxidation state x of the metal",
        tex: String.raw`x+\text{charges of ligands}=\text{charge of complex}`,
        wide: true,
      },
      {
        name: "K₄[Fe(CN)₆]",
        tex: String.raw`4(+1)+x+6(-1)=0\ \Rightarrow\ x=+2`,
        wide: true,
      },
      {
        name: "[Co(NH₃)₆]Cl₃",
        tex: String.raw`x+6(0)+3(-1)=0\ \Rightarrow\ x=+3`,
        wide: true,
      },
    ],
  },
  {
    title: "Effective Atomic Number",
    icon: "shells",
    doodle: "count e-",
    formulas: [
      {
        name: "EAN",
        tex: String.raw`EAN=Z-\text{oxidation state}+2\,(CN)`,
        wide: true,
      },
      {
        name: "K₄[Fe(CN)₆]",
        tex: String.raw`(26-2)+12=36`,
      },
      {
        name: "[Co(NH₃)₆]Cl₃",
        tex: String.raw`(27-3)+12=36`,
      },
      {
        name: "[Ni(CO)₄]",
        tex: String.raw`(28-0)+8=36`,
      },
      {
        name: "[Cu(NH₃)₄]SO₄",
        tex: String.raw`(29-2)+8=35`,
      },
      {
        name: "K₂[Ni(CN)₄]",
        tex: String.raw`(28-2)+8=34`,
      },
    ],
  },
  {
    title: "Werner’s Theory",
    icon: "drops",
    doodle: "AgCl!",
    formulas: [
      {
        name: "Primary valency (ionisable)",
        tex: String.raw`=\text{oxidation number}`,
      },
      {
        name: "Secondary valency (fixed)",
        tex: String.raw`=\text{coordination number}`,
      },
      {
        name: "CoCl₃·6NH₃ (3 AgCl)",
        tex: String.raw`[Co(NH_3)_6]Cl_3`,
      },
      {
        name: "CoCl₃·5NH₃ (2 AgCl)",
        tex: String.raw`[Co(NH_3)_5Cl]Cl_2`,
      },
      {
        name: "CoCl₃·4NH₃ (1 AgCl)",
        tex: String.raw`[Co(NH_3)_4Cl_2]Cl`,
      },
    ],
  },
  {
    title: "Double Salt or Complex",
    icon: "crystals",
    doodle: "breaks!",
    formulas: [
      {
        name: "Carnallite (double salt)",
        tex: String.raw`\begin{aligned}&\mathrm{KCl\cdot MgCl_2\cdot 6H_2O}\\&\to\mathrm{K^++Mg^{2+}+3Cl^-+6H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Mohr’s salt (double salt)",
        tex: String.raw`\begin{aligned}&\mathrm{FeSO_4\cdot(NH_4)_2SO_4\cdot 6H_2O}\\&\to\mathrm{Fe^{2+}+2NH_4^++2SO_4^{2-}+6H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Potash alum (double salt)",
        tex: String.raw`\begin{aligned}&\mathrm{KAl(SO_4)_2\cdot 12H_2O}\\&\to\mathrm{K^++Al^{3+}+2SO_4^{2-}+12H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Complex keeps its identity",
        tex: String.raw`\mathrm{[Cu(NH_3)_4]SO_4\to[Cu(NH_3)_4]^{2+}+SO_4^{2-}}`,
        wide: true,
      },
      {
        name: "Making a complex",
        tex: String.raw`\mathrm{Fe(CN)_2+4KCN\to K_4[Fe(CN)_6]}`,
        wide: true,
      },
    ],
  },
  {
    title: "Names of Complexes",
    icon: "nametag",
    doodle: "hello!",
    formulas: [
      {
        name: "Potassium hexacyanidoferrate(II)",
        tex: String.raw`\mathrm{K_4[Fe(CN)_6]}`,
        wide: true,
      },
      {
        name: "Hexaamminecobalt(III) chloride",
        tex: String.raw`\mathrm{[Co(NH_3)_6]Cl_3}`,
        wide: true,
      },
      {
        name: "Pentaamminechloridocobalt(III) chloride",
        tex: String.raw`\mathrm{[Co(NH_3)_5Cl]Cl_2}`,
        wide: true,
      },
      {
        name: "Tetracarbonylnickel(0)",
        tex: String.raw`\mathrm{[Ni(CO)_4]}`,
        wide: true,
      },
      {
        name: "Tris(ethane-1,2-diamine)cobalt(III) sulphate",
        tex: String.raw`\mathrm{[Co(en)_3]_2(SO_4)_3}`,
        wide: true,
      },
      {
        name: "Potassium trioxalatoaluminate(III)",
        tex: String.raw`\mathrm{K_3[Al(C_2O_4)_3]}`,
        wide: true,
      },
      {
        name: "Potassium tetrachloridopalladate(II)",
        tex: String.raw`\mathrm{K_2[PdCl_4]}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ligands by Denticity",
    icon: "octa",
    doodle: "grab!",
    formulas: [
      {
        name: "Monodentate (1)",
        tex: String.raw`\mathrm{H_2O,\ NH_3,\ CO,\ Cl^-,\ CN^-}`,
        wide: true,
      },
      {
        name: "Bidentate (2)",
        tex: String.raw`\mathrm{en,\ C_2O_4^{2-},\ gly^-}`,
        wide: true,
      },
      {
        name: "Hexadentate (6)",
        tex: String.raw`\mathrm{EDTA^{4-}}`,
        wide: true,
      },
      {
        name: "Ambidentate (either end)",
        tex: String.raw`\mathrm{NO_2^-/ONO^-,\ \ SCN^-/NCS^-}`,
        wide: true,
      },
      {
        name: "Example: CN with 3 oxalate",
        tex: String.raw`3\times2=6`,
      },
    ],
  },
  {
    title: "Structural Isomers",
    icon: "bottles",
    doodle: "swap",
    formulas: [
      {
        name: "Ionisation",
        tex: String.raw`\mathrm{[Co(NH_3)_5SO_4]Br,\ \ [Co(NH_3)_5Br]SO_4}`,
        wide: true,
      },
      {
        name: "Linkage",
        tex: String.raw`\mathrm{[Co(NH_3)_5(NO_2)]Cl_2,\ [Co(NH_3)_5(ONO)]Cl_2}`,
        wide: true,
      },
      {
        name: "Coordination",
        tex: String.raw`\mathrm{[Co(NH_3)_6][Cr(CN)_6],\ [Cr(NH_3)_6][Co(CN)_6]}`,
        wide: true,
      },
      {
        name: "Solvate (hydrate)",
        tex: String.raw`\mathrm{[Cr(H_2O)_6]Cl_3,\ [Cr(H_2O)_5Cl]Cl_2\cdot H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Stereoisomers",
    icon: "mirror",
    doodle: "L and R",
    formulas: [
      {
        name: "cis and trans (square planar)",
        tex: String.raw`Ma_2b_2,\ \ M(AB)_2`,
      },
      {
        name: "cis–trans: square planar",
        tex: String.raw`\mathrm{[Pt(NH_3)_2Cl_2]}`,
      },
      {
        name: "cis and trans (octahedral)",
        tex: String.raw`Ma_4b_2,\ \ M(AA)_2b_2`,
      },
      {
        name: "cis–trans: octahedral",
        tex: String.raw`\mathrm{[Co(NH_3)_4Cl_2]^+}`,
      },
      {
        name: "fac and mer",
        tex: String.raw`Ma_3b_3`,
      },
      {
        name: "Optical (d and l)",
        tex: String.raw`M(AA)_3,\ \ cis\text{-}M(AA)_2b_2`,
      },
      {
        name: "Optical example",
        tex: String.raw`\mathrm{[Co(en)_3]^{3+}}`,
      },
    ],
  },
  {
    title: "Hybridisation & Shape",
    icon: "tetra",
    doodle: "shape",
    formulas: [
      {
        name: "CN 2: linear",
        tex: String.raw`sp`,
      },
      {
        name: "CN 4: tetrahedral",
        tex: String.raw`sp^3`,
      },
      {
        name: "CN 4: square planar",
        tex: String.raw`dsp^2`,
      },
      {
        name: "CN 5: trigonal bipyramidal",
        tex: String.raw`sp^3d,\ dsp^3`,
      },
      {
        name: "CN 6: octahedral, inner",
        tex: String.raw`d^2sp^3`,
      },
      {
        name: "CN 6: octahedral, outer",
        tex: String.raw`sp^3d^2`,
      },
    ],
  },
  {
    title: "Valence Bond Examples",
    icon: "bars",
    doodle: "pair up",
    formulas: [
      {
        name: "[NiCl₄]²⁻: paramagnetic",
        tex: String.raw`sp^3,\ n=2`,
      },
      {
        name: "[Ni(CN)₄]²⁻: diamagnetic",
        tex: String.raw`dsp^2,\ n=0`,
      },
      {
        name: "[Co(NH₃)₆]³⁺: diamagnetic",
        tex: String.raw`d^2sp^3,\ n=0`,
      },
      {
        name: "[CoF₆]³⁻: paramagnetic",
        tex: String.raw`sp^3d^2,\ n=4`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`\mu=\sqrt{n(n+2)}\ \mathrm{BM}`,
      },
      {
        name: "n = 1, 2, 3, 4, 5",
        tex: String.raw`1.73,\ 2.83,\ 3.87,\ 4.90,\ 5.92`,
        wide: true,
      },
    ],
  },
  {
    title: "Octahedral Splitting",
    icon: "split",
    doodle: "six",
    formulas: [
      {
        name: "CFSE",
        tex: String.raw`[-0.4\,n(t_{2g})+0.6\,n(e_g)]\,\Delta_o`,
        wide: true,
      },
      {
        name: "In Dq",
        tex: String.raw`[-4\,n(t_{2g})+6\,n(e_g)]\,Dq`,
        wide: true,
      },
      {
        name: "Lower set",
        tex: String.raw`t_{2g}=-\tfrac25\Delta_o`,
      },
      {
        name: "Upper set",
        tex: String.raw`e_g=+\tfrac35\Delta_o`,
      },
      {
        name: "Weak ligand, high spin",
        tex: String.raw`\Delta_o<P`,
      },
      {
        name: "Strong ligand, low spin",
        tex: String.raw`\Delta_o>P`,
      },
    ],
  },
  {
    title: "Tetrahedral Splitting",
    icon: "split",
    doodle: "four",
    formulas: [
      {
        name: "CFSE",
        tex: String.raw`[-0.6\,n(e)+0.4\,n(t_2)]\,\Delta_t`,
        wide: true,
      },
      {
        name: "In Dq",
        tex: String.raw`[-6\,n(e)+4\,n(t_2)]\,Dq`,
        wide: true,
      },
      {
        name: "Lower set",
        tex: String.raw`e=-\tfrac35\Delta_t`,
      },
      {
        name: "Upper set",
        tex: String.raw`t_2=+\tfrac25\Delta_t`,
      },
      {
        name: "Compared with octahedral",
        tex: String.raw`\Delta_t=\tfrac49\Delta_o`,
      },
      {
        name: "So always",
        tex: String.raw`\text{high spin}`,
      },
    ],
  },
  {
    title: "Ligand Strength & Colour",
    icon: "rainbow",
    doodle: "colour!",
    formulas: [
      {
        name: "Spectrochemical series",
        tex: String.raw`\begin{aligned}&\mathrm{I^-<Br^-<SCN^-<Cl^-<S^{2-}<F^-<OH^-}\\&\mathrm{<C_2O_4^{2-}<H_2O<NCS^-<EDTA^{4-}}\\&\mathrm{<NH_3<en<CN^-<CO}\end{aligned}`,
        wide: true,
      },
      {
        name: "Speed of light",
        tex: String.raw`c=\lambda\nu`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{c}{\lambda}`,
      },
      {
        name: "Energy absorbed",
        tex: String.raw`\Delta_o=h\nu=\dfrac{hc}{\lambda}`,
      },
      {
        name: "Absorbs, shows",
        tex: String.raw`\text{yellow-green},\ \text{violet}`,
      },
    ],
  },
  {
    title: "Stability Constants",
    icon: "steps",
    doodle: "step up",
    formulas: [
      {
        name: "Step 1",
        tex: String.raw`K_1=\dfrac{[ML]}{[M][L]}`,
      },
      {
        name: "Step 2",
        tex: String.raw`K_2=\dfrac{[ML_2]}{[ML][L]}`,
      },
      {
        name: "Step 3",
        tex: String.raw`K_3=\dfrac{[ML_3]}{[ML_2][L]}`,
      },
      {
        name: "Step 4",
        tex: String.raw`K_4=\dfrac{[ML_4]}{[ML_3][L]}`,
      },
      {
        name: "Overall constant",
        tex: String.raw`\beta_4=K_1K_2K_3K_4=\dfrac{[ML_4]}{[M][L]^4}`,
        wide: true,
      },
      {
        name: "For n steps",
        tex: String.raw`\beta_n=K_1K_2\cdots K_n`,
      },
      {
        name: "Instability constant",
        tex: String.raw`K_{inst}=\dfrac{1}{\beta_n}`,
      },
      {
        name: "Usual order",
        tex: String.raw`K_1>K_2>K_3>K_4`,
      },
    ],
  },
  {
    title: "Metal Carbonyls",
    icon: "collide",
    doodle: "both ways",
    formulas: [
      {
        name: "Tetrahedral",
        tex: String.raw`\mathrm{[Ni(CO)_4]}`,
      },
      {
        name: "Trigonal bipyramidal",
        tex: String.raw`\mathrm{[Fe(CO)_5]}`,
      },
      {
        name: "Octahedral",
        tex: String.raw`\mathrm{[Cr(CO)_6]}`,
      },
      {
        name: "Two metal atoms",
        tex: String.raw`\mathrm{Mn_2(CO)_{10},\ Co_2(CO)_8}`,
      },
      {
        name: "Synergic bond",
        tex: String.raw`\sigma:\ \mathrm{CO\to M}\qquad \pi:\ \mathrm{M\to CO}`,
        wide: true,
      },
      {
        name: "Mond process",
        tex: String.raw`\mathrm{Ni+4CO\to[Ni(CO)_4]\to Ni+4CO}`,
        wide: true,
      },
    ],
  },
  {
    title: "Complexes in Use",
    icon: "drop",
    doodle: "life",
    formulas: [
      {
        name: "Blood (haemoglobin)",
        tex: String.raw`\mathrm{Fe^{2+}}`,
      },
      {
        name: "Leaves (chlorophyll)",
        tex: String.raw`\mathrm{Mg^{2+}}`,
      },
      {
        name: "Vitamin B₁₂",
        tex: String.raw`\mathrm{Co}`,
      },
      {
        name: "Cancer drug (cisplatin)",
        tex: String.raw`\mathrm{cis\text{-}[Pt(NH_3)_2Cl_2]}`,
      },
      {
        name: "Gold extraction",
        tex: String.raw`\mathrm{[Au(CN)_2]^-}`,
      },
      {
        name: "Water hardness, lead poisoning",
        tex: String.raw`\mathrm{EDTA}`,
      },
      {
        name: "Test for nickel (red)",
        tex: String.raw`\mathrm{[Ni(DMG)_2]}`,
      },
    ],
  },
];
