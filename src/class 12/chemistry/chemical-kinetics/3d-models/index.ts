import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";
export type { Model3DItem };

export const chemicalKinetics3DModels: Model3DItem[] = [
  {
    slug: "reaction-rate",
    title: "Rate of reaction",
    poster: "/kinetics/reaction-rate.webp",
    category: "1.2–2.5 · Concentration",
    formula: "R → P",
    description:
      "Track reactant loss and product formation, then compare the two average rates.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab("reaction-rate", "Rate of reaction", ["beaker"]),
      ),
    ),
  },
  {
    slug: "rate-factors",
    title: "Factors influencing reaction rate",
    poster: "/kinetics/rate-factors.webp",
    category: "3.1–3.6 · Rate factors",
    formula: "Six experiments",
    description:
      "Change the reactants, concentration, temperature, catalyst, surface area or light.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab("rate-factors", "Factors influencing reaction rate", [
          "nature",
          "concentration",
          "temperature",
          "catalyst",
          "surface",
          "radiation",
        ]),
      ),
    ),
  },
  {
    slug: "molecularity",
    title: "Molecularity of reaction",
    poster: "/kinetics/molecularity.webp",
    category: "5.1–5.4 · Molecularity",
    formula: "One, two or three particles",
    description:
      "Compare elementary steps and identify the slow step in peroxide decomposition.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab("molecularity", "Molecularity of reaction", [
          "intro",
          "uni",
          "bi",
          "ter",
          "mech",
        ]),
      ),
    ),
  },
  {
    slug: "energy-profile",
    poster: "/3d-posters/chemical-kinetics/energy-profile.webp",
    title: "Reaction pathway",
    category: "9.2 · Energy profile",
    formula: "H₂ + I₂ → 2HI",
    description:
      "Follow the atoms over the activation barrier and inspect the transition state.",
    component: dynamic(() => import("./kinetics-lab").then((m) => m.Pathway)),
  },
  {
    slug: "kinetic-energy",
    poster: "/3d-posters/chemical-kinetics/kinetic-energy.webp",
    title: "Molecular motion",
    category: "9.3 · Kinetic energy distribution",
    formula: "T and T + 10 K",
    description:
      "Compare two gas samples and highlight molecules above the energy threshold.",
    component: dynamic(() => import("./kinetics-lab").then((m) => m.Gas)),
  },
  {
    slug: "activation-threshold",
    title: "Activation and threshold energy",
    poster: "/kinetics/activation-threshold.webp",
    category: "9.4–9.5 · Energy barriers",
    formula: "H₂ + I₂ → 2HI",
    description:
      "Compare the energy supplied by a collision with the energy needed to react.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab(
          "activation-threshold",
          "Activation and threshold energy",
          ["collision", "threshold", "activation", "effective", "profile"],
        ),
      ),
    ),
  },
  {
    slug: "collision-theory",
    title: "Collision theory",
    poster: "/kinetics/collision-theory.webp",
    category: "9.7–9.9 · Collisions",
    formula: "Energy and orientation",
    description:
      "Explore collision frequency and see why some energetic collisions still fail.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab("collision-theory", "Collision theory", [
          "intro",
          "frequency",
          "effective",
          "energy",
          "orientation",
          "complete",
        ]),
      ),
    ),
  },
  {
    slug: "catalysts",
    title: "Positive and negative catalysts",
    poster: "/kinetics/catalysts.webp",
    category: "10.1–10.5 · Catalysts",
    formula: "A + B → AB",
    description:
      "Compare uncatalysed, accelerated and inhibited reactions and their energy profiles.",
    component: dynamic(() =>
      import("./uploaded-lab").then((m) =>
        m.uploadedLab("catalysts", "Positive and negative catalysts", [
          "intro",
          "none",
          "pos",
          "neg",
          "compare",
        ]),
      ),
    ),
  },
];
