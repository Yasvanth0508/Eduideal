import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const potential3DModels: Model3DItem[] = [
  {
    slug: "potential-hill",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/potential-hill.webp",
    title: "The Potential Hill",
    category: "1.1–1.5 · Electric potential",
    formula: "V = kq / r",
    description:
      "Push a test charge up the hill of a charge and find that the path does not matter.",
    component: dynamic(() => import("./potential-hill")),
  },
  {
    slug: "dipole-potential",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/dipole-potential.webp",
    title: "Walk Around a Dipole",
    category: "2.1–2.3 · Dipole",
    formula: "V = kp cosθ / r²",
    description:
      "Move round a dipole and watch the two shares of the potential add or cancel.",
    component: dynamic(() => import("./dipole-potential")),
  },
  {
    slug: "adding-potentials",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/adding-potentials.webp",
    title: "Adding Potentials Like Money",
    category: "3.1 · System of charges",
    formula: "V = k Σ q / r",
    description:
      "Add positive and negative shares from three charges at one point.",
    component: dynamic(() => import("./adding-potentials")),
  },
  {
    slug: "field-is-slope",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/field-is-slope.webp",
    title: "The Field Is a Slope",
    category: "3.2–3.3 · Field and potential",
    formula: "E = −dV / dr",
    description: "Make the potential ramp steeper and see the field grow.",
    component: dynamic(() => import("./field-is-slope")),
  },
  {
    slug: "charged-spheres",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/charged-spheres.webp",
    title: "Inside Two Charged Spheres",
    category: "4.1–4.2 · Spheres",
    formula: "V = kQ / r",
    description:
      "Walk with a probe from outside to the centre of a conductor and of an insulator.",
    component: dynamic(() => import("./charged-spheres")),
  },
  {
    slug: "equipotential-surfaces",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/equipotential-surfaces.webp",
    title: "Gallery of Equipotential Surfaces",
    category: "4.3–4.5 · Equipotential surfaces",
    formula: "W = 0 along a surface",
    description:
      "Spheres, cylinders, ovals and planes, each crossed by field lines at right angles.",
    component: dynamic(() => import("./equipotential-surfaces")),
  },
  {
    slug: "assemble-charges",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/assemble-charges.webp",
    title: "Bringing Charges Together",
    category: "5.1–5.4 · Potential energy",
    formula: "U = k q₁q₂ / r",
    description: "Bring charges from far away and watch the stored energy.",
    component: dynamic(() => import("./assemble-charges")),
  },
  {
    slug: "dipole-in-a-field",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/dipole-in-a-field.webp",
    title: "Dipole in a Field: Turn and Settle",
    category: "5.5–5.6 · Dipole energy",
    formula: "U = −pE cosθ",
    description:
      "Turn a dipole, feel the torque and let it swing around the stable position.",
    component: dynamic(() => import("./dipole-in-a-field")),
  },
  {
    slug: "charge-vessels",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/charge-vessels.webp",
    title: "Capacitance as the Width of a Vessel",
    category: "6.1–6.3 · Capacitance",
    formula: "C = Q / V",
    description:
      "Pour charge into narrow and wide vessels, then let a sphere grow.",
    component: dynamic(() => import("./charge-vessels")),
  },
  {
    slug: "parallel-plates",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/parallel-plates.webp",
    title: "The Parallel Plate Capacitor",
    category: "6.4 · Parallel plates",
    formula: "C = ε₀A / d",
    description:
      "Add the fields of two plates and change their area and distance.",
    component: dynamic(() => import("./parallel-plates")),
  },
  {
    slug: "dielectric-slab",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/dielectric-slab.webp",
    title: "Pushing in a Dielectric Slab",
    category: "7.1, 10.3–10.4 · Dielectric slab",
    formula: "C = Kε₀A / d",
    description:
      "Slide in a slab with the battery connected and removed, and see what changes.",
    component: dynamic(() => import("./dielectric-slab")),
  },
  {
    slug: "capacitor-combinations",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/capacitor-combinations.webp",
    title: "Capacitors in Series and Parallel",
    category: "7.2 · Combinations",
    formula: "Same Q or same V",
    description: "See how charge and voltage are shared by three capacitors.",
    component: dynamic(() => import("./capacitor-combinations")),
  },
  {
    slug: "capacitor-energy",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/capacitor-energy.webp",
    title: "Energy Hidden in the Field",
    category: "8.1, 8.3, 10.5 · Stored energy",
    formula: "U = ½ QV",
    description:
      "Charge a capacitor step by step and pack its energy into cubes.",
    component: dynamic(() => import("./capacitor-energy")),
  },
  {
    slug: "conductor-in-a-field",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/conductor-in-a-field.webp",
    title: "Why the Field Is Zero in a Conductor",
    category: "8.2 · Conductors",
    formula: "E = 0 inside",
    description:
      "Watch electrons rearrange until the field inside a metal vanishes.",
    component: dynamic(() => import("./conductor-in-a-field")),
  },
  {
    slug: "charge-sharing",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/charge-sharing.webp",
    title: "Two Conductors Share Their Charge",
    category: "8.4, 10.6 · Redistribution",
    formula: "V = (q₁ + q₂) / (C₁ + C₂)",
    description:
      "Join two charged conductors and find the common potential and the lost energy.",
    component: dynamic(() => import("./charge-sharing")),
  },
  {
    slug: "dielectric-molecules",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/dielectric-molecules.webp",
    title: "Molecules in an Electric Field",
    category: "9.1–9.3 · Polarisation",
    formula: "Polar and non-polar",
    description: "Stretch non-polar molecules and line up polar ones.",
    component: dynamic(() => import("./dielectric-molecules")),
  },
  {
    slug: "polarised-slab",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/polarised-slab.webp",
    title: "How a Dielectric Weakens the Field",
    category: "9.4–9.6 · χ and K",
    formula: "K = 1 + χ",
    description:
      "Charges on the faces of a slab make a field against the field.",
    component: dynamic(() => import("./polarised-slab")),
  },
  {
    slug: "breakdown-spark",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/breakdown-spark.webp",
    title: "When an Insulator Gives Up",
    category: "9.7 · Dielectric strength",
    formula: "E > E_max",
    description:
      "Raise the voltage until a spark jumps, then try a better insulator.",
    component: dynamic(() => import("./breakdown-spark")),
  },
  {
    slug: "zero-potential",
    poster:
      "/3d-posters/electrostatic-potential-and-capacitance/zero-potential.webp",
    title: "Hunt for Zero Potential",
    category: "10.1–10.2 · Problems",
    formula: "V₁ + V₂ = 0",
    description:
      "Slide a probe along the line of two charges and find both points of zero potential.",
    component: dynamic(() => import("./zero-potential")),
  },
];
