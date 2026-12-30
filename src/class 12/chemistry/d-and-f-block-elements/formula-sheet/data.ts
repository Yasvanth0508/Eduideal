import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Electronic Configurations",
    icon: "shells",
    doodle: "fill up",
    formulas: [
      {
        name: "d-block (general)",
        tex: String.raw`(n-1)d^{1-10}\,ns^{0-2}`,
      },
      {
        name: "Chromium",
        tex: String.raw`[Ar]\,3d^5\,4s^1`,
      },
      {
        name: "Copper",
        tex: String.raw`[Ar]\,3d^{10}\,4s^1`,
      },
      {
        name: "Palladium",
        tex: String.raw`[Kr]\,4d^{10}\,5s^0`,
      },
      {
        name: "Lanthanoids",
        tex: String.raw`[Xe]\,4f^{0-14}\,5d^{0-1}\,6s^2`,
      },
      {
        name: "Actinoids",
        tex: String.raw`[Rn]\,5f^{0-14}\,6d^{0-2}\,7s^2`,
      },
      {
        name: "Not transition metals",
        tex: String.raw`Zn,\ Cd,\ Hg:\ (n-1)d^{10}\,ns^2`,
        wide: true,
      },
    ],
  },
  {
    title: "Effective Nuclear Charge",
    icon: "atomring",
    doodle: "pull!",
    formulas: [
      {
        name: "Effective charge",
        tex: String.raw`Z_{eff}=Z-\sigma`,
      },
      {
        name: "Shielding constant",
        tex: String.raw`\sigma=Z-Z_{eff}`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=Z_{eff}+\sigma`,
      },
      {
        name: "Radius and I.E.",
        tex: String.raw`\text{radius}\propto\dfrac{1}{\text{I.E.}}`,
      },
      {
        name: "Lanthanoid contraction",
        tex: String.raw`r(4d)\approx r(5d)`,
      },
    ],
  },
  {
    title: "Magnetic Moment",
    icon: "magnet",
    doodle: "attract!",
    formulas: [
      {
        name: "From unpaired electrons n",
        tex: String.raw`\mu=\sqrt{n(n+2)}\ \mathrm{BM}`,
      },
      {
        name: "From total spin S",
        tex: String.raw`\mu=\sqrt{4S(S+1)}\ \mathrm{BM}`,
      },
      {
        name: "Total spin",
        tex: String.raw`S=\dfrac{n}{2}`,
      },
      {
        name: "Bohr magneton",
        tex: String.raw`1\ \mathrm{BM}=9.27\times10^{-24}\ \mathrm{A\,m^2}`,
        wide: true,
      },
      {
        name: "n = 1, 2, 3",
        tex: String.raw`\mu=1.73,\ 2.83,\ 3.87`,
      },
      {
        name: "n = 4, 5",
        tex: String.raw`\mu=4.90,\ 5.92`,
      },
    ],
  },
  {
    title: "Electrode Potential Cycle",
    icon: "cycle",
    doodle: "add up",
    formulas: [
      {
        name: "Total enthalpy",
        tex: String.raw`\Delta_rH=\Delta_{sub}H+IE+\Delta_{hyd}H`,
        wide: true,
      },
      {
        name: "Sublimation",
        tex: String.raw`\Delta_{sub}H=\Delta_rH-IE-\Delta_{hyd}H`,
        wide: true,
      },
      {
        name: "Ionisation",
        tex: String.raw`IE=\Delta_rH-\Delta_{sub}H-\Delta_{hyd}H`,
        wide: true,
      },
      {
        name: "Hydration",
        tex: String.raw`\Delta_{hyd}H=\Delta_rH-\Delta_{sub}H-IE`,
        wide: true,
      },
      {
        name: "Gibbs energy and E°",
        tex: String.raw`\Delta_rG^{\circ}=-nFE^{\circ}`,
      },
    ],
  },
  {
    title: "Standard Potentials (V)",
    icon: "meter",
    doodle: "volts",
    formulas: [
      {
        name: "Cu²⁺ / Cu",
        tex: String.raw`E^{\circ}=+0.34`,
      },
      {
        name: "Fe³⁺ / Fe²⁺",
        tex: String.raw`E^{\circ}=+0.77`,
      },
      {
        name: "Mn³⁺ / Mn²⁺",
        tex: String.raw`E^{\circ}=+1.57`,
      },
      {
        name: "Co³⁺ / Co²⁺",
        tex: String.raw`E^{\circ}=+1.97`,
      },
      {
        name: "Cr³⁺ / Cr²⁺",
        tex: String.raw`E^{\circ}=-0.41`,
      },
      {
        name: "V³⁺ / V²⁺",
        tex: String.raw`E^{\circ}=-0.26`,
      },
      {
        name: "Ce⁴⁺ / Ce³⁺",
        tex: String.raw`E^{\circ}=+1.74`,
      },
      {
        name: "Rule",
        tex: String.raw`E^{\circ}>0:\ \mathrm{M^{2+}}\ \text{more stable}`,
        wide: true,
      },
    ],
  },
  {
    title: "Melting Point & Atomisation",
    icon: "thermometer",
    doodle: "melt!",
    formulas: [
      {
        name: "Metallic bonding",
        tex: String.raw`\text{strength}\propto\text{unpaired }d\ \text{electrons}`,
        wide: true,
      },
      {
        name: "Atomisation",
        tex: String.raw`\text{strong bonds}\Rightarrow\Delta_aH^{\circ}\uparrow,\ \text{M.P.}\uparrow`,
        wide: true,
      },
      {
        name: "Highest (3d, 4d, 5d)",
        tex: String.raw`Cr,\ Mo,\ W`,
      },
      {
        name: "Sudden fall",
        tex: String.raw`Mn,\ Tc:\ d^5s^2`,
      },
      {
        name: "Lowest",
        tex: String.raw`Zn,\ Cd,\ Hg:\ \text{no unpaired }e^-`,
        wide: true,
      },
    ],
  },
  {
    title: "Stability of Ions",
    icon: "ions",
    doodle: "swap",
    formulas: [
      {
        name: "Cu⁺ in water",
        tex: String.raw`\mathrm{2Cu^+\to Cu^{2+}+Cu}`,
        wide: true,
      },
      {
        name: "Cu²⁺ with iodide",
        tex: String.raw`\mathrm{2Cu^{2+}+4I^-\to Cu_2I_2+I_2}`,
        wide: true,
      },
      {
        name: "Metal with acid",
        tex: String.raw`\mathrm{Zn+H_2SO_4\to ZnSO_4+H_2}`,
        wide: true,
      },
      {
        name: "Copper with dilute acid",
        tex: String.raw`\text{no }\mathrm{H_2}\text{, because }E^{\circ}>0`,
        wide: true,
      },
      {
        name: "Half-filled and stable",
        tex: String.raw`\mathrm{Mn^{2+}},\ \mathrm{Fe^{3+}}:\ 3d^5`,
        wide: true,
      },
    ],
  },
  {
    title: "Catalysts in Industry",
    icon: "factory",
    doodle: "faster!",
    formulas: [
      {
        name: "Haber process",
        tex: String.raw`\mathrm{N_2+3H_2}\xrightarrow{\mathrm{Fe,\ Mo}}\mathrm{2NH_3}`,
        wide: true,
      },
      {
        name: "Contact process",
        tex: String.raw`\mathrm{2SO_2+O_2}\xrightarrow{\mathrm{V_2O_5}}\mathrm{2SO_3}`,
        wide: true,
      },
      {
        name: "Contact: step 1",
        tex: String.raw`\mathrm{SO_2+V_2O_5\to SO_3+V_2O_4}`,
        wide: true,
      },
      {
        name: "Contact: step 2",
        tex: String.raw`\mathrm{2V_2O_4+O_2\to 2V_2O_5}`,
        wide: true,
      },
      {
        name: "Oleum to acid",
        tex: String.raw`\mathrm{H_2S_2O_7+H_2O\to 2H_2SO_4}`,
        wide: true,
      },
      {
        name: "Ostwald process",
        tex: String.raw`\mathrm{4NH_3+5O_2}\xrightarrow{\mathrm{Pt}}\mathrm{4NO+6H_2O}`,
        wide: true,
      },
      {
        name: "Ostwald: to nitric acid",
        tex: String.raw`\mathrm{4NO_2+2H_2O+O_2\to 4HNO_3}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Permanganate",
    icon: "crystals",
    doodle: "purple",
    formulas: [
      {
        name: "From pyrolusite (green K₂MnO₄)",
        tex: String.raw`\begin{aligned}&\mathrm{2MnO_2+4KOH+O_2}\\&\to\mathrm{2K_2MnO_4+2H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Electrolysis (at the anode)",
        tex: String.raw`\mathrm{MnO_4^{2-}\to MnO_4^-+e^-}`,
        wide: true,
      },
      {
        name: "With chlorine",
        tex: String.raw`\begin{aligned}&\mathrm{2K_2MnO_4+Cl_2}\\&\to\mathrm{2KMnO_4+2KCl}\end{aligned}`,
        wide: true,
      },
      {
        name: "With ozone",
        tex: String.raw`\begin{aligned}&\mathrm{2K_2MnO_4+O_3+H_2O}\\&\to\mathrm{2KMnO_4+2KOH+O_2}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Permanganate as Oxidiser",
    icon: "peroxide",
    doodle: "O-O-O!",
    formulas: [
      {
        name: "In acid",
        tex: String.raw`\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}`,
        wide: true,
      },
      {
        name: "In acid, full equation",
        tex: String.raw`\begin{aligned}&\mathrm{2KMnO_4+3H_2SO_4}\\&\to\mathrm{K_2SO_4+2MnSO_4+3H_2O+5[O]}\end{aligned}`,
        wide: true,
      },
      {
        name: "In neutral solution",
        tex: String.raw`\begin{aligned}&\mathrm{2KMnO_4+H_2O}\\&\to\mathrm{2KOH+2MnO_2+3[O]}\end{aligned}`,
        wide: true,
      },
      {
        name: "In alkali",
        tex: String.raw`\begin{aligned}&\mathrm{2KMnO_4+2KOH}\\&\to\mathrm{2K_2MnO_4+H_2O+[O]}\end{aligned}`,
        wide: true,
      },
      {
        name: "On heating",
        tex: String.raw`\mathrm{2KMnO_4\to K_2MnO_4+MnO_2+O_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Making Dichromate",
    icon: "crystals",
    doodle: "orange",
    formulas: [
      {
        name: "From chromite ore",
        tex: String.raw`\begin{aligned}&\mathrm{4FeCr_2O_4+16NaOH+7O_2}\\&\to\mathrm{8Na_2CrO_4+2Fe_2O_3+8H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "Chromate to dichromate",
        tex: String.raw`\begin{aligned}&\mathrm{2Na_2CrO_4+H_2SO_4}\\&\to\mathrm{Na_2Cr_2O_7+Na_2SO_4+H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "To the potassium salt",
        tex: String.raw`\begin{aligned}&\mathrm{Na_2Cr_2O_7+2KCl}\\&\to\mathrm{K_2Cr_2O_7+2NaCl}\end{aligned}`,
        wide: true,
      },
      {
        name: "Yellow ⇌ orange",
        tex: String.raw`\mathrm{2CrO_4^{2-}+2H^+\rightleftharpoons Cr_2O_7^{2-}+H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Reactions of Dichromate",
    icon: "volumetric",
    doodle: "test it",
    formulas: [
      {
        name: "Oxidiser in acid",
        tex: String.raw`\begin{aligned}&\mathrm{Cr_2O_7^{2-}+14H^++6e^-}\\&\to\mathrm{2Cr^{3+}+7H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "On heating",
        tex: String.raw`\begin{aligned}&\mathrm{4K_2Cr_2O_7}\\&\to\mathrm{4K_2CrO_4+2Cr_2O_3+3O_2}\end{aligned}`,
        wide: true,
      },
      {
        name: "Chromyl chloride test",
        tex: String.raw`\begin{aligned}&\mathrm{K_2Cr_2O_7+4NaCl+6H_2SO_4}\\&\to\mathrm{2CrO_2Cl_2+2KHSO_4+4NaHSO_4+3H_2O}\end{aligned}`,
        wide: true,
      },
      {
        name: "With H₂O₂ (deep blue CrO₅)",
        tex: String.raw`\begin{aligned}&\mathrm{Cr_2O_7^{2-}+4H_2O_2+2H^+}\\&\to\mathrm{2CrO_5+5H_2O}\end{aligned}`,
        wide: true,
      },
    ],
  },
  {
    title: "Nature of Oxides",
    icon: "balance",
    doodle: "acidic",
    formulas: [
      {
        name: "Low state → high state",
        tex: String.raw`\text{basic}\to\text{amphoteric}\to\text{acidic}`,
        wide: true,
      },
      {
        name: "Chromium",
        tex: String.raw`\mathrm{CrO\ \to\ Cr_2O_3\ \to\ CrO_3}`,
        wide: true,
      },
      {
        name: "Vanadium",
        tex: String.raw`\mathrm{V_2O_3\ \to\ V_2O_4\ \to\ V_2O_5}`,
        wide: true,
      },
      {
        name: "Manganese",
        tex: String.raw`\mathrm{MnO\ \to\ MnO_2\ \to\ Mn_2O_7}`,
        wide: true,
      },
    ],
  },
  {
    title: "Alloys & Interstitials",
    icon: "ingot",
    doodle: "tough",
    formulas: [
      {
        name: "Brass",
        tex: String.raw`\mathrm{Cu+Zn}`,
      },
      {
        name: "Bronze",
        tex: String.raw`\mathrm{Cu+Sn}`,
      },
      {
        name: "Interstitial compounds",
        tex: String.raw`\mathrm{TiH_{1.7},\ Fe_3H,\ Mn_4N}`,
      },
      {
        name: "Trapped atoms",
        tex: String.raw`\mathrm{H,\ B,\ C,\ N}`,
      },
      {
        name: "Rule for alloys",
        tex: String.raw`\text{radii within }15\%`,
      },
    ],
  },
  {
    title: "Reactions of Lanthanoids",
    icon: "atomring",
    doodle: "Ln",
    formulas: [
      {
        name: "With water",
        tex: String.raw`\mathrm{2Ln+6H_2O\to 2Ln(OH)_3+3H_2}`,
        wide: true,
      },
      {
        name: "With acid",
        tex: String.raw`\mathrm{2Ln+6H^+\to 2Ln^{3+}+3H_2}`,
        wide: true,
      },
      {
        name: "With oxygen",
        tex: String.raw`\mathrm{4Ln+3O_2\to 2Ln_2O_3}`,
        wide: true,
      },
      {
        name: "With halogen",
        tex: String.raw`\mathrm{2Ln+3X_2\to 2LnX_3}`,
        wide: true,
      },
      {
        name: "With sulphur",
        tex: String.raw`\mathrm{2Ln+3S\to Ln_2S_3}`,
      },
      {
        name: "With nitrogen",
        tex: String.raw`\mathrm{2Ln+N_2\to 2LnN}`,
      },
      {
        name: "With carbon",
        tex: String.raw`\mathrm{Ln+2C\to LnC_2}`,
      },
    ],
  },
  {
    title: "Oxidation States",
    icon: "ladder",
    doodle: "+7 !",
    formulas: [
      {
        name: "Common state",
        tex: String.raw`+2\ (\text{loss of }ns^2)`,
      },
      {
        name: "Highest (up to Mn)",
        tex: String.raw`s+d\ \text{electrons}`,
      },
      {
        name: "Scandium, zinc",
        tex: String.raw`\mathrm{Sc^{3+},\ Zn^{2+}\ only}`,
      },
      {
        name: "Manganese",
        tex: String.raw`+2\ \text{to}\ +7`,
      },
      {
        name: "Osmium, ruthenium",
        tex: String.raw`+8`,
      },
      {
        name: "Lanthanoids",
        tex: String.raw`+3\ (\text{also }+2,\,+4)`,
      },
      {
        name: "Actinoids",
        tex: String.raw`+3\ (\text{up to }+7)`,
      },
    ],
  },
];
