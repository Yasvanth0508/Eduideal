import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const atoms3DModels: Model3DItem[] = [
  {
    slug: "watermelon-atom",
    poster: "/3d-posters/atoms/watermelon-atom.webp",
    title: "The Watermelon Atom",
    category: "1.2 · Thomson model",
    formula: "Positive charge everywhere",
    description:
      "Compare a cut watermelon with Thomson's atom, then see the charge shrink to a nucleus.",
    component: dynamic(() => import("./watermelon-atom")),
  },
  {
    slug: "powers-of-ten",
    poster: "/3d-posters/atoms/powers-of-ten.webp",
    title: "Zoom into a Gold Atom",
    category: "1.1 and 3.1 · Size of the atom",
    formula: "10⁻² m → 10⁻¹⁴ m",
    description:
      "Fly from a gold coin through a hair, the foil and one atom down to the nucleus.",
    component: dynamic(() => import("./powers-of-ten")),
  },
  {
    slug: "gold-foil",
    poster: "/3d-posters/atoms/gold-foil.webp",
    title: "The Gold Foil Experiment",
    category: "2.1–2.2 · Scattering",
    formula: "1 in 8000 turns back",
    description:
      "Follow the α-particles from the lead block to the flashes and turn the microscope yourself.",
    component: dynamic(() => import("./gold-foil")),
  },
  {
    slug: "inside-the-foil",
    poster: "/3d-posters/atoms/inside-the-foil.webp",
    title: "Inside the Gold Foil",
    category: "2.2–2.4 · Conclusion",
    formula: "Empty space and tiny nuclei",
    description:
      "Shoot α-particles through Thomson's atoms and through Rutherford's atoms and compare.",
    component: dynamic(() => import("./inside-the-foil")),
  },
  {
    slug: "angle-counter",
    poster: "/3d-posters/atoms/angle-counter.webp",
    title: "Counting the Flashes",
    category: "2.3 · Graph",
    formula: "Number against angle",
    description:
      "Seventeen glowing towers show how fast the number of particles falls with the angle.",
    component: dynamic(() => import("./angle-counter")),
  },
  {
    slug: "stadium-atom",
    poster: "/3d-posters/atoms/stadium-atom.webp",
    title: "A Pea in a Stadium",
    category: "3.1 · Rutherford's atom",
    formula: "Atom : nucleus = 10 000 : 1",
    description:
      "Stand in a floodlit stadium and look for the nucleus, a pea on the centre spot.",
    component: dynamic(() => import("./stadium-atom")),
  },
  {
    slug: "falling-electron",
    poster: "/3d-posters/atoms/falling-electron.webp",
    title: "The Falling Electron",
    category: "3.2 · Drawbacks",
    formula: "Accelerated charges radiate",
    description:
      "Watch the electron spiral into the nucleus while its light runs from red to violet.",
    component: dynamic(() => import("./falling-electron")),
  },
  {
    slug: "coulomb-hill",
    poster: "/3d-posters/atoms/coulomb-hill.webp",
    title: "The Electric Hill",
    category: "4.1 · Closest approach",
    formula: "½mv² = 2Ze² / 4πε₀r₀",
    description:
      "Let an α-particle climb the hill of the nucleus, stop for a moment and roll back.",
    component: dynamic(() => import("./coulomb-hill")),
  },
  {
    slug: "aim-the-alpha",
    poster: "/3d-posters/atoms/aim-the-alpha.webp",
    title: "Aim the α-Particle",
    category: "4.2–4.3 · Impact parameter",
    formula: "b and θ",
    description:
      "Change the impact parameter, watch the real path and find out why head-on hits are rare.",
    component: dynamic(() => import("./aim-the-alpha")),
  },
  {
    slug: "orbit-balance",
    poster: "/3d-posters/atoms/orbit-balance.webp",
    title: "What Holds the Electron?",
    category: "5.1–5.3 · Electron orbits",
    formula: "Fₑ = mv²/r",
    description:
      "Swing a stone on a string, let go, and then do the same with an electron.",
    component: dynamic(() => import("./orbit-balance")),
  },
  {
    slug: "energy-funnel",
    poster: "/3d-posters/atoms/energy-funnel.webp",
    title: "The Energy Funnel",
    category: "5.4–5.6, 7.5 · Energies",
    formula: "E = K + U",
    description:
      "Let the electron run in a funnel, compare its three energies and set it free with 13.6 eV.",
    component: dynamic(() => import("./energy-funnel")),
  },
  {
    slug: "three-postulates",
    poster: "/3d-posters/atoms/three-postulates.webp",
    title: "Bohr's Three Postulates",
    category: "6.1 · Bohr's model",
    formula: "mvr = nh/2π, E₂ − E₁ = hν",
    description:
      "Quiet orbits, whole packets of angular momentum and jumps with light, one after another.",
    component: dynamic(() => import("./three-postulates")),
  },
  {
    slug: "bohr-radii",
    poster: "/3d-posters/atoms/bohr-radii.webp",
    title: "How Large Are the Orbits?",
    category: "6.2 · Bohr radius",
    formula: "r = 0.529 n²/Z Å",
    description:
      "Measure the orbits with sticks of 0.529 Å and add protons to shrink them.",
    component: dynamic(() => import("./bohr-radii")),
  },
  {
    slug: "standing-wave",
    poster: "/3d-posters/atoms/standing-wave.webp",
    title: "The Electron Wave",
    category: "6.3 · De Broglie",
    formula: "2πr = nλ",
    description:
      "Bend a vibrating string around the nucleus and find out why only whole numbers survive.",
    component: dynamic(() => import("./standing-wave")),
  },
  {
    slug: "electron-race",
    poster: "/3d-posters/atoms/electron-race.webp",
    title: "The Electron Race",
    category: "7.1 · Velocity",
    formula: "v = 2.188 × 10⁶ Z/n m/s",
    description:
      "Three electrons race on a straight track and in their orbits. The first orbit always wins.",
    component: dynamic(() => import("./electron-race")),
  },
  {
    slug: "energy-staircase",
    poster: "/3d-posters/atoms/energy-staircase.webp",
    title: "The Energy Staircase",
    category: "7.2–7.4 · Energy levels",
    formula: "Eₙ = −13.6/n² eV",
    description:
      "Lift the electron with photons, find out which energies fit and set it free with 13.6 eV.",
    component: dynamic(() => import("./energy-staircase")),
  },
  {
    slug: "spectrum-lab",
    poster: "/3d-posters/atoms/spectrum-lab.webp",
    title: "The Spectrum Lab",
    category: "8.1 · Types of spectra",
    formula: "Bright lines and dark lines",
    description:
      "Split the light of hydrogen with a prism, make dark lines and identify an unknown gas.",
    component: dynamic(() => import("./spectrum-lab")),
  },
  {
    slug: "jump-and-shine",
    poster: "/3d-posters/atoms/jump-and-shine.webp",
    title: "Jump and Shine",
    category: "8.2 · Wave number",
    formula: "1/λ = R(1/n₁² − 1/n₂²)",
    description:
      "Choose two shells. The photon flies to a ruler and marks its wavelength.",
    component: dynamic(() => import("./jump-and-shine")),
  },
  {
    slug: "series-tower",
    poster: "/3d-posters/atoms/series-tower.webp",
    title: "The Tower of Series",
    category: "9.1–9.6 · Spectral series",
    formula: "Lyman to Pfund",
    description:
      "Electrons fall down the energy levels and build all five series with their spectra.",
    component: dynamic(() => import("./series-tower")),
  },
  {
    slug: "where-bohr-fails",
    poster: "/3d-posters/atoms/where-bohr-fails.webp",
    title: "Where Bohr's Model Fails",
    category: "10.1 · Limitations",
    formula: "Four open questions",
    description:
      "Two electrons, split lines, ellipses, brightness and the electron cloud of today.",
    component: dynamic(() => import("./where-bohr-fails")),
  },
];
