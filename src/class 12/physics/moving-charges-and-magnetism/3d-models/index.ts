import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const movingCharges3DModels: Model3DItem[] = [
  {
    slug: "compass-and-wire",
    poster: "/3d-posters/moving-charges-and-magnetism/compass-and-wire.webp",
    title: "The Needle That Changed Physics",
    category: "1.1–1.2 · Oersted",
    formula: "SNOW rule",
    description:
      "Send a current over a compass and swim along the wire to predict the needle.",
    component: dynamic(() => import("./compass-and-wire")),
  },
  {
    slug: "field-sources",
    poster: "/3d-posters/moving-charges-and-magnetism/field-sources.webp",
    title: "Three Sources of Magnetism",
    category: "1.3, 2.1–2.4 · Sources and field",
    formula: "B = F / m",
    description:
      "Explore the field of a magnet, of a current and of one flying charge.",
    component: dynamic(() => import("./field-sources")),
  },
  {
    slug: "right-hand-rules",
    poster: "/3d-posters/moving-charges-and-magnetism/right-hand-rules.webp",
    title: "Your Right Hand Knows the Field",
    category: "2.5, 4.3 · Direction",
    formula: "Right hand rules",
    description:
      "Hold a wire and a loop with a 3D hand and see where the field goes.",
    component: dynamic(() => import("./right-hand-rules")),
  },
  {
    slug: "biot-savart",
    poster: "/3d-posters/moving-charges-and-magnetism/biot-savart.webp",
    title: "The Field of One Small Element",
    category: "3.1–3.3 · Biot–Savart law",
    formula: "dB ∝ I dl sinθ / r²",
    description:
      "Move a point round a current element and watch dB grow, shrink and vanish.",
    component: dynamic(() => import("./biot-savart")),
  },
  {
    slug: "wire-angles",
    poster: "/3d-posters/moving-charges-and-magnetism/wire-angles.webp",
    title: "How Much of the Wire Do You See?",
    category: "4.1–4.2 · Straight conductor",
    formula: "B = μ₀I / 2πa",
    description:
      "Stretch a short wire until it is endless and follow the two angles.",
    component: dynamic(() => import("./wire-angles")),
  },
  {
    slug: "loop-field",
    poster: "/3d-posters/moving-charges-and-magnetism/loop-field.webp",
    title: "Inside and Outside a Current Loop",
    category: "5.1–5.2 · Current loop",
    formula: "B = μ₀NI / 2r",
    description:
      "See the closed field lines of a loop and walk along its axis.",
    component: dynamic(() => import("./loop-field")),
  },
  {
    slug: "ampere-walk",
    poster: "/3d-posters/moving-charges-and-magnetism/ampere-walk.webp",
    title: "Walk Around the Current",
    category: "6.1–6.3 · Ampère's law",
    formula: "∮ B · dl = μ₀I",
    description:
      "Walk round any closed path and add up B · dl until the law appears.",
    component: dynamic(() => import("./ampere-walk")),
  },
  {
    slug: "current-cylinders",
    poster: "/3d-posters/moving-charges-and-magnetism/current-cylinders.webp",
    title: "Hollow Pipe and Solid Rod",
    category: "6.3 · Cylinders with current",
    formula: "B ∝ r, then 1/r",
    description:
      "Widen an Ampère path through a pipe and a rod and watch the field.",
    component: dynamic(() => import("./current-cylinders")),
  },
  {
    slug: "solenoid-field",
    poster: "/3d-posters/moving-charges-and-magnetism/solenoid-field.webp",
    title: "Inside a Solenoid",
    category: "7.1–7.2 · Solenoid",
    formula: "B = μ₀ n i",
    description: "Wind more turns, move a probe and walk Ampère's rectangle.",
    component: dynamic(() => import("./solenoid-field")),
  },
  {
    slug: "toroid-bend",
    poster: "/3d-posters/moving-charges-and-magnetism/toroid-bend.webp",
    title: "Bend a Solenoid into a Toroid",
    category: "7.3 · Toroid",
    formula: "B = μ₀ n i",
    description:
      "Close a coil into a ring and search for its field inside and outside.",
    component: dynamic(() => import("./toroid-bend")),
  },
  {
    slug: "force-on-a-charge",
    poster: "/3d-posters/moving-charges-and-magnetism/force-on-a-charge.webp",
    title: "The Sideways Force",
    category: "8.1–8.2 · Force on a charge",
    formula: "F = q (v × B)",
    description:
      "Turn the velocity in a field, then check the force with Fleming's left hand.",
    component: dynamic(() => import("./force-on-a-charge")),
  },
  {
    slug: "circle-and-helix",
    poster: "/3d-posters/moving-charges-and-magnetism/circle-and-helix.webp",
    title: "Circles and Springs in a Magnetic Field",
    category: "8.3 · Motion of a charge",
    formula: "r = mv / qB",
    description:
      "Race two protons in circles and stretch the path into a helix.",
    component: dynamic(() => import("./circle-and-helix")),
  },
  {
    slug: "velocity-filter",
    poster: "/3d-posters/moving-charges-and-magnetism/velocity-filter.webp",
    title: "The Gate That Checks Speed",
    category: "8.4–8.5 · Velocity filter",
    formula: "v = E / B",
    description:
      "Balance an electric and a magnetic force so that one speed passes.",
    component: dynamic(() => import("./velocity-filter")),
  },
  {
    slug: "wire-in-a-field",
    poster: "/3d-posters/moving-charges-and-magnetism/wire-in-a-field.webp",
    title: "The Jumping Wire",
    category: "9.1 · Force on a conductor",
    formula: "F = iBL sinθ",
    description:
      "Send a current through a rod between two poles and watch it jump.",
    component: dynamic(() => import("./wire-in-a-field")),
  },
  {
    slug: "parallel-currents",
    poster: "/3d-posters/moving-charges-and-magnetism/parallel-currents.webp",
    title: "Wires That Pull and Push",
    category: "9.2–9.4 · Parallel wires",
    formula: "F/L = μ₀i₁i₂ / 2πr",
    description:
      "Two wires bend together or apart. Meet the definition of the ampere.",
    component: dynamic(() => import("./parallel-currents")),
  },
  {
    slug: "loop-in-a-field",
    poster: "/3d-posters/moving-charges-and-magnetism/loop-in-a-field.webp",
    title: "A Current Loop Turns Like a Compass",
    category: "10.1 · Torque and dipole",
    formula: "τ = NiAB sinθ",
    description:
      "Turn a loop between two poles, let it swing and find the smallest loop in an atom.",
    component: dynamic(() => import("./loop-in-a-field")),
  },
  {
    slug: "radial-field",
    poster: "/3d-posters/moving-charges-and-magnetism/radial-field.webp",
    title: "Why the Poles Are Curved",
    category: "10.2 · Radial field",
    formula: "θ = 90°",
    description:
      "Compare flat and curved poles and see the torque fade or stay.",
    component: dynamic(() => import("./radial-field")),
  },
  {
    slug: "moving-coil-galvanometer",
    poster:
      "/3d-posters/moving-charges-and-magnetism/moving-coil-galvanometer.webp",
    title: "Build a Moving Coil Galvanometer",
    category: "10.3 · Galvanometer",
    formula: "φ = (NAB / K) i",
    description:
      "Send a tiny current through the coil and tune its sensitivity.",
    component: dynamic(() => import("./moving-coil-galvanometer")),
  },
  {
    slug: "meter-maker",
    poster: "/3d-posters/moving-charges-and-magnetism/meter-maker.webp",
    title: "One Galvanometer, Two New Meters",
    category: "10.4–10.6 · Ammeter and voltmeter",
    formula: "S and R",
    description:
      "Add a shunt or a series resistance and choose the range of the meter.",
    component: dynamic(() => import("./meter-maker")),
  },
];
