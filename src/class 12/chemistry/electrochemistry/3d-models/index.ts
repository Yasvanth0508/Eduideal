import { ABOUT } from "./about";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export type { Model3DItem };

export const electrochemistry3DModels: Model3DItem[] = [
  {
    slug: "electrolytes",
    poster: "/3d-posters/electrochemistry/electrolytes.webp",
    title: ABOUT["electrolytes"].title,
    category: "Conductance",
    formula: "Ions carry the current",
    description:
      "One circuit, three solutions. See why salt water lights the bulb, acetic acid barely does and glucose does not.",
    component: dynamic(() => import("./electrolytes")),
  },
  {
    slug: "conductivity-cell",
    poster: "/3d-posters/electrochemistry/conductivity-cell.webp",
    title: ABOUT["conductivity-cell"].title,
    category: "Conductance",
    formula: "κ = G × l / A",
    description:
      "Slide the plates apart or enlarge them and watch resistance change while conductivity stays put.",
    component: dynamic(() => import("./conductivity-cell")),
  },
  {
    slug: "dilution",
    poster: "/3d-posters/electrochemistry/dilution.webp",
    title: ABOUT["dilution"].title,
    category: "Conductance",
    formula: "κ falls · Λₘ rises",
    description:
      "Add water to a fixed amount of electrolyte and compare ions per cm³ with ions per mole.",
    component: dynamic(() => import("./dilution")),
  },
  {
    slug: "daniell-cell",
    poster: "/3d-posters/electrochemistry/daniell-cell.webp",
    title: ABOUT["daniell-cell"].title,
    category: "Electrochemical Cells",
    formula: "Zn + Cu²⁺ → Zn²⁺ + Cu",
    description:
      "Follow one zinc atom, its two electrons and the salt bridge ions around the complete circuit.",
    component: dynamic(() => import("./daniell-cell")),
  },
  {
    slug: "hydrogen-electrode",
    poster: "/3d-posters/electrochemistry/hydrogen-electrode.webp",
    title: ABOUT["hydrogen-electrode"].title,
    category: "Electrochemical Cells",
    formula: "E°(H⁺/H₂) = 0 V",
    description:
      "Look inside the reference electrode, then use it to measure zinc and copper.",
    component: dynamic(() => import("./hydrogen-electrode")),
  },
  {
    slug: "series-towers",
    poster: "/3d-posters/electrochemistry/series-towers.webp",
    title: ABOUT["series-towers"].title,
    category: "Electrode Potentials",
    formula: "E°cell = E°cathode − E°anode",
    description:
      "Eleven electrodes as towers above and below hydrogen. Pick any two and see the voltage gap.",
    component: dynamic(() => import("./series-towers")),
  },
  {
    slug: "metal-displacement",
    poster: "/3d-posters/electrochemistry/metal-displacement.webp",
    title: ABOUT["metal-displacement"].title,
    category: "Electrode Potentials",
    formula: "Zn + CuSO₄ → ZnSO₄ + Cu",
    description:
      "Grow copper on zinc and silver needles on copper, then see a pair that refuses to react.",
    component: dynamic(() => import("./metal-displacement")),
  },
  {
    slug: "concentration-cell",
    poster: "/3d-posters/electrochemistry/concentration-cell.webp",
    title: ABOUT["concentration-cell"].title,
    category: "Concentration Cells",
    formula: "E = 0.0295 log(C₂/C₁)",
    description:
      "Two identical electrodes still make a voltage. Change either concentration and turn the electrons around.",
    component: dynamic(() => import("./concentration-cell")),
  },
  {
    slug: "molten-nacl",
    poster: "/3d-posters/electrochemistry/molten-nacl.webp",
    title: ABOUT["molten-nacl"].title,
    category: "Electrolysis",
    formula: "2NaCl → 2Na + Cl₂",
    description:
      "Watch sodium float up at the cathode while chlorine bubbles from the anode.",
    component: dynamic(() => import("./molten-nacl")),
  },
  {
    slug: "copper-electrolysis",
    poster: "/3d-posters/electrochemistry/copper-electrolysis.webp",
    title: ABOUT["copper-electrolysis"].title,
    category: "Electrolysis",
    formula: "w = 63.5 Q / 2F",
    description:
      "See which ions win at each electrode, then set current and time to grow a measured copper coat.",
    component: dynamic(() => import("./copper-electrolysis")),
  },
  {
    slug: "dry-cell",
    poster: "/3d-posters/electrochemistry/dry-cell.webp",
    title: ABOUT["dry-cell"].title,
    category: "Batteries",
    formula: "Zn | NH₄Cl, ZnCl₂ | MnO₂ | C",
    description:
      "Open up a Leclanché cell, pull its layers apart and trace the current through a bulb.",
    component: dynamic(() => import("./dry-cell")),
  },
  {
    slug: "lead-storage",
    poster: "/3d-posters/electrochemistry/lead-storage.webp",
    title: ABOUT["lead-storage"].title,
    category: "Batteries",
    formula: "Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O",
    description:
      "Run a car battery flat and charge it again. Watch the plates, the acid and the hydrometer float.",
    component: dynamic(() => import("./lead-storage")),
  },
  {
    slug: "fuel-cell",
    poster: "/3d-posters/electrochemistry/fuel-cell.webp",
    title: ABOUT["fuel-cell"].title,
    category: "Batteries",
    formula: "2H₂ + O₂ → 2H₂O",
    description:
      "Feed in hydrogen and oxygen, follow the OH⁻ loop and collect only water.",
    component: dynamic(() => import("./fuel-cell")),
  },
  {
    slug: "rusting",
    poster: "/3d-posters/electrochemistry/rusting.webp",
    title: ABOUT["rusting"].title,
    category: "Corrosion",
    formula: "Fe₂O₃ · xH₂O",
    description:
      "Slice through a water drop on iron to see the hidden corrosion cell, then stop it with zinc.",
    component: dynamic(() => import("./rusting")),
  },
];
