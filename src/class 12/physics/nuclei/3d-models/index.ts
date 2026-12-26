import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const nuclei3DModels: Model3DItem[] = [
  {
    slug: "zoom-to-nucleus",
    poster: "/3d-posters/nuclei/zoom-to-nucleus.webp",
    title: "Dive into a Gold Atom",
    category: "1.2, 3.2 · Atom and nucleus",
    formula: "r_atom : r_nucleus ≈ 10⁴ : 1",
    description:
      "Zoom 10 000 times through the electron shells until you reach the nucleus.",
    component: dynamic(() => import("./zoom-to-nucleus")),
  },
  {
    slug: "build-a-nucleus",
    poster: "/3d-posters/nuclei/build-a-nucleus.webp",
    title: "Build Your Own Nucleus",
    category: "1.1, 4.2 · Z, N and A",
    formula: "A = Z + N",
    description:
      "Add protons and neutrons, name the element and find out if the nucleus is stable.",
    component: dynamic(() => import("./build-a-nucleus")),
  },
  {
    slug: "finding-the-neutron",
    poster: "/3d-posters/nuclei/finding-the-neutron.webp",
    title: "Chadwick Finds the Neutron",
    category: "1.2 · Discovery",
    formula: "m_n ≈ m_p",
    description:
      "Repeat the experiment of 1932: rays without charge that knock out protons.",
    component: dynamic(() => import("./finding-the-neutron")),
  },
  {
    slug: "nuclear-family",
    poster: "/3d-posters/nuclei/nuclear-family.webp",
    title: "Isotopes, Isotones, Isobars",
    category: "2.1–2.4 · Nuclides",
    formula: "N = A − Z",
    description: "Sort the nucleons into stacks and see at once what is equal.",
    component: dynamic(() => import("./nuclear-family")),
  },
  {
    slug: "weigh-an-atom",
    poster: "/3d-posters/nuclei/weigh-an-atom.webp",
    title: "How to Weigh an Atom",
    category: "2.1, 3.1 · Atomic mass unit",
    formula: "1 u = m(¹²C) / 12",
    description:
      "Cut carbon into 12 parts and sort chlorine ions in a mass spectrometer.",
    component: dynamic(() => import("./weigh-an-atom")),
  },
  {
    slug: "size-of-nuclei",
    poster: "/3d-posters/nuclei/size-of-nuclei.webp",
    title: "The Growing Drop",
    category: "3.2 · Size of the nucleus",
    formula: "R = R₀ A^(1/3)",
    description:
      "Let a nucleus grow from 1 to 238 nucleons and follow its radius.",
    component: dynamic(() => import("./size-of-nuclei")),
  },
  {
    slug: "nuclear-density",
    poster: "/3d-posters/nuclei/nuclear-density.webp",
    title: "The Densest Matter on Earth",
    category: "4.1 · Nuclear density",
    formula: "ρ = 3m / (4πR₀³)",
    description:
      "Weigh one small cube of nuclear matter against the Great Pyramid.",
    component: dynamic(() => import("./nuclear-density")),
  },
  {
    slug: "three-decays",
    poster: "/3d-posters/nuclei/three-decays.webp",
    title: "Three Ways to Decay",
    category: "4.3 · Radioactivity",
    formula: "α, β, γ",
    description:
      "Watch a nucleus throw out a helium nucleus, an electron or a gamma photon.",
    component: dynamic(() => import("./three-decays")),
  },
  {
    slug: "valley-of-stability",
    poster: "/3d-posters/nuclei/valley-of-stability.webp",
    title: "The Valley of Stability",
    category: "4.2, 5.1 · Stable nuclei",
    formula: "N ≥ Z",
    description:
      "Roll unstable nuclei down the walls of a landscape, one decay at a time.",
    component: dynamic(() => import("./valley-of-stability")),
  },
  {
    slug: "missing-mass",
    poster: "/3d-posters/nuclei/missing-mass.webp",
    title: "The Mystery of the Missing Mass",
    category: "5.2, 7.1 · Mass defect",
    formula: "E_b = Δm × 931.5 MeV",
    description: "Join nucleons, weigh the result and find the missing mass.",
    component: dynamic(() => import("./missing-mass")),
  },
  {
    slug: "mass-to-energy",
    poster: "/3d-posters/nuclei/mass-to-energy.webp",
    title: "One Gram and a Train of Coal",
    category: "5.3, 9.1 · E = mc²",
    formula: "E = mc²",
    description:
      "Compare one gram of mass with a train of coal, and fission with fusion.",
    component: dynamic(() => import("./mass-to-energy")),
  },
  {
    slug: "binding-curve",
    poster: "/3d-posters/nuclei/binding-curve.webp",
    title: "The Mountain of Stability",
    category: "6.1–6.2 · Binding energy curve",
    formula: "E_bn = E_b / A",
    description:
      "Walk along the curve and climb it from both sides by fusion and fission.",
    component: dynamic(() => import("./binding-curve")),
  },
  {
    slug: "nuclear-glue",
    poster: "/3d-posters/nuclei/nuclear-glue.webp",
    title: "The Strongest Glue in Nature",
    category: "7.2–7.3 · Nuclear force",
    formula: "r₀ ≈ 0.8 fm",
    description:
      "Move two nucleons together and feel how the force pulls and pushes.",
    component: dynamic(() => import("./nuclear-glue")),
  },
  {
    slug: "split-uranium",
    poster: "/3d-posters/nuclei/split-uranium.webp",
    title: "Split a Uranium Nucleus",
    category: "8.1–8.2 · Fission",
    formula: "²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n",
    description:
      "One neutron makes a drop of 236 nucleons swing, stretch and break.",
    component: dynamic(() => import("./split-uranium")),
  },
  {
    slug: "fuse-hydrogen",
    poster: "/3d-posters/nuclei/fuse-hydrogen.webp",
    title: "Fuse Two Hydrogen Nuclei",
    category: "8.1–8.2 · Fusion",
    formula: "²H + ³H → ⁴He + n",
    description:
      "Roll a proton up the electric hill and let the nuclear force catch it.",
    component: dynamic(() => import("./fuse-hydrogen")),
  },
  {
    slug: "inside-the-sun",
    poster: "/3d-posters/nuclei/inside-the-sun.webp",
    title: "The Fire inside the Sun",
    category: "8.3 · Proton-proton cycle",
    formula: "4 ¹H → ⁴He + 26.7 MeV",
    description:
      "Four steps from hydrogen to helium, and a look into the core of the sun.",
    component: dynamic(() => import("./inside-the-sun")),
  },
  {
    slug: "chain-reaction",
    poster: "/3d-posters/nuclei/chain-reaction.webp",
    title: "The Chain Reaction",
    category: "9.2, 10.1 · Types of fission",
    formula: "1 → 2 → 4 → 8",
    description:
      "Start with one neutron. Let the reaction explode or tame it with control rods.",
    component: dynamic(() => import("./chain-reaction")),
  },
  {
    slug: "nuclear-reactor",
    poster: "/3d-posters/nuclei/nuclear-reactor.webp",
    title: "Inside a Nuclear Power Plant",
    category: "9.3, 10.1–10.2 · Reactor",
    formula: "Heat → steam → electricity",
    description:
      "Follow the heat from the uranium core to the lights of a town.",
    component: dynamic(() => import("./nuclear-reactor")),
  },
  {
    slug: "neutron-factory",
    poster: "/3d-posters/nuclei/neutron-factory.webp",
    title: "Neutrons at Work",
    category: "10.2 · Uses of a reactor",
    formula: "⁵⁹Co + n → ⁶⁰Co",
    description: "Make a radioisotope, scan a patient and look into a crystal.",
    component: dynamic(() => import("./neutron-factory")),
  },
  {
    slug: "tokamak",
    poster: "/3d-posters/nuclei/tokamak.webp",
    title: "A Star in a Magnetic Cage",
    category: "10.3 · Controlled fusion",
    formula: "T ≈ 10⁸ K",
    description: "Heat a ring of plasma and hold it with magnetic coils.",
    component: dynamic(() => import("./tokamak")),
  },
];
