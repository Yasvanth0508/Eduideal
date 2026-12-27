import { ABOUT } from "./about";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export const dAndFBlockElements3DModels: Model3DItem[] = [
  {
    slug: "d-block-electron-visualizer",
    poster:
      "/3d-posters/d-and-f-block-elements/d-block-electron-visualizer.webp",
    title: ABOUT["d-block-electron-visualizer"].title,
    category: "Electronic Configuration",
    formula: "(n−1)d¹⁻¹⁰ ns¹⁻²",
    description:
      "Rotatable 3D shell model of 3d transition elements (Sc to Zn) showing inner-shell, penultimate 3d, and outer 4s electrons with hover identification.",
    component: dynamic(() => import("./d-block-electron-visualizer")),
  },
  {
    slug: "transition-or-not",
    poster: "/3d-posters/d-and-f-block-elements/transition-or-not.webp",
    title: ABOUT["transition-or-not"].title,
    category: "Electrons and Position",
    formula: "Zn²⁺: 3d¹⁰",
    description:
      "Remove electrons from Fe, Cu and Zn and see whose d orbitals stay partly filled. Watch Cr and Cu borrow a 4s electron.",
    component: dynamic(() => import("./transition-or-not")),
  },
  {
    slug: "metallic-bonding",
    poster: "/3d-posters/d-and-f-block-elements/metallic-bonding.webp",
    title: ABOUT["metallic-bonding"].title,
    category: "Physical Properties",
    formula: "Cr, Mo, W: hardest",
    description:
      "See how unpaired d electrons tie atoms together, why Mn dips, and how much energy it takes to pull a metal apart.",
    component: dynamic(() => import("./metallic-bonding")),
  },
  {
    slug: "atomic-size",
    poster: "/3d-posters/d-and-f-block-elements/atomic-size.webp",
    title: ABOUT["atomic-size"].title,
    category: "Size and Oxidation State",
    formula: "Z_eff = Z − σ",
    description:
      "Follow the radius from Sc to Zn, balance nuclear pull against screening, and shrink an atom into an ion.",
    component: dynamic(() => import("./atomic-size")),
  },
  {
    slug: "lanthanoid-contraction",
    poster: "/3d-posters/d-and-f-block-elements/lanthanoid-contraction.webp",
    title: ABOUT["lanthanoid-contraction"].title,
    category: "Size and Oxidation State",
    formula: "Zr 160 pm ≈ Hf 159 pm",
    description:
      "Watch the leaky 4f screen let the nucleus pull the outer shell inward, so 4d and 5d atoms end up the same size.",
    component: dynamic(() => import("./lanthanoid-contraction")),
  },
  {
    slug: "oxidation-states",
    poster: "/3d-posters/d-and-f-block-elements/oxidation-states.webp",
    title: ABOUT["oxidation-states"].title,
    category: "Size and Oxidation State",
    formula: "Sc +3 → Mn +7 → Zn +2",
    description:
      "A tower of oxidation states for the whole series, and manganese losing its electrons one colour at a time.",
    component: dynamic(() => import("./oxidation-states")),
  },
  {
    slug: "ionic-to-covalent",
    poster: "/3d-posters/d-and-f-block-elements/ionic-to-covalent.webp",
    title: ABOUT["ionic-to-covalent"].title,
    category: "Size and Oxidation State",
    formula: "MnCl₂ → KMnO₄",
    description:
      "Compare a low oxidation state that gives electrons away with a high one that must share them.",
    component: dynamic(() => import("./ionic-to-covalent")),
  },
  {
    slug: "ionisation-energy",
    poster: "/3d-posters/d-and-f-block-elements/ionisation-energy.webp",
    title: ABOUT["ionisation-energy"].title,
    category: "Energy and Stability",
    formula: "M(g) → M⁺(g) + e⁻",
    description:
      "Pull electrons out of Cr, Cu, Zn and Mn and feel which ones are held by a stable half-filled or full level.",
    component: dynamic(() => import("./ionisation-energy")),
  },
  {
    slug: "electrode-potential",
    poster: "/3d-posters/d-and-f-block-elements/electrode-potential.webp",
    title: ABOUT["electrode-potential"].title,
    category: "Energy and Stability",
    formula: "ΔH = Δ_subH + IE + Δ_hydH",
    description:
      "Walk copper and zinc through atomisation, ionisation and hydration to see why only copper has a positive E°.",
    component: dynamic(() => import("./electrode-potential")),
  },
  {
    slug: "metal-in-acid",
    poster: "/3d-posters/d-and-f-block-elements/metal-in-acid.webp",
    title: ABOUT["metal-in-acid"].title,
    category: "Energy and Stability",
    formula: "Zn + 2H⁺ → Zn²⁺ + H₂",
    description:
      "Zinc fizzes in acid and copper does not. Then see Cu²⁺ react with iodide and Cu⁺ change in water.",
    component: dynamic(() => import("./metal-in-acid")),
  },
  {
    slug: "ion-stability",
    poster: "/3d-posters/d-and-f-block-elements/ion-stability.webp",
    title: ABOUT["ion-stability"].title,
    category: "Energy and Stability",
    formula: "E° (M³⁺/M²⁺)",
    description:
      "Follow one electron in Cr, Mn, Fe and Co to see why some ions reduce and others oxidise.",
    component: dynamic(() => import("./ion-stability")),
  },
  {
    slug: "magnetism",
    poster: "/3d-posters/d-and-f-block-elements/magnetism.webp",
    title: ABOUT["magnetism"].title,
    category: "Magnetism and Colour",
    formula: "μ = √n(n+2) BM",
    description:
      "Spin cancels in pairs. Weigh dia- and paramagnetic samples in a magnet, then line up ferromagnetic domains.",
    component: dynamic(() => import("./magnetism")),
  },
  {
    slug: "colour-of-ions",
    poster: "/3d-posters/d-and-f-block-elements/colour-of-ions.webp",
    title: ABOUT["colour-of-ions"].title,
    category: "Magnetism and Colour",
    formula: "t₂g → e_g",
    description:
      "Ligands split the d level, light lifts an electron, and the colour that is left reaches your eye.",
    component: dynamic(() => import("./colour-of-ions")),
  },
  {
    slug: "complex-formation",
    poster: "/3d-posters/d-and-f-block-elements/complex-formation.webp",
    title: ABOUT["complex-formation"].title,
    category: "Complexes and Catalysis",
    formula: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺",
    description:
      "Ligands bring lone pairs to the empty orbitals of a small, highly charged metal ion.",
    component: dynamic(() => import("./complex-formation")),
  },
  {
    slug: "catalysis",
    poster: "/3d-posters/d-and-f-block-elements/catalysis.webp",
    title: ABOUT["catalysis"].title,
    category: "Complexes and Catalysis",
    formula: "V₂O₅ · Fe · Pt",
    description:
      "Follow the V₂O₅ cycle of the contact process, the iron surface of the Haber process and platinum in the Ostwald process.",
    component: dynamic(() => import("./catalysis")),
  },
  {
    slug: "interstitials-alloys",
    poster: "/3d-posters/d-and-f-block-elements/interstitials-alloys.webp",
    title: ABOUT["interstitials-alloys"].title,
    category: "Complexes and Catalysis",
    formula: "TiC, TiH₁.₇, steel, brass",
    description:
      "Drop small atoms into the holes of a metal and see why its layers stop sliding. Mix metals of similar size into an alloy.",
    component: dynamic(() => import("./interstitials-alloys")),
  },
  {
    slug: "oxide-nature",
    poster: "/3d-posters/d-and-f-block-elements/oxide-nature.webp",
    title: ABOUT["oxide-nature"].title,
    category: "Oxides and Oxoanions",
    formula: "CrO → Cr₂O₃ → CrO₃",
    description:
      "Test the oxides of chromium, vanadium and manganese with acid and base as the oxidation number rises.",
    component: dynamic(() => import("./oxide-nature")),
  },
  {
    slug: "permanganate-making",
    poster: "/3d-posters/d-and-f-block-elements/permanganate-making.webp",
    title: ABOUT["permanganate-making"].title,
    category: "Oxides and Oxoanions",
    formula: "MnO₂ → K₂MnO₄ → KMnO₄",
    description:
      "Black MnO₂ becomes green manganate, then purple permanganate, shown atom by atom.",
    component: dynamic(() => import("./permanganate-making")),
  },
  {
    slug: "permanganate-oxidiser",
    poster: "/3d-posters/d-and-f-block-elements/permanganate-oxidiser.webp",
    title: ABOUT["permanganate-oxidiser"].title,
    category: "Oxides and Oxoanions",
    formula: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",
    description:
      "Run KMnO₄ in acidic, neutral and alkaline medium and watch the colour and the electrons.",
    component: dynamic(() => import("./permanganate-oxidiser")),
  },
  {
    slug: "dichromate",
    poster: "/3d-posters/d-and-f-block-elements/dichromate.webp",
    title: ABOUT["dichromate"].title,
    category: "Oxides and Oxoanions",
    formula: "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O",
    description:
      "From chromite ore to orange crystals, the yellow to orange change with acid, and oxidation of iron.",
    component: dynamic(() => import("./dichromate")),
  },
  {
    slug: "chromyl-chloride",
    poster: "/3d-posters/d-and-f-block-elements/chromyl-chloride.webp",
    title: ABOUT["chromyl-chloride"].title,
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
    title: ABOUT["f-block-electron-visualizer"].title,
    category: "Electronic Configuration",
    formula: "(n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²",
    description:
      "Rotatable 3D shell model of all 28 f-block elements (Ce–Lu and Th–Lr) showing inner, 4f/5f, penultimate d, and outermost s electrons with hover identification.",
    component: dynamic(() => import("./f-block-electron-visualizer")),
  },
  {
    slug: "f-block-behaviour",
    poster: "/3d-posters/d-and-f-block-elements/f-block-behaviour.webp",
    title: ABOUT["f-block-behaviour"].title,
    category: "f-Block Elements",
    formula: "Ce⁴⁺ + e⁻ → Ce³⁺",
    description:
      "See why +3 is the favourite state, watch an actinoid nucleus decay, and compare the two series.",
    component: dynamic(() => import("./f-block-behaviour")),
  },
];
