import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const semiconductor3DModels: Model3DItem[] = [
  {
    slug: "conduct-or-not",
    poster: "/3d-posters/semiconductor-electronics/conduct-or-not.webp",
    title: "Does It Conduct?",
    category: "1.1–1.4 · Kinds of solids",
    formula: "ρ = 1/σ",
    description:
      "Clamp copper, silicon or rubber into a circuit, heat it and watch the bulb.",
    component: dynamic(() => import("./conduct-or-not")),
  },
  {
    slug: "levels-to-bands",
    poster: "/3d-posters/semiconductor-electronics/levels-to-bands.webp",
    title: "From Levels to Bands",
    category: "2.1–2.4 · Energy bands",
    formula: "E_g = E_C − E_V",
    description:
      "Bring atoms together until their sharp levels become bands with a gap.",
    component: dynamic(() => import("./levels-to-bands")),
  },
  {
    slug: "jump-the-gap",
    poster: "/3d-posters/semiconductor-electronics/jump-the-gap.webp",
    title: "Can Electrons Jump the Gap?",
    category: "3.1–3.4 · Energy bands",
    formula: "Metal, semiconductor, insulator",
    description:
      "Heat three solids or push one electron and see who gets over the energy gap.",
    component: dynamic(() => import("./jump-the-gap")),
  },
  {
    slug: "silicon-crystal",
    poster: "/3d-posters/semiconductor-electronics/silicon-crystal.webp",
    title: "Inside a Silicon Crystal",
    category: "4.1–4.3 · Pure crystal",
    formula: "4 bonds for each atom",
    description:
      "Turn a real silicon crystal, find the four bonds and break some with heat.",
    component: dynamic(() => import("./silicon-crystal")),
  },
  {
    slug: "moving-hole",
    poster: "/3d-posters/semiconductor-electronics/moving-hole.webp",
    title: "The Hole That Moves",
    category: "4.2–4.3 · Electrons and holes",
    formula: "I = I_e + I_h",
    description:
      "Follow an empty place through the crystal, with a voltage and in a cinema.",
    component: dynamic(() => import("./moving-hole")),
  },

  {
    slug: "doping-lab",
    poster: "/3d-posters/semiconductor-electronics/doping-lab.webp",
    title: "Doping Lab",
    category: "5.1–5.3 · Doping",
    formula: "One foreign atom in a million",
    description:
      "Swap one silicon atom for arsenic or boron and see the free electron or the hole appear.",
    component: dynamic(() => import("./doping-lab")),
  },
  {
    slug: "carrier-balance",
    poster: "/3d-posters/semiconductor-electronics/carrier-balance.webp",
    title: "Balance of Electrons and Holes",
    category: "5.3, 6.1–6.2 · Carriers",
    formula: "nₑ × n_h = nᵢ²",
    description:
      "Dope a crystal and watch electrons and holes on a seesaw, then light a lamp with it.",
    component: dynamic(() => import("./carrier-balance")),
  },
  {
    slug: "fermi-level",
    poster: "/3d-posters/semiconductor-electronics/fermi-level.webp",
    title: "Donor Level, Acceptor Level, Fermi Level",
    category: "4.4, 5.4, 6.1–6.2 · Band diagrams",
    formula: "0.045 eV instead of 1.1 eV",
    description:
      "Warm an n-type and a p-type crystal and see how small the step for its carriers is.",
    component: dynamic(() => import("./fermi-level")),
  },
  {
    slug: "junction-forms",
    poster: "/3d-posters/semiconductor-electronics/junction-forms.webp",
    title: "Birth of a P-N Junction",
    category: "7.1–7.4 · Depletion region",
    formula: "Diffusion = drift",
    description:
      "Join p and n, watch carriers vanish at the border and a barrier build itself.",
    component: dynamic(() => import("./junction-forms")),
  },
  {
    slug: "barrier-hill",
    poster: "/3d-posters/semiconductor-electronics/barrier-hill.webp",
    title: "The Barrier Is a Hill",
    category: "7.3, 8.2–8.3 · Potential barrier",
    formula: "V_B − V or V_B + V",
    description:
      "Let electrons run against the barrier and change its height with a battery.",
    component: dynamic(() => import("./barrier-hill")),
  },
  {
    slug: "biased-diode",
    poster: "/3d-posters/semiconductor-electronics/biased-diode.webp",
    title: "Forward and Reverse Bias",
    category: "8.1–8.3 · Biasing",
    formula: "I = (V − V_B)/R",
    description:
      "Connect a battery both ways and see the depletion region shrink or grow.",
    component: dynamic(() => import("./biased-diode")),
  },

  {
    slug: "one-way-valve",
    poster: "/3d-posters/semiconductor-electronics/one-way-valve.webp",
    title: "The One-Way Street",
    category: "7.4, 10.1 · Diode and its symbol",
    formula: "▶|  p → n",
    description:
      "Compare a diode with a water valve, look inside the real part and read its symbol.",
    component: dynamic(() => import("./one-way-valve")),
  },
  {
    slug: "diode-curve",
    poster: "/3d-posters/semiconductor-electronics/diode-curve.webp",
    title: "The Curve of a Diode",
    category: "9.1–9.2 · V-I characteristic",
    formula: "V-I characteristic",
    description:
      "Turn up the voltage and move along the curve: knee, saturation and breakdown.",
    component: dynamic(() => import("./diode-curve")),
  },
  {
    slug: "half-wave",
    poster: "/3d-posters/semiconductor-electronics/half-wave.webp",
    title: "Half Wave Rectifier",
    category: "10.1–10.3 · Rectifier",
    formula: "V_dc = V_m/π",
    description:
      "Move through one cycle and see a single diode cut away every negative half.",
    component: dynamic(() => import("./half-wave")),
  },
  {
    slug: "full-wave",
    poster: "/3d-posters/semiconductor-electronics/full-wave.webp",
    title: "Full Wave Rectifier",
    category: "10.4 · Rectifier",
    formula: "V_dc = 2V_m/π",
    description:
      "Two diodes take turns so that the current in the load never changes direction.",
    component: dynamic(() => import("./full-wave")),
  },
  {
    slug: "phone-charger",
    poster: "/3d-posters/semiconductor-electronics/phone-charger.webp",
    title: "Inside a Phone Charger",
    category: "10.5 · Filter",
    formula: "τ = R_L C",
    description:
      "Smooth the pulses with a capacitor and follow the power from the socket to a phone.",
    component: dynamic(() => import("./phone-charger")),
  },
];
