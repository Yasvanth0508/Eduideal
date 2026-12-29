import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const charges3DModels: Model3DItem[] = [
  {
    slug: "rub-to-charge",
    poster: "/3d-posters/electric-charges-and-fields/rub-to-charge.webp",
    title: "Rub and Charge",
    category: "1.5, 1.6, 2.4 · Charging by friction",
    formula: "Q = ne",
    description:
      "Rub glass with silk and hair with a comb, and follow every electron.",
    component: dynamic(() => import("./rub-to-charge")),
  },
  {
    slug: "attract-or-repel",
    poster: "/3d-posters/electric-charges-and-fields/attract-or-repel.webp",
    title: "Attract or Repel?",
    category: "2.1 · Fundamental law",
    formula: "Like repel, unlike attract",
    description:
      "Charge two hanging balls and watch them swing apart or together.",
    component: dynamic(() => import("./attract-or-repel")),
  },
  {
    slug: "who-lets-charge-pass",
    poster: "/3d-posters/electric-charges-and-fields/who-lets-charge-pass.webp",
    title: "Who Lets Charge Pass?",
    category: "2.3 · Materials",
    formula: "Free electrons",
    description:
      "Send electrons through copper, glass and silicon, and heat the silicon.",
    component: dynamic(() => import("./who-lets-charge-pass")),
  },
  {
    slug: "charge-by-induction",
    poster: "/3d-posters/electric-charges-and-fields/charge-by-induction.webp",
    title: "Charge Without Touching",
    category: "2.4 · Induction and conduction",
    formula: "No contact, opposite sign",
    description:
      "Charge two spheres by induction, step by step, and compare with touching.",
    component: dynamic(() => import("./charge-by-induction")),
  },
  {
    slug: "charge-in-steps",
    poster: "/3d-posters/electric-charges-and-fields/charge-in-steps.webp",
    title: "Charge Comes in Steps",
    category: "3.2 · Properties of charge",
    formula: "q = ne",
    description:
      "Climb the staircase of charge and add charges with their signs.",
    component: dynamic(() => import("./charge-in-steps")),
  },
  {
    slug: "coulomb-force",
    poster: "/3d-posters/electric-charges-and-fields/coulomb-force.webp",
    title: "The Force Between Two Charges",
    category: "4.1, 4.2, 4.5 · Coulomb's law",
    formula: "F = k|q₁q₂|/r²",
    description:
      "Change both charges and their distance, then see the law as vectors.",
    component: dynamic(() => import("./coulomb-force")),
  },
  {
    slug: "torsion-balance",
    poster: "/3d-posters/electric-charges-and-fields/torsion-balance.webp",
    title: "Coulomb's Torsion Balance",
    category: "4.1, 4.3 · The experiment",
    formula: "Half the charge, half the force",
    description: "Repeat the experiment of 1785 with a twisted silver wire.",
    component: dynamic(() => import("./torsion-balance")),
  },
  {
    slug: "charges-in-water",
    poster: "/3d-posters/electric-charges-and-fields/charges-in-water.webp",
    title: "Charges in a Medium",
    category: "5.1–5.3 · Dielectric constant",
    formula: "Fₘ = F₀/K",
    description:
      "Fill the tank with water and see why the force becomes 80 times weaker.",
    component: dynamic(() => import("./charges-in-water")),
  },
  {
    slug: "electric-or-gravity",
    poster: "/3d-posters/electric-charges-and-fields/electric-or-gravity.webp",
    title: "Electric Force or Gravity?",
    category: "5.4 · Two forces compared",
    formula: "Fₑ/F_g = 2.4 × 10³⁹",
    description:
      "Search for the arrow of gravity between an electron and a proton.",
    component: dynamic(() => import("./electric-or-gravity")),
  },
  {
    slug: "adding-forces",
    poster: "/3d-posters/electric-charges-and-fields/adding-forces.webp",
    title: "Add the Forces",
    category: "6.1–6.3 · Superposition",
    formula: "F₁ = F₁₂ + F₁₃ + …",
    description:
      "Build the parallelogram of two forces and balance three charges.",
    component: dynamic(() => import("./adding-forces")),
  },
  {
    slug: "feel-the-field",
    poster: "/3d-posters/electric-charges-and-fields/feel-the-field.webp",
    title: "Feel the Electric Field",
    category: "7.1–7.4, 7.7 · Electric field",
    formula: "E = F/q₀",
    description:
      "Carry a test charge around, then see the field in all directions.",
    component: dynamic(() => import("./feel-the-field")),
  },
  {
    slug: "fields-add-up",
    poster: "/3d-posters/electric-charges-and-fields/fields-add-up.webp",
    title: "Fields Add Up",
    category: "7.5 · Several charges",
    formula: "E = E₁ + E₂",
    description:
      "Move the point P through the field of two charges and add the arrows.",
    component: dynamic(() => import("./fields-add-up")),
  },
  {
    slug: "spread-the-charge",
    poster: "/3d-posters/electric-charges-and-fields/spread-the-charge.webp",
    title: "Spread the Charge",
    category: "7.6 · Charge densities",
    formula: "λ, σ and ρ",
    description:
      "Spread charge along a wire, over a surface and through a ball.",
    component: dynamic(() => import("./spread-the-charge")),
  },
  {
    slug: "field-lines",
    poster: "/3d-posters/electric-charges-and-fields/field-lines.webp",
    title: "Field Lines in Space",
    category: "8.1, 8.2 · Field lines",
    formula: "From + to −",
    description:
      "Fly around the field lines of one charge, two charges and a metal plate.",
    component: dynamic(() => import("./field-lines")),
  },
  {
    slug: "piece-by-piece",
    poster: "/3d-posters/electric-charges-and-fields/piece-by-piece.webp",
    title: "Add Every Little Piece",
    category: "8.3 · Continuous charge",
    formula: "E = k∫dq/r²",
    description:
      "Cut a charged rod and a ring into pieces and add their small fields.",
    component: dynamic(() => import("./piece-by-piece")),
  },
  {
    slug: "dipoles-everywhere",
    poster: "/3d-posters/electric-charges-and-fields/dipoles-everywhere.webp",
    title: "Dipoles Everywhere",
    category: "9.1–9.3 · Dipole moment",
    formula: "p = q × 2a",
    description: "Stretch a dipole, see its field, and bend a water molecule.",
    component: dynamic(() => import("./dipoles-everywhere")),
  },
  {
    slug: "dipole-field",
    poster: "/3d-posters/electric-charges-and-fields/dipole-field.webp",
    title: "The Field of a Dipole",
    category: "9.4–9.6 · Axis and equator",
    formula: "2kp/r³ and kp/r³",
    description:
      "Add the fields of both charges on the axis and on the equatorial line.",
    component: dynamic(() => import("./dipole-field")),
  },
  {
    slug: "dipole-turns",
    poster: "/3d-posters/electric-charges-and-fields/dipole-turns.webp",
    title: "The Field Turns the Dipole",
    category: "9.7–9.9 · Torque",
    formula: "τ = pE sin θ",
    description:
      "Turn a dipole, let it swing, and pull it with an uneven field.",
    component: dynamic(() => import("./dipole-turns")),
  },
  {
    slug: "flux-window",
    poster: "/3d-posters/electric-charges-and-fields/flux-window.webp",
    title: "Flux Through a Window",
    category: "10.1, 10.2 · Electric flux",
    formula: "φ = EA cos θ",
    description:
      "Tilt a window in the field and count the lines that pass through.",
    component: dynamic(() => import("./flux-window")),
  },
  {
    slug: "closed-surface",
    poster: "/3d-posters/electric-charges-and-fields/closed-surface.webp",
    title: "The Closed Surface",
    category: "10.3–10.6 · Gauss's theorem",
    formula: "φ = q/ε₀",
    description:
      "Bend a surface round a charge and find out that the flux never changes.",
    component: dynamic(() => import("./closed-surface")),
  },
  {
    slug: "wire-and-cylinder",
    poster: "/3d-posters/electric-charges-and-fields/wire-and-cylinder.webp",
    title: "A Charged Wire and a Cylinder",
    category: "10.7 · Long wire",
    formula: "E = λ/2πε₀r",
    description: "Put a Gaussian cylinder round a charged wire, step by step.",
    component: dynamic(() => import("./wire-and-cylinder")),
  },
  {
    slug: "charged-sheets",
    poster: "/3d-posters/electric-charges-and-fields/charged-sheets.webp",
    title: "Charged Sheets",
    category: "10.8, 10.9 · Plane sheets",
    formula: "E = σ/2ε₀",
    description:
      "Push a cylinder through a sheet, then set two sheets side by side.",
    component: dynamic(() => import("./charged-sheets")),
  },
  {
    slug: "shell-and-ball",
    poster: "/3d-posters/electric-charges-and-fields/shell-and-ball.webp",
    title: "Charged Shell and Charged Ball",
    category: "10.10, 10.11 · Spheres",
    formula: "Inside 0 or ∝ r, outside 1/r²",
    description:
      "Shrink the Gaussian surface through a hollow shell and a solid ball.",
    component: dynamic(() => import("./shell-and-ball")),
  },
];
