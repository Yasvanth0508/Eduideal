import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const induction3DModels: Model3DItem[] = [
  {
    slug: "flux-net",
    poster: "/3d-posters/electromagnetic-induction/flux-net.webp",
    title: "Catch the Field Lines",
    category: "1.1 · Magnetic flux",
    formula: "φ = BA cosθ",
    description:
      "Turn a net in a magnetic field and count the lines it catches.",
    component: dynamic(() => import("./flux-net")),
  },
  {
    slug: "magnet-and-coil",
    poster: "/3d-posters/electromagnetic-induction/magnet-and-coil.webp",
    title: "The Experiment That Lit the World",
    category: "1.2, 2.1–2.2 · Faraday's experiment",
    formula: "Changing flux → emf",
    description:
      "Push a magnet into a coil by hand and watch the galvanometer.",
    component: dynamic(() => import("./magnet-and-coil")),
  },
  {
    slug: "same-flux-less-time",
    poster: "/3d-posters/electromagnetic-induction/same-flux-less-time.webp",
    title: "Same Flux, Less Time",
    category: "3.1 · Rate of change",
    formula: "|ε| = Δφ / Δt",
    description:
      "Two magnets race into two rings. The faster one makes the taller peak.",
    component: dynamic(() => import("./same-flux-less-time")),
  },
  {
    slug: "turns-add-up",
    poster: "/3d-posters/electromagnetic-induction/turns-add-up.webp",
    title: "Every Turn Is a Little Cell",
    category: "3.2 · Coil of N turns",
    formula: "ε = −N dφ/dt",
    description: "Add turns to a coil and see the emf grow block by block.",
    component: dynamic(() => import("./turns-add-up")),
  },
  {
    slug: "three-ways",
    poster: "/3d-posters/electromagnetic-induction/three-ways.webp",
    title: "Three Ways to Make an EMF",
    category: "4.1, 4.2, 4.4 · Changing flux",
    formula: "Change B, A or θ",
    description: "Weaken the field, squeeze the loop or turn it.",
    component: dynamic(() => import("./three-ways")),
  },
  {
    slug: "sliding-rod",
    poster: "/3d-posters/electromagnetic-induction/sliding-rod.webp",
    title: "The Rod on Rails",
    category: "4.3 · Motional emf",
    formula: "|ε| = Blv",
    description:
      "Slide a rod in a field, look inside it and find out who pays for the light.",
    component: dynamic(() => import("./sliding-rod")),
  },
  {
    slug: "field-edge",
    poster: "/3d-posters/electromagnetic-induction/field-edge.webp",
    title: "The Loop That Crosses a Field",
    category: "4.2, 5.2 · Entering and leaving",
    formula: "φ constant → ε = 0",
    description:
      "Pull a square or a round loop through a field and follow both graphs.",
    component: dynamic(() => import("./field-edge")),
  },
  {
    slug: "lenz-poles",
    poster: "/3d-posters/electromagnetic-induction/lenz-poles.webp",
    title: "The Ring That Always Says No",
    category: "5.1–5.2 · Lenz's law",
    formula: "Oppose the change",
    description:
      "Bring a pole near or take it away and see how the ring answers.",
    component: dynamic(() => import("./lenz-poles")),
  },
  {
    slug: "two-rings",
    poster: "/3d-posters/electromagnetic-induction/two-rings.webp",
    title: "The Ring That Runs Away",
    category: "5.1 · Closed and open circuit",
    formula: "No path, no current",
    description:
      "Chase a hanging ring with a magnet, then try a ring with a cut.",
    component: dynamic(() => import("./two-rings")),
  },
  {
    slug: "falling-magnet",
    poster: "/3d-posters/electromagnetic-induction/falling-magnet.webp",
    title: "The Magnet That Falls in Slow Motion",
    category: "5.3 · Lenz's law and energy",
    formula: "mgh → heat",
    description: "Drop two magnets through a plastic pipe and a copper pipe.",
    component: dynamic(() => import("./falling-magnet")),
  },
  {
    slug: "lazy-lamp",
    poster: "/3d-posters/electromagnetic-induction/lazy-lamp.webp",
    title: "The Lamp That Wakes Up Late",
    category: "6.1–6.2 · Self induction",
    formula: "ε = −L dI/dt",
    description:
      "Close and open a key and compare a lamp with a coil and one without.",
    component: dynamic(() => import("./lazy-lamp")),
  },
  {
    slug: "heavy-current",
    poster: "/3d-posters/electromagnetic-induction/heavy-current.webp",
    title: "Current Has Inertia",
    category: "6.2 · Induced current in a coil",
    formula: "L is like mass",
    description:
      "A coil and a heavy wheel behave alike when you start and stop them.",
    component: dynamic(() => import("./heavy-current")),
  },
  {
    slug: "one-henry",
    poster: "/3d-posters/electromagnetic-induction/one-henry.webp",
    title: "What Does One Henry Mean?",
    category: "6.3–6.4, 8.3–8.4 · The unit henry",
    formula: "1 H = 1 V per 1 A/s",
    description: "Change a current by one ampere each second and read the emf.",
    component: dynamic(() => import("./one-henry")),
  },
  {
    slug: "build-an-inductor",
    poster: "/3d-posters/electromagnetic-induction/build-an-inductor.webp",
    title: "Build Your Own Inductor",
    category: "7.1 · Long solenoid",
    formula: "L = μ₀N²A / l",
    description:
      "Change the turns, the size and the core, and see why N is squared.",
    component: dynamic(() => import("./build-an-inductor")),
  },
  {
    slug: "coil-to-coil",
    poster: "/3d-posters/electromagnetic-induction/coil-to-coil.webp",
    title: "Two Coils That Talk Without a Wire",
    category: "8.1–8.2 · Mutual induction",
    formula: "ε₂ = −M dI₁/dt",
    description:
      "Press a key in one coil and see the kick in the other, then charge a phone.",
    component: dynamic(() => import("./coil-to-coil")),
  },
  {
    slug: "coaxial-coils",
    poster: "/3d-posters/electromagnetic-induction/coaxial-coils.webp",
    title: "A Coil Inside a Coil",
    category: "9.1 · Coaxial solenoids",
    formula: "M = μ₀N₁N₂A / l",
    description:
      "Change both coils and find the one size that does not matter.",
    component: dynamic(() => import("./coaxial-coils")),
  },
  {
    slug: "rotating-rod",
    poster: "/3d-posters/electromagnetic-induction/rotating-rod.webp",
    title: "The Spinning Rod",
    category: "10.1 · Rotating rod",
    formula: "ε = ½Bl²ω",
    description:
      "Spin a rod in a field and see its average speed and swept area.",
    component: dynamic(() => import("./rotating-rod")),
  },
  {
    slug: "ac-generator",
    poster: "/3d-posters/electromagnetic-induction/ac-generator.webp",
    title: "A Coil That Makes Waves",
    category: "10.2 · AC generator",
    formula: "ε = ε₀ sin ωt",
    description: "Turn a coil by hand, step by step, and draw the sine curve.",
    component: dynamic(() => import("./ac-generator")),
  },
  {
    slug: "pedal-power",
    poster: "/3d-posters/electromagnetic-induction/pedal-power.webp",
    title: "Light from Your Legs",
    category: "10.2 · Generators in use",
    formula: "ε₀ = NBAω",
    description: "Drive a generator with pedals or with falling water.",
    component: dynamic(() => import("./pedal-power")),
  },
];
