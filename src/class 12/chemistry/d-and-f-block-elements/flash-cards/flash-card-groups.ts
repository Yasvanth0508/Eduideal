import type { FlashCardGroup } from "@/components/flash-cards";

const t = String.raw;

export const flashCardGroups: FlashCardGroup[] = [
  /* ───────────── 1. Position, Classification and Electronic Configuration ───────────── */
  {
    slug: "position-classification-and-electronic-configuration",
    title: "Position, Classification and Electronic Configuration",
    description:
      "d-block & f-block position, transition vs pseudo-transition elements, and configuration exceptions.",
    tone: "sky",
    cards: [
      {
        id: "df-1-1",
        title: "The d-Block & Four Transition Series",
        intro:
          "Elements of **groups 3–12** where the differentiating electron enters the $(n-1)d$ orbital.",
        points: [
          "Bridge the highly electropositive **s-block** and electronegative **p-block**.",
          t`Valence shell ($ns$) stays constant across a series while $(n-1)d$ fills.`,
          t`**3d series** ($n=4$): Sc (21) to Zn (30). **4d series** ($n=5$): Y (39) to Cd (48).`,
          t`**5d series** ($n=6$): La (57), Hf (72) to Hg (80). **6d series** ($n=7$): Ac (89), Rf (104) to Cn (112).`,
        ],
        remember: [
          "Characteristic properties: variable oxidation states, catalytic activity, coloured ions and paramagnetism.",
        ],
      },
      {
        id: "df-1-2",
        title: "Transition vs Pseudo-Transition Elements",
        intro:
          "A **transition element** has a partially filled $d$-subshell in its ground state or any common oxidation state.",
        points: [
          t`**Sc** is a transition element (ground state $3d^1$). **Cu** is a transition element ($\mathrm{Cu^{2+}}$ is $3d^9$).`,
          t`**Ca** is not a transition element (no $d$-electrons in any state).`,
          t`**Zn, Cd, Hg (and Cn)** are $d^{10}$ in both ground state and common $+2$ state, so they are **pseudo-transition** elements.`,
        ],
        remember: [
          "All transition elements are d-block, but not all d-block elements are transition elements.",
        ],
      },
      {
        id: "df-1-3",
        title: "The f-Block (Inner Transition Elements)",
        intro:
          "Elements in which the differentiating electron enters the **$(n-2)f$** orbital, placed separately at the bottom.",
        points: [
          "**Lanthanoids (4f series, period 6)**: Ce (58) to Lu (71), 14 elements after La.",
          "**Actinoids (5f series, period 7)**: Th (90) to Lr (103), 14 elements after Ac.",
        ],
        remember: [
          t`General $f$-block configuration: $(n-2)f^{1\text{–}14}\,(n-1)d^{0\text{–}1}\,ns^2$.`,
        ],
      },
      {
        id: "df-1-4",
        title: "Electronic Configuration & Exceptions",
        intro:
          t`General $d$-block configuration is **$(n-1)d^{1\text{–}10}\,ns^{1\text{–}2}$**; the $ns$–$(n-1)d$ energy gap is very small.`,
        points: [
          t`**3d exceptions**: $\mathrm{Cr} = [\mathrm{Ar}]\,3d^5\,4s^1$ (half-filled) and $\mathrm{Cu} = [\mathrm{Ar}]\,3d^{10}\,4s^1$ (fully filled).`,
          t`**4d exceptions**: Nb ($4d^4\,5s^1$), Mo ($4d^5\,5s^1$), Ru, Rh, Ag ($5s^1$), and **Pd ($4d^{10}\,5s^0$)**.`,
          t`**5d exceptions**: Pt ($5d^9\,6s^1$), Au ($5d^{10}\,6s^1$).`,
          t`Ions lose **$ns$ electrons first**, then $(n-1)d$: $\mathrm{Cr^{3+}} = 3d^3$, $\mathrm{Cu^+} = 3d^{10}$, $\mathrm{Co^{2+}} = 3d^7$, $\mathrm{Mn^{2+}} = 3d^5$.`,
        ],
        remember: [
          "Extra stability of half-filled ($d^5$) and fully filled ($d^{10}$) subshells drives the exceptions.",
        ],
      },
    ],
  },

  /* ───────────── 2. Physical Properties and Periodic Trends ───────────── */
  {
    slug: "physical-properties-and-periodic-trends",
    title: "Physical Properties and Periodic Trends",
    description:
      "Metallic character, melting points, enthalpy of atomisation, density, atomic/ionic radii and ionisation enthalpy.",
    tone: "emerald",
    cards: [
      {
        id: "df-2-1",
        title: "Metallic Character & Hardness",
        intro:
          "Transition metals have high tensile strength, ductility, malleability, conductivity and hcp/ccp/bcc lattices.",
        points: [
          "Both $(n-1)d$ and $ns$ electrons take part in metallic bonding, making them much harder than alkali metals.",
          "More unpaired $d$-electrons → stronger metallic bonding: **Cr, Mo, W** are the hardest.",
          "**Zn, Cd, Hg, Cn** have no unpaired $d$-electrons, so they are soft (Hg is liquid; exceptions: Zn, Cd, Hg, Mn).",
        ],
        remember: [
          "Unpaired $d$-electrons control metallic bond strength and hardness.",
        ],
      },
      {
        id: "df-2-2",
        title: "Melting Points & Enthalpy of Atomisation",
        intro:
          "Both peak in the middle of each series (**Cr, Mo, W**) where unpaired $d$-electrons are maximum.",
        points: [
          "**Sudden m.p. dip at Mn, Tc, Re**: Mn has a stable half-filled $d^5$ shell, so electrons are held tightly and metallic bonding is weak.",
          "**Tungsten (W)** has the highest m.p. in the d-block (used in bulb filaments).",
          t`**Enthalpy of atomisation**: **Zn** has the lowest in 3d ($126\ \mathrm{kJ\,mol^{-1}}$) since $d^{10}$ electrons do not bond; 4d/5d > 3d due to more exposed orbitals and M–M bonding.`,
        ],
        remember: [
          "Peak at Cr/Mo/W; dip at Mn/Tc/Re; lowest atomisation enthalpy at Zn.",
        ],
      },
      {
        id: "df-2-3",
        title: "Density, Atomic & Ionic Radii",
        intro:
          "Density rises from **Ti to Cu** as atomic volume falls and atomic mass increases.",
        points: [
          t`**Across a series**: radius decreases Sc→Mn (rising $Z_{\mathrm{eff}}$, poor $d$-screening), stays nearly constant Fe–Co–Ni (screening balances $Z_{\mathrm{eff}}$), and rises slightly Cu→Zn ($d^{10}$ screening).`,
          t`**Down a group**: 3d < 4d, then **4d ≈ 5d** ($\mathrm{Zr \approx Hf}$) due to **lanthanoid contraction** (poor $4f$ shielding).`,
          t`**Ionic radius**: decreases as positive charge increases ($\mathrm{Fe^{2+} > Fe^{3+}}$).`,
        ],
        remember: [
          "4d ≈ 5d radii (e.g. Zr ≈ Hf) is a classic exam question on lanthanoid contraction.",
        ],
      },
      {
        id: "df-2-4",
        title: "Ionisation Enthalpy Trends",
        intro:
          "Ionisation enthalpy rises slowly and irregularly across a series due to **exchange energy** and $ns$–$(n-1)d$ reorganisation.",
        points: [
          t`**$\mathrm{IE_3}$ of Mn** is exceptionally high: removing an electron from $\mathrm{Mn^{2+}}\ (d^5)$ breaks the half-filled shell.`,
          "**Cu and Zn** have high IE because they have stable $d^{10}$ configurations.",
          t`**5d metals** have much higher IE than 3d/4d (poor $4f$ shielding → high $Z_{\mathrm{eff}}$), so 4d/5d metals rarely form simple cations.`,
        ],
        remember: [
          t`High $\mathrm{IE_3}$ makes $\mathrm{Mn^{2+}}$ resistant to oxidation to $\mathrm{Mn^{3+}}$.`,
        ],
      },
    ],
  },

  /* ───────────── 3. Oxidation States and Disproportionation ───────────── */
  {
    slug: "oxidation-states-and-disproportionation",
    title: "Oxidation States and Disproportionation",
    description:
      "Variable oxidation states, Fajan's rule, oxygen vs fluorine, and disproportionation of Cu⁺ and Mn³⁺.",
    tone: "violet",
    cards: [
      {
        id: "df-3-1",
        title: "Variable Oxidation States in 3d Series",
        intro:
          "Small $ns$–$(n-1)d$ energy gap lets both sets of electrons participate in bonding.",
        points: [
          "Transition metal states differ by **unity** ($+2, +3$), whereas p-block states differ by **two** (inert pair effect).",
          "**Sc** shows $+3$ only. States increase up to **Mn ($+2$ to $+7$)**, then fall to **Zn ($+2$ only)**.",
          "**+2** is common (loss of $4s^2$), except $\\mathrm{Sc^{3+}}$ (Ar core). **Os and Ru** reach **+8** in 4d/5d.",
        ],
        remember: [
          "Higher oxidation states are more stable down the group (4d/5d > 3d).",
        ],
      },
      {
        id: "df-3-2",
        title: "Fajan's Rule: Ionic vs Covalent Character",
        intro:
          "Oxidation state governs whether a transition metal compound is predominantly ionic or covalent.",
        points: [
          t`**Low oxidation state → Ionic**: e.g. $\mathrm{MnCl_2}$.`,
          t`**High oxidation state → Covalent**: e.g. $\mathrm{KMnO_4}$, $\mathrm{K_2Cr_2O_7}$.`,
          t`At $+3$ and above, $(n-1)d$ electrons participate in bonding and are held tightly, favouring electron sharing (covalency).`,
        ],
        remember: [
          "Higher positive charge → greater polarising power → more covalent character.",
        ],
      },
      {
        id: "df-3-3",
        title: "Oxygen vs Fluorine for High Oxidation States",
        intro:
          t`Mn reaches **+7** with oxygen ($\mathrm{MnO_4^-}$, $\mathrm{Mn_2O_7}$) but only **+4** with fluorine ($\mathrm{MnF_4}$).`,
        points: [
          t`**Reason**: oxygen forms multiple bonds ($p\pi\text{–}d\pi$) to stabilise high states; fluorine forms only single bonds.`,
          t`High fluorides ($\mathrm{VF_5, CrF_6, CoF_3}$) are stabilised by high lattice or bond enthalpy.`,
          {
            text: t`$\mathrm{CuI_2}$ does not exist; $\mathrm{Cu^{2+}}$ oxidises $\mathrm{I^-}$:`,
            formula: t`\mathrm{2\,Cu^{2+} + 4\,I^- \longrightarrow Cu_2I_2 + I_2}`,
          },
        ],
        remember: [
          "Multiple $p\\pi\\text{–}d\\pi$ bonding makes oxygen superior to fluorine at stabilising highest states.",
        ],
      },
      {
        id: "df-3-4",
        title: "Disproportionation & Instability of Cu⁺",
        intro:
          "Disproportionation is when the same species is simultaneously oxidised and reduced.",
        points: [
          {
            text: t`$\mathrm{Cu^+}$ disproportionates in water:`,
            formula: t`\mathrm{2\,Cu^+(aq) \longrightarrow Cu^{2+}(aq) + Cu(s)}`,
          },
          t`$\mathrm{Cu^{2+}}$ is more stable in water because its much more negative **hydration enthalpy** compensates for $\mathrm{IE_2}$ of Cu.`,
          t`$\mathrm{Mn^{3+}}$ disproportionates to stable $d^5$ $\mathrm{Mn^{2+}}$; $\mathrm{3\,MnO_4^{2-} + 4\,H^+ \to 2\,MnO_4^- + MnO_2 + 2\,H_2O}$.`,
        ],
        remember: [
          t`$\mathrm{FeO_4^{2-}}$ (Fe(VI)) also decomposes to $\mathrm{Fe_2O_3}$ and $\mathrm{O_2}$.`,
        ],
      },
    ],
  },

  /* ───────────── 4. Standard Electrode Potentials and Redox Stability ───────────── */
  {
    slug: "standard-electrode-potentials-and-redox-stability",
    title: "Standard Electrode Potentials and Redox Stability",
    description:
      "Born–Haber cycle for E°, E°(M²⁺/M) and E°(M³⁺/M²⁺) trends, and ion stability.",
    tone: "amber",
    cards: [
      {
        id: "df-4-1",
        title: "Concept of E°(M²⁺/M)",
        intro:
          t`$E^\circ(\mathrm{M^{2+}/M})$ depends on three enthalpy terms in a Born–Haber-type cycle.`,
        points: [
          {
            text: "Net enthalpy change:",
            formula: t`\Delta_{\mathrm{total}}H = \Delta_{\mathrm{atom}}H + (\mathrm{IE_1 + IE_2}) + \Delta_{\mathrm{hyd}}H`,
          },
          t`A **more positive $E^\circ$** means the metal is harder to oxidise and its ion is more easily reduced.`,
        ],
        remember: [
          "Negative $E^\\circ$ → metal is a stronger reducing agent in water.",
        ],
      },
      {
        id: "df-4-2",
        title: "E°(M²⁺/M) Trends & Copper Exception",
        intro:
          t`$E^\circ$ becomes less negative across the 3d series irregularly (Cr $-0.91$, Mn $-1.18$, Fe $-0.44$, Co $-0.28$, Ni $-0.25$, Cu $+0.34\ \mathrm{V}$).`,
        points: [
          t`**Cu is exceptionally positive ($+0.34\ \mathrm{V}$)** because $(\Delta_{\mathrm{atom}}H + \mathrm{IE}) > |\Delta_{\mathrm{hyd}}H|$.`,
          "Cu is the **only 3d metal** that cannot liberate $\\mathrm{H_2}$ from dilute acids.",
          t`**$\mathrm{Mn^{2+}}$ ($d^5$)** and **$\mathrm{Zn^{2+}}$ ($d^{10}$)** have exceptionally negative $E^\circ$ due to half-filled and fully filled stability.`,
        ],
        remember: [
          "Cu cannot displace $\\mathrm{H_2}$ from dilute HCl or $\\mathrm{H_2SO_4}$.",
        ],
      },
      {
        id: "df-4-3",
        title: "E°(M³⁺/M²⁺) & Ion Stability",
        intro:
          t`A **more positive $E^\circ(\mathrm{M^{3+}/M^{2+}})$** means $\mathrm{M^{3+}}$ is **less stable** than $\mathrm{M^{2+}}$.`,
        points: [
          t`$\mathrm{Cr^{3+}/Cr^{2+}} = -0.41\ \mathrm{V}$: $\mathrm{Cr^{3+}}$ ($d^3$, $t_{2g}^3$) is stable, so **$\mathrm{Cr^{2+}}$ is strongly reducing**.`,
          t`$\mathrm{Mn^{3+}/Mn^{2+}} = +1.57\ \mathrm{V}$: $\mathrm{Mn^{3+}}$ ($d^4$) goes to stable $\mathrm{Mn^{2+}}$ ($d^5$), so **$\mathrm{Mn^{3+}}$ is strongly oxidising**.`,
          t`$\mathrm{Fe^{3+}/Fe^{2+}} = +0.77\ \mathrm{V}$ (lower than Mn due to $\mathrm{Fe^{2+}}$ hydration); $\mathrm{Co^{3+}/Co^{2+}} = +1.97\ \mathrm{V}$.`,
        ],
        remember: [
          t`$\mathrm{Sc^{3+}}$ has Ar core; $\mathrm{Zn^{3+}}$ ($d^9$) readily reduces to $d^{10}$ $\mathrm{Zn^{2+}}$.`,
        ],
      },
      {
        id: "df-4-4",
        title: "Key Redox & Ligand Stability Comparisons",
        intro:
          "Important board-exam comparisons of oxidation and complexation stability.",
        points: [
          t`**$\mathrm{Mn^{2+}}$ vs $\mathrm{Fe^{2+}}$**: $\mathrm{Mn^{2+}}$ ($d^5$) resists oxidation; $\mathrm{Fe^{2+}}$ ($d^6$) oxidises easily to $d^5$ $\mathrm{Fe^{3+}}$.`,
          t`**Co(II) in water vs strong ligands**: $\mathrm{Co^{2+}}$ is stable in water, but $[\mathrm{Co(NH_3)_6}]^{2+}$ oxidises in air to $[\mathrm{Co(NH_3)_6}]^{3+}$ because CFSE of $\mathrm{Co(III)}\ d^6\ (t_{2g}^6)$ > $\mathrm{Co(II)}\ d^7$.`,
          t`**Oxidising power of oxoanions**: $\mathrm{VO_2^+ < Cr_2O_7^{2-} < MnO_4^-}$.`,
        ],
        remember: [
          "Strong ligands ($\mathrm{NH_3, CN^-}$) flip Co(II)/Co(III) stability via CFSE.",
        ],
      },
    ],
  },

  /* ───────────── 5. Magnetism, Colour, Complexes, Catalysis, Interstitial Compounds and Alloys ───────────── */
  {
    slug: "magnetism-colour-complexes-catalysis-interstitial-compounds-and-alloys",
    title: "Magnetism, Colour, Complexes, Catalysis & Alloys",
    description:
      "Spin-only magnetic moment, d–d transitions, complexation, industrial catalysts, interstitials and alloys.",
    tone: "rose",
    cards: [
      {
        id: "df-5-1",
        title: "Magnetic Behaviour & Spin-Only Moment",
        intro:
          "Unpaired $(n-1)d$ electrons produce **paramagnetism**; paired electrons give **diamagnetism** ($\mu = 0$).",
        points: [
          {
            text: "Spin-only magnetic moment ($n$ = unpaired electrons):",
            formula: t`\mu = \sqrt{n(n+2)}\ \mathrm{BM} \qquad (1\ \mathrm{BM} = 9.27 \times 10^{-24}\ \mathrm{A\,m^2})`,
          },
          t`$n = 1 \to 1.73$, $2 \to 2.84$, $3 \to 3.87$, $4 \to 4.90$, $5 \to 5.92\ \mathrm{BM}$.`,
          t`**$\mathrm{Mn^{2+}}$ ($d^5$, $n=5$)** has maximum paramagnetism among divalent 3d ions. **Fe, Co, Ni** are ferromagnetic.`,
        ],
        remember: [
          "Shortcut: $\\mu$ is always slightly larger than $n$ (e.g. $n=3 \\Rightarrow 3.87$ BM).",
        ],
      },
      {
        id: "df-5-2",
        title: "Colour & d–d Transitions",
        intro:
          "Ligands split $d$-orbitals ($t_{2g}$ and $e_g$); an electron absorbs visible light to jump from $t_{2g} \\to e_g$.",
        points: [
          "We observe the **complementary colour** of the absorbed light (depends on the ligand).",
          t`**$d^0$ ions** ($\mathrm{Sc^{3+}, Ti^{4+}}$) and **$d^{10}$ ions** ($\mathrm{Zn^{2+}, Cd^{2+}, Cu^+}$) are **colourless**.`,
          t`Aqueous colours: $\mathrm{Ti^{3+}}$ purple, $\mathrm{Cr^{3+}}$ violet, $\mathrm{Mn^{2+}}$ pink, $\mathrm{Fe^{2+}}$ green, $\mathrm{Fe^{3+}}$ yellow, $\mathrm{Ni^{2+}}$ green, $\mathrm{Cu^{2+}}$ blue.`,
        ],
        remember: [
          "No unpaired $d$-electrons ($d^0$ or $d^{10}$) → no $d$–$d$ transition → colourless.",
        ],
      },
      {
        id: "df-5-3",
        title: "Complex Formation & Catalytic Properties",
        intro:
          "Transition metals readily form complexes and act as industrial catalysts.",
        points: [
          "**Complexes (3 reasons)**: small ionic size, high charge density, and vacant $d$-orbitals to accept lone pairs.",
          "**Catalysis (3 reasons)**: variable oxidation states (low-energy intermediates), large surface area/free valencies for adsorption, and complex formation.",
          t`**Examples**: $\mathrm{V_2O_5}$ (Contact process), Fe/Mo (Haber), Pt/Rh (Ostwald), Ni (oil hydrogenation), $\mathrm{PdCl_2}$ (Wacker: ethene → **ethanal**).`,
        ],
        remember: [
          "Wacker process gives ethanal (acetaldehyde), not ethanol.",
        ],
      },
      {
        id: "df-5-4",
        title: "Interstitial Compounds & Alloys",
        intro:
          "Small atoms (**H, B, C, N**) fit into metal lattice voids; similar-sized metals form **alloys**.",
        points: [
          t`**Interstitials** ($\mathrm{TiC, Fe_3H, TiH_{1.7}}$): non-stoichiometric, very hard, higher m.p. than pure metal, retain conductivity, chemically inert.`,
          "**Alloys**: homogeneous solid solutions formed when metallic radii are within **15%** (steel, brass Cu+Zn, bronze Cu+Sn).",
          "**Mischmetal**: ~95% lanthanoids (mainly Ce), ~5% Fe + traces of S, C, Ca, Al (used in lighter flints and bullets).",
        ],
        remember: [
          "15% atomic radius rule governs substitutional alloy formation.",
        ],
      },
    ],
  },

  /* ───────────── 6. Oxides and Oxoanions of Transition Metals ───────────── */
  {
    slug: "oxides-and-oxoanions-of-transition-metals",
    title: "Oxides and Oxoanions of Transition Metals",
    description:
      "Oxide acid–base trends with oxidation state, oxoanions and the chromate–dichromate equilibrium.",
    tone: "orange",
    cards: [
      {
        id: "df-6a-1",
        title: "Acid–Base Trend of Transition Metal Oxides",
        intro:
          "As oxidation number rises, ionic character falls and covalent character rises: **basic → amphoteric → acidic**.",
        points: [
          t`**Mn**: $\mathrm{MnO}$ (basic) > $\mathrm{Mn_3O_4}$ > $\mathrm{Mn_2O_3}$ (amphoteric) > $\mathrm{MnO_2}$ (amphoteric) > $\mathrm{Mn_2O_7}$ (acidic).`,
          t`**Cr**: $\mathrm{CrO}$ (basic), $\mathrm{Cr_2O_3}$ (amphoteric), $\mathrm{CrO_3}$ (acidic).`,
          t`**V**: $\mathrm{V_2O_3}$ (basic), $\mathrm{V_2O_4}$ (amphoteric), $\mathrm{V_2O_5}$ (acidic/amphoteric).`,
        ],
        remember: [
          "Lowest oxides can be oxidised (basic); highest oxides can be reduced (acidic).",
        ],
      },
      {
        id: "df-6a-2",
        title: "Oxoanions & Oxidising Power",
        intro:
          "In oxoanions, transition metals reach an oxidation state equal to their **group number**.",
        points: [
          t`Examples: $\mathrm{VO_4^{3-}}$ (V $+5$), $\mathrm{CrO_4^{2-}}$ / $\mathrm{Cr_2O_7^{2-}}$ (Cr $+6$), $\mathrm{MnO_4^-}$ (Mn $+7$).`,
          {
            text: "Oxidising power increases across the series:",
            formula: t`\mathrm{VO_2^+ < Cr_2O_7^{2-} < MnO_4^-}`,
          },
          t`Acidic oxides dissolve in bases to form oxometallate salts ($\mathrm{KMnO_4, K_2Cr_2O_7, K_2CrO_4}$).`,
        ],
        remember: [
          "Group number = maximum oxidation state in oxoanions (up to Mn $+7$).",
        ],
      },
      {
        id: "df-6a-3",
        title: "Chromate–Dichromate Equilibrium",
        intro:
          "Chromate (yellow) and dichromate (orange) interconvert reversibly with **pH**.",
        points: [
          {
            text: "pH-dependent equilibrium:",
            formula: t`\mathrm{2\,CrO_4^{2-}\ (yellow) + 2\,H^+ \rightleftharpoons Cr_2O_7^{2-}\ (orange) + H_2O}`,
          },
          t`Lowering pH (adding $\mathrm{H^+}$) → **orange dichromate**. Raising pH (adding $\mathrm{OH^-}$) → **yellow chromate**.`,
          t`Structurally, $\mathrm{Cr_2O_7^{2-}}$ has two $\mathrm{CrO_4}$ tetrahedra sharing one corner oxygen atom.`,
        ],
        remember: [
          "Acid → Orange ($\mathrm{Cr_2O_7^{2-}}$); Base → Yellow ($\mathrm{CrO_4^{2-}}$).",
        ],
      },
    ],
  },

  /* ───────────── 7. Potassium Permanganate (KMnO₄) ───────────── */
  {
    slug: "potassium-permanganate",
    title: "Potassium Permanganate (KMnO₄)",
    description:
      "Preparation from pyrolusite, thermal properties, oxidising action in all media and uses.",
    tone: "violet",
    cards: [
      {
        id: "df-7a-1",
        title: "Preparation of KMnO₄ from Pyrolusite (MnO₂)",
        intro:
          "Two-step industrial synthesis via green potassium manganate ($\mathrm{K_2MnO_4}$).",
        points: [
          {
            text: "Step 1 — Fuse $\\mathrm{MnO_2}$ with KOH in air (or $\\mathrm{KNO_3}$):",
            formula: t`\mathrm{2\,MnO_2 + 4\,KOH + O_2 \longrightarrow 2\,K_2MnO_4\ (green) + 2\,H_2O}`,
          },
          t`**Step 2** — Oxidise $\mathrm{MnO_4^{2-}}$ to $\mathrm{MnO_4^-}$ via **electrolytic oxidation** (alkaline anode), $\mathrm{Cl_2}$, $\mathrm{O_3}$, or **acid/neutral disproportionation**:`,
          t`$\mathrm{3\,MnO_4^{2-} + 4\,H^+ \longrightarrow 2\,MnO_4^- + MnO_2 + 2\,H_2O}$.`,
        ],
        remember: [
          "Green manganate ($\mathrm{K_2MnO_4}$) → Purple permanganate ($\mathrm{KMnO_4}$).",
        ],
      },
      {
        id: "df-7a-2",
        title: "Properties & Thermal Decomposition",
        intro:
          "Dark purple needle-like crystals with metallic lustre; decomposes near **523 K**.",
        points: [
          {
            text: "On heating:",
            formula: t`\mathrm{2\,KMnO_4 \longrightarrow K_2MnO_4 + MnO_2 + O_2}`,
          },
          {
            text: "With concentrated KOH:",
            formula: t`\mathrm{4\,KMnO_4 + 4\,KOH \longrightarrow 4\,K_2MnO_4 + 2\,H_2O + O_2}`,
          },
          "Uses: oxidising agent, **self-indicator** in volumetric analysis, disinfectant, and dry cells ($\mathrm{MnO_2}$).",
        ],
        remember: [
          "KMnO₄ acts as its own indicator in acidic titrations.",
        ],
      },
      {
        id: "df-7a-3",
        title: "Oxidising Action in Acidic Medium",
        intro:
          t`Purple $\mathrm{MnO_4^-}$ reduces to colourless $\mathrm{Mn^{2+}}$ (5-electron gain).`,
        points: [
          {
            text: "Half-reaction:",
            formula: t`\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- \longrightarrow Mn^{2+} + 4\,H_2O}`,
          },
          t`$\mathrm{Fe^{2+} \to Fe^{3+}}$; $\mathrm{C_2O_4^{2-} \to CO_2}$; $\mathrm{I^- \to I_2}$; $\mathrm{NO_2^- \to NO_3^-}$.`,
          t`$\mathrm{SO_2 \to SO_4^{2-}}$; $\mathrm{S^{2-}/H_2S \to S}$; ethanol → ethanal.`,
        ],
        remember: [
          "Always acidify $\\mathrm{KMnO_4}$ with dilute $\\mathrm{H_2SO_4}$ (not HCl, which gets oxidised to $\\mathrm{Cl_2}$).",
        ],
      },
      {
        id: "df-7a-4",
        title: "Oxidising Action in Neutral / Alkaline Media",
        intro:
          "Product depends on pH: brown $\\mathrm{MnO_2}$ in neutral/faintly alkaline, green $\\mathrm{MnO_4^{2-}}$ in strongly alkaline.",
        points: [
          {
            text: "Neutral / faintly alkaline (3-electron gain):",
            formula: t`\mathrm{MnO_4^- + 2\,H_2O + 3\,e^- \longrightarrow MnO_2\ (brown) + 4\,OH^-}`,
          },
          t`Oxidises $\mathrm{S_2O_3^{2-} \to SO_4^{2-}}$, $\mathrm{I^- \to IO_3^-}$ (iodate), and alkenes → diols (**Baeyer's test**).`,
          t`**Strongly alkaline (1-electron gain)**: $\mathrm{MnO_4^- + e^- \longrightarrow MnO_4^{2-}}$ (green).`,
        ],
        remember: [
          "Acidic: $\mathrm{I^- \to I_2}$. Neutral/faintly alkaline: $\mathrm{I^- \to IO_3^-}$.",
        ],
      },
    ],
  },

  /* ───────────── 8. Potassium Dichromate (K₂Cr₂O₇) ───────────── */
  {
    slug: "potassium-dichromate",
    title: "Potassium Dichromate (K₂Cr₂O₇)",
    description:
      "Preparation from chromite ore, properties, acidic oxidising reactions, tests and uses.",
    tone: "orange",
    cards: [
      {
        id: "df-8a-1",
        title: "Preparation from Chromite Ore (FeCr₂O₄)",
        intro:
          "Three-step synthesis from $\\mathrm{FeCr_2O_4}$ → $\\mathrm{Na_2CrO_4}$ (A) → $\\mathrm{Na_2Cr_2O_7}$ (B) → $\\mathrm{K_2Cr_2O_7}$ (C).",
        points: [
          {
            text: "1. Fuse with $\\mathrm{Na_2CO_3}$ (or NaOH) in air:",
            formula: t`\mathrm{4\,FeCr_2O_4 + 8\,Na_2CO_3 + 7\,O_2 \longrightarrow 8\,Na_2CrO_4\ (yellow) + 2\,Fe_2O_3 + 8\,CO_2}`,
          },
          t`2. Acidify with $\mathrm{H_2SO_4}$: $\mathrm{2\,Na_2CrO_4 + 2\,H^+ \longrightarrow Na_2Cr_2O_7 + 2\,Na^+ + H_2O}$.`,
          t`3. Add KCl: $\mathrm{Na_2Cr_2O_7 + 2\,KCl \longrightarrow K_2Cr_2O_7 + 2\,NaCl}$ (less soluble $\mathrm{K_2Cr_2O_7}$ crystallises out).`,
        ],
        remember: [
          "Board Q73 chain: A = $\\mathrm{Na_2CrO_4}$ (yellow), B = $\\mathrm{Na_2Cr_2O_7}$, C = $\\mathrm{K_2Cr_2O_7}$ (orange).",
        ],
      },
      {
        id: "df-8a-2",
        title: "Properties & Oxidising Action",
        intro:
          "Orange crystals (m.p. 670 K); strong oxidising agent in acidic medium (**orange → green** $\\mathrm{Cr^{3+}}$).",
        points: [
          {
            text: "Acidic half-reaction (6-electron gain):",
            formula: t`\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,e^- \longrightarrow 2\,Cr^{3+} + 7\,H_2O}`,
          },
          t`Oxidises $\mathrm{I^- \to I_2}$, $\mathrm{Fe^{2+} \to Fe^{3+}}$, $\mathrm{H_2S \to S}$, $\mathrm{Sn^{2+} \to Sn^{4+}}$, and $\mathrm{SO_3^{2-}/S_2O_3^{2-} \to SO_4^{2-}}$.`,
          t`Heating: $\mathrm{4\,K_2Cr_2O_7 \to 4\,K_2CrO_4 + 2\,Cr_2O_3 + 3\,O_2}$.`,
        ],
        remember: [
          "Used as a primary standard in volumetric analysis and in chrome leather tanning.",
        ],
      },
      {
        id: "df-8a-3",
        title: "Chromyl Chloride & Blue Peroxide Tests",
        intro:
          "Two classic qualitative analytical tests involving dichromate.",
        points: [
          {
            text: "**Chromyl chloride test (for $\\mathrm{Cl^-}$)** — red vapours of $\\mathrm{CrO_2Cl_2}$:",
            formula: t`\mathrm{K_2Cr_2O_7 + 4\,NaCl + 6\,H_2SO_4 \longrightarrow 2\,KHSO_4 + 4\,NaHSO_4 + 2\,CrO_2Cl_2 + 3\,H_2O}`,
          },
          {
            text: "**Blue peroxide test** — deep blue $\\mathrm{CrO_5}$ (stable in ether/pyridine):",
            formula: t`\mathrm{Cr_2O_7^{2-} + 4\,H_2O_2 + 2\,H^+ \longrightarrow 2\,CrO_5 + 5\,H_2O}`,
          },
        ],
        remember: [
          "Red $\\mathrm{CrO_2Cl_2}$ vapours confirm chloride ($\\mathrm{Cl^-}$); deep blue $\\mathrm{CrO_5}$ confirms peroxide/dichromate.",
        ],
      },
    ],
  },

  /* ───────────── 9. The Lanthanoids ───────────── */
  {
    slug: "the-lanthanoids",
    title: "The Lanthanoids",
    description:
      "Configuration, lanthanoid contraction, oxidation states, colour, magnetism, reactivity and uses.",
    tone: "teal",
    cards: [
      {
        id: "df-9a-1",
        title: "Introduction & Electronic Configuration",
        intro:
          "14 rare-earth elements **Ce (58) to Lu (71)** following lanthanum; main source is **monazite sand**.",
        points: [
          t`General configuration: **$[\mathrm{Xe}]\,4f^{1\text{–}14}\,5d^{0\text{–}1}\,6s^2$**.`,
          t`Irregularities due to $f^0, f^7, f^{14}$ stability: La ($5d^1$), Ce ($4f^1\,5d^1$), **Gd ($4f^7\,5d^1$)**, Lu ($4f^{14}\,5d^1$).`,
        ],
        remember: [
          "Gd has $4f^7\\,5d^1$ because of the extra stability of the half-filled $4f^7$ subshell.",
        ],
      },
      {
        id: "df-9a-2",
        title: "Lanthanoid Contraction",
        intro:
          t`Steady decrease in atomic and ionic radii from La to Lu ($\mathrm{La^{3+}} \approx 106\ \mathrm{pm} \to \mathrm{Lu^{3+}} \approx 85\ \mathrm{pm}$).`,
        points: [
          t`**Cause**: poor shielding by diffuse $4f$ electrons while nuclear charge increases by $+1$ per element, raising $Z_{\mathrm{eff}}$.`,
          t`**Consequence 1**: 4d and 5d pairs have almost identical radii ($\mathrm{Zr \approx Hf}$, $\mathrm{Nb \approx Ta}$), making separation very difficult.`,
          t`**Consequence 2**: Basic strength of hydroxides decreases from $\mathrm{La(OH)_3}$ to $\mathrm{Lu(OH)_3}$ (covalency increases).`,
          "**Consequence 3**: 5d metals have high IE and form fewer simple cations.",
        ],
        remember: [
          "Poor $4f$ shielding → rising $Z_{\\mathrm{eff}}$ → lanthanoid contraction.",
        ],
      },
      {
        id: "df-9a-3",
        title: "Lanthanoid Oxidation States",
        intro:
          "**+3** is the dominant state; **+2** and **+4** appear due to extra stability of $f^0$, $f^7$ and $f^{14}$.",
        points: [
          t`**+4 state**: $\mathrm{Ce^{4+}}$ ($4f^0$, $E^\circ = +1.74\ \mathrm{V}$, good oxidising agent), also Pr, Tb ($4f^7$), Nd, Dy in $\mathrm{MO_2}$.`,
          t`**+2 state**: $\mathrm{Eu^{2+}}$ ($4f^7$), $\mathrm{Yb^{2+}}$ ($4f^{14}$), Sm — strong reducing agents returning to $+3$.`,
          t`$\mathrm{Eu^{2+}}$ is more stable than $\mathrm{Ce^{2+}}$ ($4f^1\,5d^1$); $\mathrm{Ce^{3+}}$ ($4f^1$) is easily oxidised to $\mathrm{Ce^{4+}}$ ($4f^0$).`,
        ],
        remember: [
          "$\\mathrm{Ce^{4+}}$ ($4f^0$) is oxidising; $\\mathrm{Eu^{2+}}$ ($4f^7$) and $\\mathrm{Yb^{2+}}$ ($4f^{14}$) are reducing.",
        ],
      },
      {
        id: "df-9a-4",
        title: "Properties, Reactivity & Applications",
        intro:
          "Silvery-white, soft metals (Sm is exceptionally hard); strong reducing agents ($E^\circ \\approx -2.2\\text{ to }-2.4\\ \\mathrm{V}$).",
        points: [
          t`**Colour & Magnetism**: many $\mathrm{Ln^{3+}}$ ions are coloured ($f\text{–}f$ transitions) and paramagnetic. $\mathrm{La^{3+}}$ ($4f^0$), $\mathrm{Ce^{4+}}$ ($4f^0$) and $\mathrm{Lu^{3+}}$ ($4f^{14}$) are **colourless & diamagnetic**.`,
          t`**Example**: $\mathrm{Ce^{3+}} = [\mathrm{Xe}]\,4f^1$ ($n=1$) $\Rightarrow \mu = \sqrt{3} = 1.73\ \mathrm{BM}$.`,
          t`**Reactivity**: form $\mathrm{Ln_2O_3}$, $\mathrm{LnX_3}$, $\mathrm{LnN}$, $\mathrm{Ln_2S_3}$, $\mathrm{LnC_2}$, $\mathrm{Ln(OH)_3 + H_2}$; poor complexation (large size, low charge).`,
          "**Uses**: mischmetal, glass polishing, coloured glasses/goggles, petroleum-cracking catalysts, display phosphors.",
        ],
        remember: [
          "Early lanthanoids behave like Ca; later ones behave more like Al.",
        ],
      },
    ],
  },

  /* ───────────── 10. The Actinoids, Lanthanoid–Actinoid Comparison and Applications ───────────── */
  {
    slug: "the-actinoids-comparison-and-applications",
    title: "The Actinoids, Comparison and Applications",
    description:
      "Actinoid configuration, contraction, oxidation states, lanthanoid–actinoid comparison and applications.",
    tone: "pink",
    cards: [
      {
        id: "df-10-1",
        title: "Actinoids: Configuration & Contraction",
        intro:
          "14 elements **Th (90) to Lr (103)** following actinium; **all are radioactive** with short half-lives for later members.",
        points: [
          t`General configuration: **$[\mathrm{Rn}]\,5f^{1\text{–}14}\,6d^{0\text{–}1}\,7s^2$** (e.g. Th $6d^2\,7s^2$, Cm $5f^7\,6d^1\,7s^2$, Bk $5f^9\,7s^2$).`,
          t`Irregularities arise because $5f$, $6d$ and $7s$ have very small energy gaps.`,
          t`**Actinoid contraction** is **greater** than lanthanoid contraction because $5f$ electrons shield even more poorly than $4f$ electrons.`,
        ],
        remember: [
          "5f shielding < 4f shielding → greater contraction across actinoids.",
        ],
      },
      {
        id: "df-10-2",
        title: "Actinoid Oxidation States & Properties",
        intro:
          "**+3** is dominant, but actinoids show **+4, +5, +6, +7** (up to +7 in Np and Pu) due to small $5f$–$6d$–$7s$ gaps.",
        points: [
          t`Form **oxo-cations** such as $\mathrm{UO_2^{2+}}$ and $\mathrm{PuO_2^{2+}}$.`,
          "Silvery, highly reactive (especially finely divided), strong reducing agents and strongly paramagnetic.",
          "Ions are coloured ($f$–$f$ transitions) and form complexes **much more readily** than lanthanoids.",
          "Boiling water gives a mixture of oxide and hydride; dilute acids react readily.",
        ],
        remember: [
          "Actinoids show wider oxidation states and stronger complexation than lanthanoids.",
        ],
      },
      {
        id: "df-10-3",
        title: "Lanthanoids vs Actinoids (Key Differences)",
        intro:
          "High-yield comparison points between the 4f and 5f series.",
        points: [
          "**Oxidation states**: Lanthanoids (+3 mostly; +2, +4 occasional) vs Actinoids (+3 plus +4 to +7).",
          "**Oxo-cations**: Not formed by lanthanoids; formed by actinoids ($\mathrm{UO_2^{2+}, PuO_2^{2+}}$).",
          "**Complexes**: Poor in lanthanoids; much greater tendency in actinoids.",
          "**Radioactivity**: Non-radioactive except Pm (lanthanoids) vs **all radioactive** (actinoids).",
        ],
        remember: [
          "Promethium (Pm) is the only radioactive lanthanoid; all actinoids are radioactive.",
        ],
      },
      {
        id: "df-10-4",
        title: "Applications of d- and f-Block Elements",
        intro:
          "Key industrial, structural, catalytic and nuclear uses across both blocks.",
        points: [
          t`**Metals & alloys**: Fe/Cr/Ni (stainless steel), Ti (aerospace/implants), Cu (wiring, brass, bronze), Zn (galvanisation), W (filaments).`,
          t`**Compounds & catalysts**: Fe, $\mathrm{V_2O_5}$, Ni, $\mathrm{PdCl_2}$ (catalysts); AgBr (photography); $\mathrm{MnO_2}$ (dry cells); $\mathrm{TiO_2}$ (pigment); $\mathrm{KMnO_4/K_2Cr_2O_7}$.`,
          "**f-block**: Mischmetal (lighter flints), cracking catalysts, glass polishing/colouring, display phosphors, U & Pu (nuclear fuel), Th (gas mantles).",
        ],
        remember: [
          "Neodymium and samarium (lanthanoids) are widely used in strong permanent magnets.",
        ],
      },
    ],
  },
];
