import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "d-block-electron-visualizer": {
    title: "Electronic Configuration of the 3d Series (Sc to Zn)",
    modes: {
      series: { name: "Filling of the 3d level", simple: "From scandium to zinc every new electron moves into an inner shell, not into the outside.", technical: "The last electron enters the (n−1)d subshell. Cr and Cu are exceptions, because 3d⁵ and 3d¹⁰ are extra stable.", reaction: "(n−1)d¹⁻¹⁰ ns¹⁻²" },
    },
  },
  "transition-or-not": {
    title: "Transition Elements: Partly Filled d Orbitals",
    modes: {
      ions: { name: "Is it a transition element?", simple: "Look into the five d boxes of the atom or its ion. If one is only partly filled, it is a transition element.", technical: "A transition element has incompletely filled d orbitals in its ground state or in a common oxidation state. Zn, Cd and Hg do not.", reaction: "Zn²⁺: 3d¹⁰, Cu²⁺: 3d⁹, Fe²⁺: 3d⁶" },
      borrow: { name: "Exceptions: chromium and copper", simple: "One electron moves from 4s to 3d, because then the d level is exactly half full or full.", technical: "Half-filled and fully filled subshells have a larger exchange energy, so 3d⁵4s¹ and 3d¹⁰4s¹ are more stable.", reaction: "Cr: 3d⁵ 4s¹, Cu: 3d¹⁰ 4s¹" },
    },
  },
  "metallic-bonding": {
    title: "Metallic Bonding, Melting Point and Atomisation Enthalpy",
    modes: {
      sea: { name: "Metallic bonding with d electrons", simple: "Electrons are the glue between the atoms. More single d electrons mean stronger glue.", technical: "Unpaired (n−1)d electrons take part in metallic bonding together with the ns electrons.", reaction: "More unpaired d electrons → stronger bond" },
      melting: { name: "Trend of the melting points", simple: "The metals in the middle melt last. Manganese is an exception, zinc melts first.", technical: "Melting points rise to a maximum near d⁵ and then fall as electrons pair. Mn has the stable 3d⁵4s² and dips.", reaction: "Maximum at Cr, minimum at Zn" },
      atomise: { name: "Enthalpy of atomisation", simple: "It is the energy that pulls a metal apart into single atoms. Zinc needs little, vanadium much.", technical: "Δ_aH measures the strength of interatomic bonding. Zn has the lowest value, because no d electron takes part.", reaction: "M(s) → M(g)" },
    },
  },
  "atomic-size": {
    title: "Atomic and Ionic Radii of the 3d Series",
    modes: {
      trend: { name: "Trend of atomic radii", simple: "The atoms get smaller at first, then stay the same and at the end grow a little.", technical: "The radius falls while Z_eff rises, stays constant when screening balances it, and rises when d electrons pair and repel.", reaction: "Sc 164 pm → Ni 125 pm → Zn 137 pm" },
      screening: { name: "Nuclear charge against screening", simple: "The nucleus pulls, the inner electrons push. The stronger one decides the size.", technical: "Added d electrons screen the 4s electrons from the growing nuclear charge.", reaction: "Z_eff = Z − σ" },
      ion: { name: "From atom to ion", simple: "An atom that loses electrons gets smaller, because the rest is held more tightly.", technical: "For the same element the radius falls with the positive charge.", reaction: "Fe > Fe²⁺ > Fe³⁺" },
    },
  },
  "lanthanoid-contraction": {
    title: "Lanthanoid Contraction",
    modes: {
      shield: { name: "Cause of the lanthanoid contraction", simple: "4f electrons are bad umbrellas. The nucleus gets stronger and pulls the outside in.", technical: "4f electrons shield the nuclear charge poorly. Z_eff on the outer electrons rises, and the radius falls steadily.", reaction: "4f⁰ → 4f¹⁴: Z_eff ↑, radius ↓" },
      series: { name: "Ionic radii from La³⁺ to Lu³⁺", simple: "Fifteen ions, each one a tiny bit smaller than the one before.", technical: "The M³⁺ radius falls from about 106 pm to 85 pm. So neighbours are hard to separate.", reaction: "La³⁺ 106 pm → Lu³⁺ 85 pm" },
      twins: { name: "Consequence: Zr and Hf have the same size", simple: "A 5d atom should be larger than the 4d atom above it, but it is not.", technical: "The contraction cancels the effect of the new shell. Zr/Hf and Nb/Ta have nearly the same radius and chemistry.", reaction: "Zr 160 pm ≈ Hf 159 pm" },
    },
  },
  "oxidation-states": {
    title: "Variable Oxidation States of Transition Metals",
    modes: {
      map: { name: "Oxidation states of the 3d series", simple: "These metals can lose different numbers of electrons. Manganese can do it in the most ways.", technical: "ns and (n−1)d electrons have similar energies. The number of states is largest in the middle of the series.", reaction: "Sc +3 … Mn +2 to +7 … Zn +2" },
      manganese: { name: "Manganese from 0 to +7", simple: "Step by step manganese uses more electrons. Every state has its own colour.", technical: "The 4s electrons go first, then the 3d electrons. In high states the bonds with oxygen are covalent.", reaction: "Mn²⁺ → MnO₂ → MnO₄²⁻ → MnO₄⁻" },
    },
  },
  "ionic-to-covalent": {
    title: "Fajans’ Rule: From Ionic to Covalent Compounds",
    modes: {
      ionic: { name: "Low oxidation state: ionic bond", simple: "Manganese gives two electrons away, chlorine takes them. The two charges attract.", technical: "In the +2 state electrons are transferred, so the compound is mainly ionic.", reaction: "Mn²⁺ + 2Cl⁻ → MnCl₂" },
      covalent: { name: "High oxidation state: covalent bond", simple: "Seven electrons cannot be given away. Manganese shares them with oxygen.", technical: "A small ion with a high charge polarises the anion strongly (Fajans’ rule), so the bond is covalent.", reaction: "MnO₄⁻: Mn +7" },
      fluorine: { name: "Highest states with fluorine", simple: "Fluorine is small and pulls strongly. Five of them fit around vanadium, five iodines do not.", technical: "Small size, high electronegativity and high bond or lattice enthalpy let F and O stabilise high oxidation states.", reaction: "VF₅ exists, VI₅ does not" },
    },
  },
  "ionisation-energy": {
    title: "Ionisation Enthalpies of the 3d Series",
    modes: {
      trend: { name: "First ionisation enthalpy", simple: "It is the energy that pulls the first electron out. It rises only slowly across the series.", technical: "Rising nuclear charge is partly cancelled by the added d electrons. Zn is high because of 3d¹⁰4s².", reaction: "M(g) → M⁺(g) + e⁻" },
      second: { name: "Second ionisation enthalpy: Cu and Zn", simple: "Copper gives the first electron easily, but the second one breaks a full level.", technical: "Cu⁺ is 3d¹⁰, so ΔᵢH₂ of Cu is larger than that of Zn.", reaction: "Cu⁺ → Cu²⁺ + e⁻: 1958 kJ mol⁻¹" },
      third: { name: "Third ionisation enthalpy: Mn and Fe", simple: "Mn²⁺ is happy with five single d electrons. Fe²⁺ has one electron too many and gives it away.", technical: "Mn²⁺ (3d⁵) resists, while Fe²⁺ (3d⁶) reaches the stable 3d⁵ by losing one electron.", reaction: "Fe²⁺ → Fe³⁺ + e⁻" },
    },
  },
  "electrode-potential": {
    title: "Why E° of Copper Is Positive: The Energy Cycle",
    modes: {
      cycle: { name: "Energy cycle of M(s) → M²⁺(aq)", simple: "First you pay energy to pull the atom out and to take two electrons. Then water pays some back. Copper gets too little back.", technical: "E° depends on Δ_aH + ΔᵢH₁ + ΔᵢH₂ + Δ_hydH. For Cu the hydration enthalpy does not balance the cost.", reaction: "M(s) → M(g) → M²⁺(g) → M²⁺(aq)" },
      values: { name: "E°(M²⁺/M) of the 3d metals", simple: "Only copper stands above zero. So only copper does not push hydrogen out of acids.", technical: "The irregular values follow from irregular ionisation and sublimation enthalpies.", reaction: "E°(Cu²⁺/Cu) = +0.34 V" },
    },
  },
  "metal-in-acid": {
    title: "Copper and Zinc: Acid, Iodide and Disproportionation",
    modes: {
      acid: { name: "Metals and dilute acid", simple: "Zinc makes gas bubbles in acid. Copper does nothing.", technical: "Only metals with a negative E° reduce H⁺ to H₂. E°(Cu²⁺/Cu) is positive.", reaction: "Zn + H₂SO₄ → ZnSO₄ + H₂" },
      surface: { name: "Hydrogen at the metal surface", simple: "Zinc hands its electrons to H⁺. Two hydrogen atoms join and leave as gas.", technical: "Oxidation of Zn and reduction of H⁺ happen together at the surface.", reaction: "Zn + 2H⁺ → Zn²⁺ + H₂" },
      iodide: { name: "Copper(II) oxidises iodide", simple: "Cu²⁺ takes an electron from iodide. Brown iodine appears.", technical: "Cu²⁺ is reduced to Cu⁺, which forms insoluble Cu₂I₂. CuI₂ does not exist.", reaction: "2Cu²⁺ + 4I⁻ → Cu₂I₂ + I₂" },
      cuprous: { name: "Disproportionation of Cu⁺ in water", simple: "Two Cu⁺ ions make a trade: one gives an electron, the other one takes it.", technical: "The high hydration enthalpy of Cu²⁺ pays for ΔᵢH₂. So Cu⁺ is not stable in water.", reaction: "2Cu⁺ → Cu²⁺ + Cu" },
    },
  },
  "ion-stability": {
    title: "Stability of M²⁺ and M³⁺ Ions: E°(M³⁺/M²⁺)",
    modes: {
      chromium: { name: "Cr²⁺ is a reducing agent", simple: "Chromium gives one electron away and then has three single electrons in three boxes. That is comfortable.", technical: "Cr²⁺ (d⁴) goes to Cr³⁺ with a half-filled t₂g³ level.", reaction: "Cr²⁺ → Cr³⁺ + e⁻" },
      manganese: { name: "Mn³⁺ is an oxidising agent", simple: "Mn³⁺ wants one more electron, because then all five boxes hold one.", technical: "Mn³⁺ (d⁴) goes to Mn²⁺ with a half-filled d⁵ level, so E° is +1.57 V.", reaction: "Mn³⁺ + e⁻ → Mn²⁺" },
      iron: { name: "Fe²⁺ and Fe³⁺", simple: "Iron(II) has one electron too many for the half-full level. So it rusts easily to iron(III).", technical: "Fe³⁺ is d⁵. The moderate value of +0.77 V shows that both ions are common.", reaction: "Fe²⁺ → Fe³⁺ + e⁻" },
      values: { name: "E°(M³⁺/M²⁺) compared", simple: "A high bar means: M³⁺ takes electrons strongly.", technical: "The more positive E° is, the stronger the M³⁺ ion is as an oxidising agent.", reaction: "Co³⁺ > Mn³⁺ > Fe³⁺ > V³⁺ > Cr³⁺" },
    },
  },
  magnetism: {
    title: "Magnetic Properties and the Spin-Only Formula",
    modes: {
      spin: { name: "Electron spin and pairing", simple: "A single electron is a tiny magnet. In a pair the two magnets cancel.", technical: "Paired electrons have opposite spins, so their magnetic moments add to zero.", reaction: "↑ + ↓ → μ = 0" },
      balance: { name: "Weighing in a magnetic field", simple: "The magnet pulls the sample down. More single electrons mean a stronger pull.", technical: "Paramagnetic samples seem heavier in the field (Gouy balance). μ is calculated from the number n of unpaired electrons.", reaction: "μ = √(n(n + 2)) BM" },
      ferro: { name: "Paramagnetism and ferromagnetism", simple: "In iron whole groups of tiny magnets line up and stay like this.", technical: "In ferromagnetic solids domains align in a field and remain aligned after it is removed.", reaction: "Fe, Co, Ni: ferromagnetic" },
    },
  },
  "colour-of-ions": {
    title: "Colour of Transition Metal Ions: d–d Transition",
    modes: {
      splitting: { name: "Splitting of the d orbitals", simple: "Free ions have five equal d levels. When water comes close, two of them go up and three go down.", technical: "Ligands along the axes repel e_g orbitals more than t₂g orbitals. The gap is Δ.", reaction: "d → t₂g + e_g" },
      light: { name: "d–d transition", simple: "An electron jumps up and takes one colour out of the white light. We see the rest.", technical: "A photon with E = Δ lifts an electron from t₂g to e_g. The seen colour is complementary to the absorbed one.", reaction: "t₂g¹e_g⁰ → t₂g⁰e_g¹" },
      ions: { name: "Coloured and colourless ions", simple: "No d electron or all ten: no colour. Everything in between is coloured.", technical: "d⁰ and d¹⁰ ions allow no d–d transition, so Sc³⁺ and Zn²⁺ are colourless.", reaction: "Sc³⁺ 3d⁰, Zn²⁺ 3d¹⁰" },
    },
  },
  "complex-formation": {
    title: "Formation of Complex Compounds",
    modes: {
      donate: { name: "Coordinate bonds of [Cu(NH₃)₄]²⁺", simple: "Ammonia brings its own electron pair and gives it to copper.", technical: "Each ligand donates a lone pair to an empty orbital of the metal ion: a coordinate bond.", reaction: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺" },
      reasons: { name: "Why d-block metals form complexes", simple: "The ions are small, highly charged and have free places for electron pairs.", technical: "Small size, high ionic charge and vacant d orbitals of suitable energy favour complexes.", reaction: "Cr³⁺ + 6L → [CrL₆]³⁺" },
    },
  },
  catalysis: {
    title: "Transition Metals as Catalysts",
    modes: {
      vanadium: { name: "V₂O₅ in the contact process", simple: "The catalyst lends an oxygen atom and gets it back later.", technical: "V₂O₅ is reduced to V₂O₄ and oxidised again. The variable oxidation state opens an easier path.", reaction: "2SO₂ + O₂ → 2SO₃ (V₂O₅)" },
      iron: { name: "Iron surface in the Haber process", simple: "The iron holds the molecules and breaks their bonds. New partners find each other on the surface.", technical: "N₂ and H₂ are adsorbed on the metal, their bonds are weakened and the activation energy falls.", reaction: "N₂ + 3H₂ ⇌ 2NH₃ (Fe)" },
    },
  },
  "interstitials-alloys": {
    title: "Interstitial Compounds and Alloys",
    modes: {
      holes: { name: "Interstitial compounds", simple: "Tiny atoms sit in the holes of the metal and lock its layers. So steel is harder than iron.", technical: "H, C or N atoms are trapped in the lattice. The compounds are non-stoichiometric, very hard and still conduct.", reaction: "TiC, Mn₄N, Fe₃H, TiH₁.₇" },
      alloy: { name: "Alloy formation", simple: "Metals with atoms of similar size mix well, like two sorts of equal marbles.", technical: "Alloys are homogeneous solid solutions. They form if the metallic radii differ by at most about 15 %.", reaction: "Cu + Zn → brass" },
    },
  },
  "oxide-nature": {
    title: "Basic, Amphoteric and Acidic Oxides",
    modes: {
      chromium: { name: "Oxides of chromium", simple: "The more oxygen chromium holds, the more acidic the oxide is.", technical: "With rising oxidation number the oxide gets more covalent and more acidic.", reaction: "CrO basic, Cr₂O₃ amphoteric, CrO₃ acidic" },
      vanadium: { name: "Oxides of vanadium", simple: "Vanadium shows the same order as chromium.", technical: "V₂O₃ is basic, V₂O₄ less basic, and V₂O₅ reacts with alkalis and also with acids.", reaction: "V₂O₃ → V₂O₄ → V₂O₅: more acidic" },
      basic: { name: "Why MnO is basic", simple: "The oxygen in MnO is an ion. It takes H⁺ from the acid.", technical: "MnO is ionic. Its O²⁻ ion is a base and forms water with H⁺.", reaction: "MnO + 2H⁺ → Mn²⁺ + H₂O" },
      acidic: { name: "Why Mn₂O₇ is acidic", simple: "In Mn₂O₇ the bonds are shared. With water it becomes an acid that gives H⁺ away.", technical: "Mn₂O₇ is covalent, the anhydride of permanganic acid HMnO₄.", reaction: "Mn₂O₇ + H₂O → 2HMnO₄" },
    },
  },
  "permanganate-making": {
    title: "Preparation of Potassium Permanganate (KMnO₄)",
    modes: {
      fusion: { name: "Step 1: fusion of MnO₂ with KOH", simple: "Black manganese dioxide is melted with KOH and air. A green salt forms.", technical: "Mn is oxidised from +4 to +6 by O₂ in the alkaline melt and gives potassium manganate.", reaction: "2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O" },
      anode: { name: "Step 2: electrolytic oxidation", simple: "Electricity takes one electron from each green ion, and it turns purple.", technical: "Manganate is oxidised at the anode to permanganate.", reaction: "MnO₄²⁻ → MnO₄⁻ + e⁻" },
      ions: { name: "Manganate and permanganate ions", simple: "The two ions look the same, but one electron makes the colour different.", technical: "Both are tetrahedral. MnO₄²⁻ (d¹) is green and paramagnetic, MnO₄⁻ (d⁰) is purple and diamagnetic.", reaction: "MnO₄²⁻ (+6) → MnO₄⁻ (+7)" },
    },
  },
  "permanganate-oxidiser": {
    title: "Oxidising Action of KMnO₄",
    modes: {
      inside: { name: "KMnO₄ in acidic medium", simple: "Permanganate takes five electrons and gives its oxygen to H⁺. Water forms, and the purple colour is gone.", technical: "Mn is reduced from +7 to +2. E° of this half reaction is +1.52 V.", reaction: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O" },
      titration: { name: "Titration of iron(II) with KMnO₄", simple: "Every drop loses its colour until all iron(II) is used up. Then a light pink stays.", technical: "KMnO₄ is a self-indicator. One MnO₄⁻ oxidises five Fe²⁺ ions.", reaction: "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O" },
      media: { name: "KMnO₄ in three media", simple: "In acid it takes five electrons, in neutral water three, in strong alkali only one.", technical: "The products are Mn²⁺ (acidic), MnO₂ (neutral) and MnO₄²⁻ (strongly alkaline).", reaction: "Mn +7 → +2, +4 or +6" },
    },
  },
  dichromate: {
    title: "Potassium Dichromate: Preparation and Reactions",
    modes: {
      making: { name: "Preparation of K₂Cr₂O₇ from chromite ore", simple: "Black ore, yellow solution, orange solution, orange crystals: four steps.", technical: "Chromite is fused with alkali in air to chromate, acidified to dichromate, and KCl gives the less soluble K₂Cr₂O₇.", reaction: "Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl" },
      acid: { name: "Chromate and dichromate equilibrium", simple: "Add acid: yellow turns orange. Add alkali: orange turns yellow again.", technical: "Two CrO₄²⁻ ions condense and share one oxygen atom. The oxidation number stays +6.", reaction: "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O" },
      oxidises: { name: "Oxidation of iron(II) by dichromate", simple: "Dichromate pulls six electrons from six iron ions. The orange colour turns green.", technical: "Each Cr goes from +6 to +3, so one Cr₂O₇²⁻ takes six electrons.", reaction: "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O" },
    },
  },
  "chromyl-chloride": {
    title: "Chromyl Chloride Test and Chromium Peroxide (CrO₅)",
    modes: {
      test: { name: "Chromyl chloride test for chloride ions", simple: "A salt with chloride gives a deep red vapour. It turns NaOH yellow.", technical: "Solid chloride, K₂Cr₂O₇ and conc. H₂SO₄ form volatile CrO₂Cl₂. Yellow PbCrO₄ confirms the test.", reaction: "CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O" },
      molecule: { name: "Formation of CrO₂Cl₂", simple: "Two chlorine atoms take the place of one oxygen atom. Water leaves.", technical: "CrO₃ reacts with HCl to the tetrahedral covalent molecule chromyl chloride.", reaction: "CrO₃ + 2HCl → CrO₂Cl₂ + H₂O" },
      blue: { name: "Blue chromium peroxide CrO₅", simple: "With hydrogen peroxide a deep blue molecule forms. It looks like a butterfly.", technical: "CrO₅ has one Cr=O bond and two peroxide links. Chromium is still +6.", reaction: "Cr₂O₇²⁻ + 4H₂O₂ + 2H⁺ → 2CrO₅ + 5H₂O" },
    },
  },
  "f-block-electron-visualizer": {
    title: "Electronic Configuration of Lanthanoids and Actinoids",
    modes: {
      lan: { name: "Filling of the 4f level", simple: "The new electrons hide deep inside the atom. From outside all lanthanoids look alike.", technical: "The last electron enters the (n−2)f subshell. Ce, Gd and Lu have one 5d electron.", reaction: "[Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s²" },
      act: { name: "Filling of the 5f level", simple: "Here three levels have nearly the same energy, so the electrons choose between them.", technical: "5f, 6d and 7s are close in energy. So the configurations are irregular and many oxidation states are possible.", reaction: "[Rn] 5f⁰⁻¹⁴ 6d⁰⁻² 7s²" },
    },
  },
  "f-block-behaviour": {
    title: "Oxidation States and Radioactivity of f-Block Elements",
    modes: {
      states: { name: "Why +3 is the common state", simple: "All lanthanoids like to lose three electrons. Cerium and europium try something else, but come back.", technical: "Ce⁴⁺ (4f⁰) and Eu²⁺ (4f⁷) are stabilised by their f level, but still return to +3.", reaction: "Ce⁴⁺ + e⁻ → Ce³⁺, Eu²⁺ → Eu³⁺ + e⁻" },
      compare: { name: "Lanthanoids and actinoids compared", simple: "Lanthanoids mostly stay at +3. Actinoids can climb up to +7.", technical: "5f, 6d and 7s electrons have similar energies, so more of them can take part in bonding.", reaction: "Ln: mainly +3, An: +3 to +7" },
      decay: { name: "Alpha decay of uranium-238", simple: "The nucleus is too heavy and throws out a small piece. A new element is left.", technical: "An α particle (2 protons, 2 neutrons) leaves, so Z falls by 2 and A by 4.", reaction: "²³⁸U → ²³⁴Th + ⁴He" },
      halflife: { name: "Half-life of a radioactive element", simple: "In each equal time half of the atoms decay.", technical: "Radioactive decay is a first order process with a constant half-life.", reaction: "N = N₀ (½)ⁿ" },
    },
  },
} satisfies Record<string, ModelAbout>;
