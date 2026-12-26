import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [{ slug: "ac-in-the-wire", mode: "cycle", label: "One full cycle" }],
  "1.2": [{ slug: "ac-in-the-wire", mode: "cycle", label: "Electrons in AC" }],
  "1.3": [{ slug: "ac-in-the-wire", mode: "compare", label: "DC and AC" }],
  "2.1": [
    { slug: "level-the-hill", mode: "half", label: "Mean over half a cycle" },
  ],
  "2.2": [
    { slug: "level-the-hill", mode: "half", label: "Level the hill" },
    { slug: "level-the-hill", mode: "full", label: "Full cycle" },
  ],
  "2.3": [{ slug: "level-the-hill", mode: "half", label: "Mean value" }],
  "2.4": [
    { slug: "level-the-hill", mode: "full", label: "Zero over a full cycle" },
  ],
  "3.1": [
    { slug: "square-mean-root", mode: "heaters", label: "Two equal heaters" },
  ],
  "3.2": [
    { slug: "square-mean-root", mode: "name", label: "Square, mean, root" },
  ],
  "3.3": [{ slug: "square-mean-root", mode: "heaters", label: "Same heat" }],
  "3.4": [{ slug: "square-mean-root", mode: "name", label: "Step by step" }],
  "4.1": [{ slug: "phasor-wheel", mode: "r", label: "Phasors of a resistor" }],
  "4.2": [
    { slug: "through-the-gap", mode: "ac", label: "Inside the capacitor" },
    { slug: "phasor-wheel", mode: "c", label: "Phasors of a capacitor" },
  ],
  "4.3": [
    { slug: "coil-fights-back", label: "Inside the inductor" },
    { slug: "phasor-wheel", mode: "l", label: "Phasors of an inductor" },
  ],
  "5.1": [{ slug: "frequency-gate", label: "Bass and treble" }],
  "5.2": [
    { slug: "through-the-gap", mode: "dc", label: "Why DC is blocked" },
    { slug: "frequency-gate", mode: "speakers", label: "Bass and treble" },
  ],
  "5.3": [{ slug: "impedance-triangle", mode: "lcr", label: "Impedance" }],
  "5.4": [{ slug: "impedance-triangle", mode: "lcr", label: "L, C and R" }],
  "5.5": [{ slug: "impedance-triangle", mode: "rl", label: "R and L" }],
  "5.6": [{ slug: "impedance-triangle", mode: "rc", label: "R and C" }],
  "6.1": [{ slug: "push-the-swing", label: "Swing and resonance" }],
  "6.2": [{ slug: "radio-tuner", mode: "tune", label: "Tune the radio" }],
  "6.3": [{ slug: "radio-tuner", mode: "tune", label: "Resonance curve" }],
  "6.4": [{ slug: "radio-tuner", mode: "sharp", label: "Sharp or blunt" }],
  "7.1": [
    {
      slug: "energy-that-comes-back",
      mode: "mix",
      label: "Power in a real circuit",
    },
  ],
  "7.2": [
    { slug: "energy-that-comes-back", mode: "r", label: "Resistor" },
    { slug: "energy-that-comes-back", mode: "c", label: "Capacitor" },
    { slug: "energy-that-comes-back", mode: "l", label: "Inductor" },
  ],
  "7.3": [
    { slug: "energy-that-comes-back", mode: "mix", label: "Power factor" },
  ],
  "7.4": [
    { slug: "energy-that-comes-back", mode: "c", label: "Energy to and fro" },
  ],
  "7.5": [
    { slug: "energy-that-comes-back", mode: "l", label: "Wattless current" },
  ],
  "7.6": [{ slug: "energy-in-the-field", label: "Fill the coil" }],
  "8.1": [
    { slug: "lc-swing", mode: "circuit", label: "Energy between C and L" },
  ],
  "8.2": [{ slug: "lc-swing", mode: "circuit", label: "Capacitor full" }],
  "8.3": [{ slug: "lc-swing", mode: "circuit", label: "Discharging" }],
  "8.4": [
    { slug: "lc-swing", mode: "circuit", label: "Charged the other way" },
  ],
  "8.5": [{ slug: "lc-swing", mode: "spring", label: "Like a spring" }],
  "8.6": [{ slug: "lc-swing", mode: "spring", label: "The same equation" }],
  "8.7": [{ slug: "lc-swing", mode: "damped", label: "Damped and undamped" }],
  "9.1": [
    { slug: "transformer-core", mode: "ac", label: "Mutual induction" },
    { slug: "transformer-core", mode: "dc", label: "Why not DC?" },
  ],
  "9.2": [
    { slug: "transformer-core", mode: "build", label: "Two ways to build it" },
  ],
  "9.3": [{ slug: "transformer-core", mode: "ac", label: "Flux in the core" }],
  "9.4": [
    { slug: "transformer-core", mode: "ac", label: "Step up, step down" },
  ],
  "9.5": [
    { slug: "transformer-losses", mode: "others", label: "Input and output" },
  ],
  "9.6": [
    { slug: "transformer-losses", mode: "eddy", label: "Eddy currents" },
    { slug: "transformer-losses", mode: "others", label: "Four other losses" },
  ],
  "9.7": [{ slug: "power-line", label: "Long distance line" }],
  "10.1": [{ slug: "generator-inside", mode: "work", label: "How it works" }],
  "10.2": [{ slug: "generator-inside", mode: "parts", label: "The parts" }],
  "10.3": [{ slug: "generator-inside", mode: "work", label: "Turn the coil" }],
  "10.4": [{ slug: "generator-inside", mode: "work", label: "Emf and angle" }],
  "10.5": [
    { slug: "choke-or-resistor", mode: "compare", label: "Resistor or choke" },
    { slug: "choke-or-resistor", mode: "core", label: "Iron core or air core" },
  ],
};
