import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const alternating3DModels: Model3DItem[] = [
  {
    slug: "ac-in-the-wire",
    poster: "/3d-posters/alternating-current/ac-in-the-wire.webp",
    title: "Electrons That Go Nowhere",
    category: "1.1–1.3 · AC and DC",
    formula: "I = I₀ sin ωt",
    description:
      "Look inside two wires and see electrons drift in one and only swing in the other.",
    component: dynamic(() => import("./ac-in-the-wire")),
  },
  {
    slug: "level-the-hill",
    poster: "/3d-posters/alternating-current/level-the-hill.webp",
    title: "Level the Hill",
    category: "2.1–2.4 · Mean value",
    formula: "I_m = 2I₀ / π",
    description: "Flatten half a wave into a block and find the mean value.",
    component: dynamic(() => import("./level-the-hill")),
  },
  {
    slug: "square-mean-root",
    poster: "/3d-posters/alternating-current/square-mean-root.webp",
    title: "The Value That Heats",
    category: "3.1–3.4 · RMS value",
    formula: "I_RMS = I₀ / √2",
    description:
      "Square, level and take the root, then test the result with two heaters.",
    component: dynamic(() => import("./square-mean-root")),
  },
  {
    slug: "phasor-wheel",
    poster: "/3d-posters/alternating-current/phasor-wheel.webp",
    title: "Arrows That Draw Waves",
    category: "4.1–4.3 · Phasors",
    formula: "φ = 0°, +90°, −90°",
    description:
      "Turning arrows draw the waves of emf and current for R, C and L.",
    component: dynamic(() => import("./phasor-wheel")),
  },
  {
    slug: "through-the-gap",
    poster: "/3d-posters/alternating-current/through-the-gap.webp",
    title: "A Current Across a Gap",
    category: "4.2, 5.2 · Capacitor",
    formula: "I leads ε by π/2",
    description:
      "Stop the clock and watch charge fill and leave the plates. Then try DC.",
    component: dynamic(() => import("./through-the-gap")),
  },
  {
    slug: "coil-fights-back",
    poster: "/3d-posters/alternating-current/coil-fights-back.webp",
    title: "The Coil That Fights Back",
    category: "4.3 · Inductor",
    formula: "I lags ε by π/2",
    description:
      "See the back emf hold the current down until it arrives a quarter cycle late.",
    component: dynamic(() => import("./coil-fights-back")),
  },
  {
    slug: "frequency-gate",
    poster: "/3d-posters/alternating-current/frequency-gate.webp",
    title: "Bass Here, Treble There",
    category: "5.1–5.2 · Reactance",
    formula: "X_L = 2πfL, X_C = 1/2πfC",
    description:
      "Change the pitch and see which loudspeaker the current can reach.",
    component: dynamic(() => import("./frequency-gate")),
  },
  {
    slug: "impedance-triangle",
    poster: "/3d-posters/alternating-current/impedance-triangle.webp",
    title: "The Impedance Triangle",
    category: "5.3–5.6 · Impedance",
    formula: "Z² = R² + (X_L − X_C)²",
    description: "Join three arrows to a triangle for LCR, RL and RC circuits.",
    component: dynamic(() => import("./impedance-triangle")),
  },
  {
    slug: "radio-tuner",
    poster: "/3d-posters/alternating-current/radio-tuner.webp",
    title: "Catch a Station",
    category: "6.2–6.4 · Resonance and Q",
    formula: "f = 1 / 2π√(LC)",
    description:
      "Turn the plates of a capacitor until your station is loud and clear.",
    component: dynamic(() => import("./radio-tuner")),
  },
  {
    slug: "push-the-swing",
    poster: "/3d-posters/alternating-current/push-the-swing.webp",
    title: "Push at the Right Moment",
    category: "6.1 · Resonance",
    formula: "Right rhythm, large answer",
    description: "Push a swing at any rhythm and discover resonance.",
    component: dynamic(() => import("./push-the-swing")),
  },
  {
    slug: "energy-that-comes-back",
    poster: "/3d-posters/alternating-current/energy-that-comes-back.webp",
    title: "Energy That Comes Back",
    category: "7.1–7.5 · Power in AC circuits",
    formula: "P = ε_RMS I_RMS cosφ",
    description:
      "Follow the energy between source and circuit and meet the wattless current.",
    component: dynamic(() => import("./energy-that-comes-back")),
  },
  {
    slug: "energy-in-the-field",
    poster: "/3d-posters/alternating-current/energy-in-the-field.webp",
    title: "Fill the Coil with Energy",
    category: "7.6 · Energy of an inductor",
    formula: "U = ½LI²",
    description:
      "Raise the current step by step and pack energy cubes into a coil.",
    component: dynamic(() => import("./energy-in-the-field")),
  },
  {
    slug: "lc-swing",
    poster: "/3d-posters/alternating-current/lc-swing.webp",
    title: "The Electric Swing",
    category: "8.1–8.7 · LC oscillations",
    formula: "ω = 1 / √(LC)",
    description:
      "Energy swings between capacitor and coil, next to its twin on a spring.",
    component: dynamic(() => import("./lc-swing")),
  },
  {
    slug: "transformer-core",
    poster: "/3d-posters/alternating-current/transformer-core.webp",
    title: "The Endless Ring of Flux",
    category: "9.1–9.4 · Transformer",
    formula: "ε_S / ε_P = N_S / N_P",
    description:
      "Watch the flux swing in the core, step voltage up and down and try DC.",
    component: dynamic(() => import("./transformer-core")),
  },
  {
    slug: "transformer-losses",
    poster: "/3d-posters/alternating-current/transformer-losses.webp",
    title: "Where Does the Power Leak?",
    category: "9.5–9.6 · Efficiency and losses",
    formula: "η = output / input",
    description:
      "Slice the core into sheets and look at each loss of a transformer.",
    component: dynamic(() => import("./transformer-losses")),
  },
  {
    slug: "power-line",
    poster: "/3d-posters/alternating-current/power-line.webp",
    title: "Send Power Across the Country",
    category: "9.7 · Long distance lines",
    formula: "Loss = I²R",
    description:
      "Raise the voltage of a long line and save the energy from turning into heat.",
    component: dynamic(() => import("./power-line")),
  },
  {
    slug: "generator-inside",
    poster: "/3d-posters/alternating-current/generator-inside.webp",
    title: "Open the Generator",
    category: "10.1–10.4 · AC generator",
    formula: "ε = NBAω sin ωt",
    description:
      "Assemble a generator part by part, then turn it and follow the current.",
    component: dynamic(() => import("./generator-inside")),
  },
  {
    slug: "choke-or-resistor",
    poster: "/3d-posters/alternating-current/choke-or-resistor.webp",
    title: "Dim the Lamp Without Waste",
    category: "10.5 · Choke coil",
    formula: "I = ε / ωL",
    description:
      "Dim two lamps, one with a resistor and one with a choke, and compare the heat.",
    component: dynamic(() => import("./choke-or-resistor")),
  },
];
