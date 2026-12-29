import { ABOUT } from "./about";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export const coordinationCompounds3DModels: Model3DItem[] = [
  {
    slug: "double-salt-or-complex",
    poster: "/3d-posters/coordination-compounds/double-salt-or-complex.webp",
    title: ABOUT["double-salt-or-complex"].title,
    category: "Basic Terms",
    formula: "K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻",
    description:
      "Drop Mohr's salt and potassium ferrocyanide into water. One falls apart into every ion, the other keeps its centre whole.",
    component: dynamic(() => import("./double-salt-or-complex")),
  },
  {
    slug: "parts-of-complex",
    poster: "/3d-posters/coordination-compounds/parts-of-complex.webp",
    title: ABOUT["parts-of-complex"].title,
    category: "Basic Terms",
    formula: "K₄[Fe(CN)₆]",
    description:
      "Light up the central ion, ligands, coordination sphere and counter ions, find the oxidation number and build the name.",
    component: dynamic(() => import("./parts-of-complex")),
  },
  {
    slug: "coordination-shapes",
    poster: "/3d-posters/coordination-compounds/coordination-shapes.webp",
    title: ABOUT["coordination-shapes"].title,
    category: "Basic Terms",
    formula: "CN 2, 4, 5, 6",
    description:
      "Watch ligands settle around a metal and form linear, tetrahedral, square planar, trigonal bipyramidal and octahedral shapes.",
    component: dynamic(() => import("./coordination-shapes")),
  },
  {
    slug: "ligand-denticity",
    poster: "/3d-posters/coordination-compounds/ligand-denticity.webp",
    title: ABOUT["ligand-denticity"].title,
    category: "Ligands",
    formula: "NH₃ · en · EDTA",
    description:
      "See ammonia hold with one bond, en close a ring with two, and EDTA wrap a metal ion with six.",
    component: dynamic(() => import("./ligand-denticity")),
  },
  {
    slug: "ambidentate-ligands",
    poster: "/3d-posters/coordination-compounds/ambidentate-ligands.webp",
    title: ABOUT["ambidentate-ligands"].title,
    category: "Ligands",
    formula: "M–ONO ⇌ M–NO₂",
    description:
      "The same ligand turns around and bonds through a different atom, and the colour changes.",
    component: dynamic(() => import("./ambidentate-ligands")),
  },
  {
    slug: "werner-experiment",
    poster: "/3d-posters/coordination-compounds/werner-experiment.webp",
    title: ABOUT["werner-experiment"].title,
    category: "Werner and EAN",
    formula: "CoCl₃·6NH₃ → 3AgCl",
    description:
      "Count the AgCl from three cobalt compounds and discover primary and secondary valency.",
    component: dynamic(() => import("./werner-experiment")),
  },
  {
    slug: "effective-atomic-number",
    poster: "/3d-posters/coordination-compounds/effective-atomic-number.webp",
    title: ABOUT["effective-atomic-number"].title,
    category: "Werner and EAN",
    formula: "EAN = Z − lost + 2 × CN",
    description:
      "Ligands hand over electron pairs one by one while a counter climbs towards krypton.",
    component: dynamic(() => import("./effective-atomic-number")),
  },
  {
    slug: "structural-isomers",
    poster: "/3d-posters/coordination-compounds/structural-isomers.webp",
    title: ABOUT["structural-isomers"].title,
    category: "Isomerism",
    formula: "[Co(NH₃)₅SO₄]Br / [Co(NH₃)₅Br]SO₄",
    description:
      "Swap ions, metals and water molecules to turn one isomer into another.",
    component: dynamic(() => import("./structural-isomers")),
  },
  {
    slug: "geometrical-isomers",
    poster: "/3d-posters/coordination-compounds/geometrical-isomers.webp",
    title: ABOUT["geometrical-isomers"].title,
    category: "Isomerism",
    formula: "cis · trans · fac · mer",
    description:
      "Compare like ligands side by side and opposite in square planar and octahedral complexes.",
    component: dynamic(() => import("./geometrical-isomers")),
  },
  {
    slug: "optical-isomers",
    poster: "/3d-posters/coordination-compounds/optical-isomers.webp",
    title: ABOUT["optical-isomers"].title,
    category: "Isomerism",
    formula: "[Co(en)₃]³⁺",
    description:
      "Hold a complex up to a mirror, then try to place the image on the original.",
    component: dynamic(() => import("./optical-isomers")),
  },
  {
    slug: "valence-bond",
    poster: "/3d-posters/coordination-compounds/valence-bond.webp",
    title: ABOUT["valence-bond"].title,
    category: "Bonding Theories",
    formula: "dsp² · sp³ · d²sp³ · sp³d²",
    description:
      "Follow each electron as strong and weak ligands decide the hybridisation, shape and magnetism.",
    component: dynamic(() => import("./valence-bond")),
  },
  {
    slug: "crystal-field",
    poster: "/3d-posters/coordination-compounds/crystal-field.webp",
    title: ABOUT["crystal-field"].title,
    category: "Bonding Theories",
    formula: "t₂g and e_g",
    description:
      "See the five d orbitals, then bring in ligands and watch the energies split in octahedral and tetrahedral fields.",
    component: dynamic(() => import("./crystal-field")),
  },
  {
    slug: "spin-states",
    poster: "/3d-posters/coordination-compounds/spin-states.webp",
    title: ABOUT["spin-states"].title,
    category: "Bonding Theories",
    formula: "Δo and P",
    description:
      "Turn up the ligand field and watch electrons choose between climbing and pairing.",
    component: dynamic(() => import("./spin-states")),
  },
  {
    slug: "complex-colour",
    poster: "/3d-posters/coordination-compounds/complex-colour.webp",
    title: ABOUT["complex-colour"].title,
    category: "Bonding Theories",
    formula: "Absorbed ⇌ seen",
    description:
      "Spin the colour wheel to link absorbed and seen colours, and heat blue vitriol until it turns white.",
    component: dynamic(() => import("./complex-colour")),
  },
  {
    slug: "metal-carbonyls",
    poster: "/3d-posters/coordination-compounds/metal-carbonyls.webp",
    title: ABOUT["metal-carbonyls"].title,
    category: "Carbonyls and Stability",
    formula: "M ⇄ CO",
    description:
      "Watch electrons go from carbon to metal and back again, then compare the shapes of carbonyls.",
    component: dynamic(() => import("./metal-carbonyls")),
  },
  {
    slug: "complex-stability",
    poster: "/3d-posters/coordination-compounds/complex-stability.webp",
    title: ABOUT["complex-stability"].title,
    category: "Carbonyls and Stability",
    formula: "β = K₁K₂K₃K₄",
    description:
      "Add ligands one at a time as K falls, and see why chelate rings hold on.",
    component: dynamic(() => import("./complex-stability")),
  },
  {
    slug: "complexes-in-use",
    poster: "/3d-posters/coordination-compounds/complexes-in-use.webp",
    title: ABOUT["complexes-in-use"].title,
    category: "Applications",
    formula: "Haemoglobin · Ni(CO)₄ · cisplatin",
    description:
      "Oxygen on haemoglobin, pure nickel by the Mond process, gold from cyanide, and cisplatin gripping DNA.",
    component: dynamic(() => import("./complexes-in-use")),
  },
];
