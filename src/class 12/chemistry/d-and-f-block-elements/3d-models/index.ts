import React from "react";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export type { Model3DItem };

const d = (
  fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>
) => dynamic(fn);

export const dAndFBlockElements3DModels: Model3DItem[] = [
  {
    slug: "periodic-table-block-placement",
    title: "Periodic Table Block Placement",
    formula: "(n−1)d¹⁻¹⁰ ns¹⁻² · (n−2)f¹⁻¹⁴",
    category: "Classification & Configuration",
    description:
      "Locate the 3d, 4d, 5d, 6d transition series and 4f/5f inner transition series across groups 3–12.",
    component: d(() => import("./periodic-table-block-placement")),
  },
  {
    slug: "d-orbital-shape-explorer",
    title: "d-Orbital Shape Explorer",
    formula: "t₂g (dxy, dyz, dxz) · eg (dx²−y², dz²)",
    category: "Orbitals & Symmetry",
    description:
      "Inspect the five 3D d-orbital geometries and see why axial eg orbitals point directly at ligands.",
    component: d(() => import("./d-orbital-shape-explorer")),
  },
  {
    slug: "half-filled-full-filled-symmetry",
    title: "Half-Filled & Full-Filled Symmetry",
    formula: "Cr (3d⁵4s¹) · Cu (3d¹⁰4s¹) · Pd (4d¹⁰5s⁰)",
    category: "Classification & Configuration",
    description:
      "Visualise spherical symmetry and exchange energy behind Cr, Cu and Pd configuration exceptions.",
    component: d(() => import("./half-filled-full-filled-symmetry")),
  },
  {
    slug: "metallic-bonding-lattice",
    title: "Metallic Bonding Lattice",
    formula: "hcp · ccp · bcc",
    category: "Physical Properties",
    description:
      "Compare metallic bonding strength, hardness and melting point trends across the 3d series.",
    component: d(() => import("./metallic-bonding-lattice")),
  },
  {
    slug: "lanthanoid-actinoid-contraction",
    title: "Lanthanoid & Actinoid Contraction",
    formula: "La³⁺ (106 pm) → Lu³⁺ (85 pm) · Zr ≈ Hf",
    category: "f-Block & Contraction",
    description:
      "See how poor 4f and 5f shielding increases Zeff, shrinks ionic radii, and makes 4d ≈ 5d sizes.",
    component: d(() => import("./lanthanoid-actinoid-contraction")),
  },
  {
    slug: "hydration-shell-model",
    title: "Hydration Shell & Redox Stability",
    formula: "2Cu⁺(aq) → Cu²⁺(aq) + Cu(s)",
    category: "Redox & Electrode Potentials",
    description:
      "Compare hydration shells of Cu⁺ vs Cu²⁺ to understand disproportionation and E° trends.",
    component: d(() => import("./hydration-shell-model")),
  },
  {
    slug: "crystal-field-splitting-studio",
    title: "Crystal Field Splitting & Colour",
    formula: "t₂g → eg (Δo)",
    category: "Colour & Magnetism",
    description:
      "Explore octahedral orbital splitting, d–d transitions, and complementary aqueous ion colours.",
    component: d(() => import("./crystal-field-splitting-studio")),
  },
  {
    slug: "spin-magnetic-field-model",
    title: "Spin and Magnetic Field",
    formula: "μ = √[n(n + 2)] BM",
    category: "Colour & Magnetism",
    description:
      "Visualise diamagnetic, paramagnetic (Mn²⁺, n = 5) and ferromagnetic domain alignment.",
    component: d(() => import("./spin-magnetic-field-model")),
  },
  {
    slug: "catalyst-surface-adsorption",
    title: "Catalyst Surface Adsorption",
    formula: "V₂O₅ · Fe/Mo · Pt/Rh · Ni · PdCl₂",
    category: "Catalysis & Compounds",
    description:
      "Observe reactant adsorption, bond weakening and V₂O₅ redox cycling on a transition metal surface.",
    component: d(() => import("./catalyst-surface-adsorption")),
  },
  {
    slug: "interstitial-void-explorer",
    title: "Interstitial Void Explorer",
    formula: "TiC · Fe₃H · TiH₁.₇",
    category: "Catalysis & Compounds",
    description:
      "Inspect how small H, B, C and N atoms occupy tetrahedral and octahedral voids in metal lattices.",
    component: d(() => import("./interstitial-void-explorer")),
  },
  {
    slug: "alloy-slip-model",
    title: "Alloy Slip and Dislocation Blocking",
    formula: "Steel · Brass · Bronze · Mischmetal",
    category: "Catalysis & Compounds",
    description:
      "Compare slip planes in pure metals vs foreign-atom dislocation pinning in substitutional alloys.",
    component: d(() => import("./alloy-slip-model")),
  },
  {
    slug: "oxygen-vs-fluorine-bonding",
    title: "Oxygen vs Fluorine Bonding",
    formula: "Mn₂O₇ (+7) vs MnF₄ (+4)",
    category: "Oxidation States & Oxides",
    description:
      "See why oxygen forms pπ–dπ multiple bonds to stabilise +7 while fluorine only forms single bonds.",
    component: d(() => import("./oxygen-vs-fluorine-bonding")),
  },
  {
    slug: "oxoanion-structure-gallery",
    title: "Oxoanion Structure Gallery",
    formula: "MnO₄⁻ · CrO₄²⁻ · Cr₂O₇²⁻",
    category: "Oxidation States & Oxides",
    description:
      "Explore tetrahedral permanganate, chromate and corner-sharing dichromate geometries.",
    component: d(() => import("./oxoanion-structure-gallery")),
  },
  {
    slug: "fajan-polarisation-oxide-acidity",
    title: "Fajan's Polarisation & Oxide Acidity",
    formula: "MnO (+2) → MnO₂ (+4) → Mn₂O₇ (+7)",
    category: "Oxidation States & Oxides",
    description:
      "Slide oxidation state from +2 to +7 to watch the Mn–O electron cloud shift from ionic (basic) to shared (acidic).",
    component: d(() => import("./fajan-polarisation-oxide-acidity")),
  },
  {
    slug: "trend-surface-graph",
    title: "3d Series Trend Surface Graph",
    formula: "M.P. · ΔatomH · IE · E°",
    category: "Physical Properties",
    description:
      "3D surface overview of melting points, atomisation enthalpies and electrode potentials across 3d.",
    component: d(() => import("./trend-surface-graph")),
  },
];

export default dAndFBlockElements3DModels;
