import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const dualNature3DModels: Model3DItem[] = [
  {
    slug: "four-ways-out",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/four-ways-out.webp",
    title: "Four Ways Out of a Metal",
    category: "1.1–1.5 · Electron emission",
    formula: "Energy in → electron out",
    description:
      "Heat the metal, light it up, pull with a field or shoot at it, and watch the electrons escape.",
    component: dynamic(() => import("./four-ways-out")),
  },
  {
    slug: "energy-pits",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/energy-pits.webp",
    title: "How Deep Is the Pit?",
    category: "2.1 · Work function",
    formula: "φ₀ = minimum energy to escape",
    description:
      "Give the same energy to electrons in three metals and see which one jumps out.",
    component: dynamic(() => import("./energy-pits")),
  },
  {
    slug: "light-switch",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/light-switch.webp",
    title: "Light Makes a Current",
    category: "2.2 · Photoelectric effect",
    formula: "Light energy → electric energy",
    description:
      "Walk through the beam of a burglar alarm and stop the photocurrent.",
    component: dynamic(() => import("./light-switch")),
  },
  {
    slug: "hertz-spark",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/hertz-spark.webp",
    title: "Hertz and the Stronger Spark",
    category: "3.1–3.3 · Hertz",
    formula: "Ultraviolet light → stronger spark",
    description:
      "Repeat the discovery of 1887 with a spark sender, a loop and an arc lamp.",
    component: dynamic(() => import("./hertz-spark")),
  },
  {
    slug: "zinc-plate",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/zinc-plate.webp",
    title: "The Zinc Plate of Hallwachs",
    category: "4.1 · Hallwachs",
    formula: "Zinc + ultraviolet light",
    description:
      "Light up a negative, a neutral and a positive plate and read the gold leaves.",
    component: dynamic(() => import("./zinc-plate")),
  },
  {
    slug: "photo-tube",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/photo-tube.webp",
    title: "The Photoelectric Tube",
    category: "4.2, 5.1–5.3, 8.2 · Experiment",
    formula: "eV₀ = Kₘₐₓ",
    description:
      "Work with the full apparatus: collect the electrons, stop them, switch the light off.",
    component: dynamic(() => import("./photo-tube")),
  },
  {
    slug: "two-knobs",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/two-knobs.webp",
    title: "Two Knobs: Intensity and Frequency",
    category: "6.1, 6.2, 8.3, 8.4 · Laws",
    formula: "How many? How fast?",
    description:
      "Change only the intensity or only the frequency while the graph draws itself.",
    component: dynamic(() => import("./two-knobs")),
  },
  {
    slug: "which-metal",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/which-metal.webp",
    title: "Which Metal Answers?",
    category: "6.2, 7.3 · Threshold frequency",
    formula: "ν₀ = φ₀/h",
    description:
      "Shine every colour on caesium, sodium and platinum and find their thresholds.",
    component: dynamic(() => import("./which-metal")),
  },
  {
    slug: "no-waiting",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/no-waiting.webp",
    title: "Who Is Faster, Wave or Photon?",
    category: "6.3, 9.3 · No time lag",
    formula: "Delay < 10⁻⁹ s",
    description:
      "A race between the wave picture and the photon picture of light.",
    component: dynamic(() => import("./no-waiting")),
  },
  {
    slug: "photon-budget",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/photon-budget.webp",
    title: "Where Does the Photon's Energy Go?",
    category: "7.1–7.3 · Einstein's equation",
    formula: "hν = φ₀ + Kₘₐₓ",
    description:
      "Split the energy of a photon into the exit fee and the kinetic energy.",
    component: dynamic(() => import("./photon-budget")),
  },
  {
    slug: "steady-graphs",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/steady-graphs.webp",
    title: "What Changes and What Stays?",
    category: "8.1, 8.6, 8.7, 8.9 · Graphs",
    formula: "I ∝ intensity",
    description:
      "Four graphs that grow with the light in front of you, or stay perfectly flat.",
    component: dynamic(() => import("./steady-graphs")),
  },
  {
    slug: "parallel-lines",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/parallel-lines.webp",
    title: "Parallel Lines of Two Metals",
    category: "8.5, 8.8 · Graphs",
    formula: "Slope = h/e",
    description:
      "Slide through the spectrum and read thresholds, slope and work function.",
    component: dynamic(() => import("./parallel-lines")),
  },
  {
    slug: "photon-shower",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/photon-shower.webp",
    title: "A Shower of Photons",
    category: "9.1 · Photon energy",
    formula: "E = hν",
    description: "Compare two lamps: more photons or bigger photons?",
    component: dynamic(() => import("./photon-shower")),
  },
  {
    slug: "photon-facts",
    poster: "/3d-posters/dual-nature-of-radiation-and-matter/photon-facts.webp",
    title: "What Kind of Particle Is a Photon?",
    category: "9.2 · Properties of photons",
    formula: "p = h/λ, m₀ = 0",
    description:
      "Test its charge between two plates, its speed in glass and its mass.",
    component: dynamic(() => import("./photon-facts")),
  },
  {
    slug: "electron-slits",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/electron-slits.webp",
    title: "Particle or Wave? Ask the Electron",
    category: "10.1 · Matter waves",
    formula: "Electron = particle and wave",
    description:
      "Send electrons one by one through two slits and wait for the stripes.",
    component: dynamic(() => import("./electron-slits")),
  },
  {
    slug: "de-broglie-ruler",
    poster:
      "/3d-posters/dual-nature-of-radiation-and-matter/de-broglie-ruler.webp",
    title: "The Wavelength of Matter",
    category: "10.2, 10.3 · De Broglie",
    formula: "λ = h/p",
    description:
      "Measure the wave of an electron with a row of atoms, then try a cricket ball.",
    component: dynamic(() => import("./de-broglie-ruler")),
  },
];
