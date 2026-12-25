import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export const dAndFBlockElements3DModels: Model3DItem[] = [
  {
    slug: "d-block-electron-visualizer",
    poster:
      "/3d-posters/d-and-f-block-elements/d-block-electron-visualizer.webp",
    title: "d-Block Elements (3d Series)",
    category: "Electronic Configuration",
    formula: "(n−1)d¹⁻¹⁰ ns¹⁻²",
    description:
      "Rotatable 3D shell model of 3d transition elements (Sc to Zn) showing inner-shell, penultimate 3d, and outer 4s electrons with hover identification.",
    component: dynamic(() => import("./d-block-electron-visualizer")),
  },
  {
    slug: "transition-or-not",
    poster: "/3d-posters/d-and-f-block-elements/transition-or-not.webp",
    title: "Is It a Transition Element?",
    category: "Electrons and Position",
    formula: "Zn²⁺: 3d¹⁰",
    description:
      "Remove electrons from Fe, Cu and Zn and see whose d orbitals stay partly filled. Watch Cr and Cu borrow a 4s electron.",
    component: dynamic(() => import("./transition-or-not")),
  },
  {
    slug: "metallic-bonding",
    poster: "/3d-posters/d-and-f-block-elements/metallic-bonding.webp",
    title: "Metallic Bonding and Melting Point",
    category: "Physical Properties",
    formula: "Cr, Mo, W: hardest",
    description:
      "See how unpaired d electrons tie atoms together, why Mn dips, and how much energy it takes to pull a metal apart.",
    component: dynamic(() => import("./metallic-bonding")),
  },
  {
    slug: "atomic-size",
    poster: "/3d-posters/d-and-f-block-elements/atomic-size.webp",
    title: "Atomic and Ionic Size",
    category: "Size and Oxidation State",
    formula: "Z_eff = Z − σ",
    description:
      "Follow the radius from Sc to Zn, balance nuclear pull against screening, and shrink an atom into an ion.",
    component: dynamic(() => import("./atomic-size")),
  },
  {
    slug: "lanthanoid-contraction",
    poster: "/3d-posters/d-and-f-block-elements/lanthanoid-contraction.webp",
    title: "Lanthanoid Contraction",
    category: "Size and Oxidation State",
    formula: "Zr 160 pm ≈ Hf 159 pm",
    description:
      "Watch the leaky 4f screen let the nucleus pull the outer shell inward, so 4d and 5d atoms end up the same size.",
    component: dynamic(() => import("./lanthanoid-contraction")),
  },
  {
    slug: "oxidation-states",
    poster: "/3d-posters/d-and-f-block-elements/oxidation-states.webp",
    title: "Variable Oxidation States",
    category: "Size and Oxidation State",
    formula: "Sc +3 → Mn +7 → Zn +2",
    description:
      "A tower of oxidation states for the whole series, and manganese losing its electrons one colour at a time.",
    component: dynamic(() => import("./oxidation-states")),
  },
  {
    slug: "ionic-to-covalent",
    poster: "/3d-posters/d-and-f-block-elements/ionic-to-covalent.webp",
    title: "Ionic to Covalent: Fajans' Rule",
    category: "Size and Oxidation State",
    formula: "MnCl₂ → KMnO₄",
    description:
      "Compare a low oxidation state that gives electrons away with a high one that must share them.",
    component: dynamic(() => import("./ionic-to-covalent")),
  },
  {
    slug: "ionisation-energy",
    poster: "/3d-posters/d-and-f-block-elements/ionisation-energy.webp",
    title: "Ionisation Enthalpy",
    category: "Energy and Stability",
    formula: "M(g) → M⁺(g) + e⁻",
    description:
      "Pull electrons out of Cr, Cu, Zn and Mn and feel which ones are held by a stable half-filled or full level.",
    component: dynamic(() => import("./ionisation-energy")),
  },
  {
    slug: "electrode-potential",
    poster: "/3d-posters/d-and-f-block-elements/electrode-potential.webp",
    title: "Electrode Potential Energy Cycle",
    category: "Energy and Stability",
    formula: "ΔH = Δ_subH + IE + Δ_hydH",
    description:
      "Walk copper and zinc through atomisation, ionisation and hydration to see why only copper has a positive E°.",
    component: dynamic(() => import("./electrode-potential")),
  },
  {
    slug: "metal-in-acid",
    poster: "/3d-posters/d-and-f-block-elements/metal-in-acid.webp",
    title: "Copper, Zinc and Their Ions",
    category: "Energy and Stability",
    formula: "Zn + 2H⁺ → Zn²⁺ + H₂",
    description:
      "Zinc fizzes in acid and copper does not. Then see Cu²⁺ react with iodide and Cu⁺ change in water.",
    component: dynamic(() => import("./metal-in-acid")),
  },
  {
    slug: "ion-stability",
    poster: "/3d-posters/d-and-f-block-elements/ion-stability.webp",
    title: "Which Ion Is More Stable?",
    category: "Energy and Stability",
    formula: "E° (M³⁺/M²⁺)",
    description:
      "Follow one electron in Cr, Mn, Fe and Co to see why some ions reduce and others oxidise.",
    component: dynamic(() => import("./ion-stability")),
  },
  {
    slug: "magnetism",
    poster: "/3d-posters/d-and-f-block-elements/magnetism.webp",
    title: "Magnetic Properties",
    category: "Magnetism and Colour",
    formula: "μ = √n(n+2) BM",
    description:
      "Spin cancels in pairs. Weigh dia- and paramagnetic samples in a magnet, then line up ferromagnetic domains.",
    component: dynamic(() => import("./magnetism")),
  },
  {
    slug: "colour-of-ions",
    poster: "/3d-posters/d-and-f-block-elements/colour-of-ions.webp",
    title: "Why Transition Metal Ions Are Coloured",
    category: "Magnetism and Colour",
    formula: "t₂g → e_g",
    description:
      "Ligands split the d level, light lifts an electron, and the colour that is left reaches your eye.",
    component: dynamic(() => import("./colour-of-ions")),
  },
  {
    slug: "complex-formation",
    poster: "/3d-posters/d-and-f-block-elements/complex-formation.webp",
    title: "Formation of Complexes",
    category: "Complexes and Catalysis",
    formula: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺",
    description:
      "Ligands bring lone pairs to the empty orbitals of a small, highly charged metal ion.",
    component: dynamic(() => import("./complex-formation")),
  },
  {
    slug: "catalysis",
    poster: "/3d-posters/d-and-f-block-elements/catalysis.webp",
    title: "Transition Metals as Catalysts",
    category: "Complexes and Catalysis",
    formula: "V₂O₅ · Fe · Pt",
    description:
      "Follow the V₂O₅ cycle of the contact process, the iron surface of the Haber process and platinum in the Ostwald process.",
    component: dynamic(() => import("./catalysis")),
  },
  {
    slug: "interstitials-alloys",
    poster: "/3d-posters/d-and-f-block-elements/interstitials-alloys.webp",
    title: "Interstitial Compounds and Alloys",
    category: "Complexes and Catalysis",
    formula: "TiC, TiH₁.₇, steel, brass",
    description:
      "Drop small atoms into the holes of a metal and see why its layers stop sliding. Mix metals of similar size into an alloy.",
    component: dynamic(() => import("./interstitials-alloys")),
  },
  {
    slug: "oxide-nature",
    poster: "/3d-posters/d-and-f-block-elements/oxide-nature.webp",
    title: "Basic, Amphoteric and Acidic Oxides",
    category: "Oxides and Oxoanions",
    formula: "CrO → Cr₂O₃ → CrO₃",
    description:
      "Test the oxides of chromium, vanadium and manganese with acid and base as the oxidation number rises.",
    component: dynamic(() => import("./oxide-nature")),
  },
  {
    slug: "permanganate-making",
    poster: "/3d-posters/d-and-f-block-elements/permanganate-making.webp",
    title: "Making Potassium Permanganate",
    category: "Oxides and Oxoanions",
    formula: "MnO₂ → K₂MnO₄ → KMnO₄",
    description:
      "Black MnO₂ becomes green manganate, then purple permanganate, shown atom by atom.",
    component: dynamic(() => import("./permanganate-making")),
  },
  {
    slug: "permanganate-oxidiser",
    poster: "/3d-posters/d-and-f-block-elements/permanganate-oxidiser.webp",
    title: "KMnO₄ as an Oxidising Agent",
    category: "Oxides and Oxoanions",
    formula: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",
    description:
      "Run KMnO₄ in acidic, neutral and alkaline medium and watch the colour and the electrons.",
    component: dynamic(() => import("./permanganate-oxidiser")),
  },
  {
    slug: "dichromate",
    poster: "/3d-posters/d-and-f-block-elements/dichromate.webp",
    title: "Potassium Dichromate",
    category: "Oxides and Oxoanions",
    formula: "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O",
    description:
      "From chromite ore to orange crystals, the yellow to orange change with acid, and oxidation of iron.",
    component: dynamic(() => import("./dichromate")),
  },
  {
    slug: "chromyl-chloride",
    poster: "/3d-posters/d-and-f-block-elements/chromyl-chloride.webp",
    title: "Chromyl Chloride and CrO₅ Tests",
    category: "Oxides and Oxoanions",
    formula: "CrO₂Cl₂ · CrO₅",
    description:
      "Red vapour that proves a chloride, and the deep blue butterfly molecule formed with H₂O₂.",
    component: dynamic(() => import("./chromyl-chloride")),
  },
  {
    slug: "f-block-electron-visualizer",
    poster:
      "/3d-posters/d-and-f-block-elements/f-block-electron-visualizer.webp",
    title: "f-Block Elements (Lanthanoids & Actinoids)",
    category: "Electronic Configuration",
    formula: "(n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²",
    description:
      "Rotatable 3D shell model of all 28 f-block elements (Ce–Lu and Th–Lr) showing inner, 4f/5f, penultimate d, and outermost s electrons with hover identification.",
    component: dynamic(() => import("./f-block-electron-visualizer")),
  },
  {
    slug: "f-block-behaviour",
    poster: "/3d-posters/d-and-f-block-elements/f-block-behaviour.webp",
    title: "Lanthanoids and Actinoids in Action",
    category: "f-Block Elements",
    formula: "Ce⁴⁺ + e⁻ → Ce³⁺",
    description:
      "See why +3 is the favourite state, watch an actinoid nucleus decay, and compare the two series.",
    component: dynamic(() => import("./f-block-behaviour")),
  },
];
