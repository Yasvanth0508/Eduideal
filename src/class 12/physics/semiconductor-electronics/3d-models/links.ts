import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [
    { slug: "conduct-or-not", mode: "scale", label: "Resistivity scale" },
  ],
  "1.2": [{ slug: "conduct-or-not", mode: "test", label: "Test a metal" }],
  "1.3": [
    { slug: "conduct-or-not", mode: "test", label: "Heat the silicon" },
  ],
  "1.4": [{ slug: "conduct-or-not", mode: "test", label: "Test an insulator" }],
  "2.1": [
    { slug: "levels-to-bands", mode: "grow", label: "From levels to bands" },
  ],
  "2.2": [
    { slug: "levels-to-bands", mode: "gap", label: "See the valence band" },
  ],
  "2.3": [
    { slug: "levels-to-bands", mode: "gap", label: "Set an electron free" },
  ],
  "2.4": [{ slug: "levels-to-bands", mode: "gap", label: "Over the gap" }],
  "3.1": [
    { slug: "jump-the-gap", mode: "heat", label: "Compare three solids" },
  ],
  "3.2": [{ slug: "jump-the-gap", mode: "heat", label: "Bands of a metal" }],
  "3.3": [
    { slug: "jump-the-gap", mode: "push", label: "A gap that is too large" },
  ],
  "3.4": [
    { slug: "jump-the-gap", mode: "heat", label: "Heat a semiconductor" },
  ],
  "4.1": [
    { slug: "silicon-crystal", mode: "cell", label: "Pure silicon crystal" },
  ],
  "4.2": [
    { slug: "moving-hole", mode: "field", label: "Electron and hole current" },
  ],
  "4.3": [
    { slug: "silicon-crystal", mode: "warm", label: "Break the bonds" },
    { slug: "moving-hole", mode: "hop", label: "Follow a hole" },
    { slug: "moving-hole", mode: "seats", label: "The empty seat" },
  ],
  "4.4": [{ slug: "fermi-level", mode: "pure", label: "Bands of pure silicon" }],
  "5.1": [
    { slug: "carrier-balance", mode: "current", label: "Pure or doped?" },
  ],
  "5.2": [
    { slug: "doping-lab", mode: "donor", label: "Add arsenic" },
    { slug: "doping-lab", mode: "acceptor", label: "Add boron" },
  ],
  "5.3": [
    { slug: "carrier-balance", mode: "seesaw", label: "Balance of carriers" },
  ],
  "5.4": [
    { slug: "fermi-level", mode: "pure", label: "Fermi level" },
    { slug: "fermi-level", mode: "n", label: "Fermi level after doping" },
  ],
  "6.1": [
    { slug: "doping-lab", mode: "acceptor", label: "Make a hole" },
    { slug: "fermi-level", mode: "p", label: "Acceptor level" },
  ],
  "6.2": [
    { slug: "doping-lab", mode: "donor", label: "Give an electron" },
    { slug: "fermi-level", mode: "n", label: "Donor level" },
  ],
  "7.1": [{ slug: "junction-forms", mode: "form", label: "Join p and n" }],
  "7.2": [
    { slug: "junction-forms", mode: "form", label: "Depletion region" },
    { slug: "junction-forms", mode: "balance", label: "Diffusion and drift" },
  ],
  "7.3": [{ slug: "barrier-hill", label: "The barrier is a hill" }],
  "7.4": [
    { slug: "one-way-valve", mode: "symbol", label: "Real part and symbol" },
  ],
  "8.1": [{ slug: "biased-diode", mode: "forward", label: "Connect a battery" }],
  "8.2": [
    { slug: "biased-diode", mode: "forward", label: "Forward bias" },
    { slug: "barrier-hill", label: "Lower the hill" },
  ],
  "8.3": [
    { slug: "biased-diode", mode: "reverse", label: "Reverse bias" },
    { slug: "barrier-hill", label: "Raise the hill" },
  ],
  "9.1": [
    { slug: "diode-curve", mode: "forward", label: "Draw the curve" },
  ],
  "9.2": [
    { slug: "diode-curve", mode: "forward", label: "Find the knee" },
    { slug: "diode-curve", mode: "reverse", label: "Leak and breakdown" },
  ],
  "10.1": [
    { slug: "one-way-valve", mode: "valve", label: "One direction only" },
  ],
  "10.2": [
    { slug: "half-wave", mode: "run", label: "Half wave" },
    { slug: "full-wave", mode: "run", label: "Full wave" },
  ],
  "10.3": [
    { slug: "half-wave", mode: "slow", label: "Half wave step by step" },
  ],
  "10.4": [
    { slug: "full-wave", mode: "slow", label: "Full wave step by step" },
  ],
  "10.5": [
    { slug: "phone-charger", mode: "filter", label: "Smooth the pulses" },
    { slug: "phone-charger", mode: "chain", label: "From socket to phone" },
  ],
};
