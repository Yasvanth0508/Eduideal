import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [{ slug: "charge-counter", label: "Charges on the move" }],
  "1.2": [{ slug: "charge-counter", label: "Counting gate" }],
  "1.3": [
    { slug: "charge-counter", mode: "count", label: "Count the electrons" },
  ],
  "2.1": [{ slug: "water-and-voltage", label: "Water twin of Ohm's law" }],
  "2.2": [
    {
      slug: "water-and-voltage",
      mode: "twin",
      label: "Narrow pipe as resistance",
    },
  ],
  "3.1": [
    { slug: "wire-stretcher", mode: "length", label: "Longer wire" },
    { slug: "wire-stretcher", mode: "area", label: "Thicker wire" },
    { slug: "wire-stretcher", mode: "stretch", label: "Stretch a wire" },
  ],
  "3.2": [
    { slug: "current-density", mode: "funnel", label: "Current density" },
  ],
  "3.3": [
    {
      slug: "wire-stretcher",
      mode: "area",
      label: "Easier flow in a thick wire",
    },
  ],
  "3.4": [
    { slug: "wire-stretcher", mode: "material", label: "Compare materials" },
  ],
  "4.1": [{ slug: "current-density", mode: "field", label: "J follows E" }],
  "4.2": [
    { slug: "inside-resistors", mode: "wire", label: "Wire-wound resistor" },
    { slug: "inside-resistors", mode: "carbon", label: "Carbon resistor" },
  ],
  "4.3": [
    {
      slug: "wire-stretcher",
      mode: "material",
      label: "Metal, semiconductor, insulator",
    },
  ],
  "4.4": [
    { slug: "colour-code", mode: "bands", label: "Four colour bands" },
    { slug: "colour-code", mode: "body", label: "Body, end and dot" },
  ],
  "5.1": [{ slug: "drift", mode: "drift", label: "Drift in a field" }],
  "5.2": [{ slug: "drift", mode: "drift", label: "Force and drift" }],
  "5.3": [
    {
      slug: "drift-current",
      mode: "block",
      label: "Moving block of electrons",
    },
  ],
  "5.4": [{ slug: "drift", mode: "tau", label: "Time between collisions" }],
  "5.5": [{ slug: "drift", mode: "random", label: "Random thermal motion" }],
  "5.6": [
    { slug: "drift-current", mode: "block", label: "Mobility and drift" },
  ],
  "5.7": [{ slug: "drift-current", mode: "block", label: "I = enAμE" }],
  "5.8": [
    {
      slug: "drift-current",
      mode: "race",
      label: "Why the bulb lights at once",
    },
  ],
  "5.9": [
    { slug: "charge-carriers", mode: "metal", label: "Metal" },
    { slug: "charge-carriers", mode: "gas", label: "Ionised gas" },
    { slug: "charge-carriers", mode: "electrolyte", label: "Electrolyte" },
    {
      slug: "charge-carriers",
      mode: "semiconductor",
      label: "Electrons and holes",
    },
  ],
  "6.1": [
    {
      slug: "hot-conductors",
      mode: "metal",
      label: "Collisions and resistivity",
    },
  ],
  "6.2": [
    { slug: "hot-conductors", mode: "metal", label: "Hot metal" },
    { slug: "hot-conductors", mode: "semi", label: "Hot semiconductor" },
    { slug: "hot-conductors", mode: "alloy", label: "Hot alloy" },
  ],
  "6.3": [
    { slug: "hot-conductors", mode: "semi", label: "Temperature graphs" },
  ],
  "6.4": [
    { slug: "current-voltage-tracer", mode: "wire", label: "Ohmic wire" },
  ],
  "6.5": [
    { slug: "current-voltage-tracer", mode: "filament", label: "Hot filament" },
    { slug: "current-voltage-tracer", mode: "diode", label: "p–n junction" },
    { slug: "current-voltage-tracer", mode: "gaas", label: "GaAs" },
    {
      slug: "current-voltage-tracer",
      mode: "voltameter",
      label: "Water voltameter",
    },
  ],
  "7.1": [
    { slug: "inside-a-cell", mode: "open", label: "Potential steps in a cell" },
  ],
  "7.2": [{ slug: "internal-resistance", label: "What changes r" }],
  "7.3": [{ slug: "inside-a-cell", mode: "supply", label: "Terminal voltage" }],
  "7.4": [
    { slug: "inside-a-cell", mode: "supply", label: "Cell with a load" },
    { slug: "inside-a-cell", mode: "charge", label: "Cell being charged" },
  ],
  "7.5": [{ slug: "potential-slides", mode: "series", label: "Series slides" }],
  "7.6": [
    { slug: "potential-slides", mode: "parallel", label: "Parallel slides" },
  ],
  "8.1": [
    { slug: "kirchhoff-laws", mode: "junction", label: "Junction rule" },
    { slug: "kirchhoff-laws", mode: "loop", label: "Loop rule" },
  ],
  "8.2": [{ slug: "cell-groups", mode: "series", label: "Cells in series" }],
  "8.3": [
    { slug: "cell-groups", mode: "parallel", label: "Cells in parallel" },
  ],
  "8.4": [{ slug: "cell-groups", mode: "series", label: "Series current" }],
  "8.5": [{ slug: "cell-groups", mode: "parallel", label: "Parallel current" }],
  "8.6": [{ slug: "cell-groups", mode: "mixed", label: "Best mixed grouping" }],
  "9.1": [
    { slug: "joule-heating", mode: "inside", label: "Heat inside a wire" },
  ],
  "9.2": [{ slug: "joule-heating", mode: "block", label: "Build I²Rt" }],
  "9.3": [{ slug: "electricity-meter", mode: "day", label: "Power at work" }],
  "9.4": [
    { slug: "electricity-meter", mode: "day", label: "What is one unit?" },
  ],
  "9.5": [{ slug: "bulb-battle", mode: "parallel", label: "Rated bulbs" }],
  "9.6": [{ slug: "bulb-battle", mode: "series", label: "Bulbs in series" }],
  "9.7": [
    { slug: "bulb-battle", mode: "parallel", label: "Bulbs in parallel" },
  ],
  "9.8": [{ slug: "electricity-meter", mode: "day", label: "Energy in a day" }],
  "9.9": [{ slug: "maximum-power", mode: "efficiency", label: "Efficiency" }],
  "9.10": [{ slug: "maximum-power", mode: "power", label: "Maximum power" }],
  "10.1": [
    { slug: "wheatstone-bridge", mode: "balance", label: "Balance the bridge" },
    { slug: "wheatstone-bridge", mode: "find", label: "Find the unknown" },
  ],
  "10.2": [
    { slug: "wheatstone-bridge", mode: "balance", label: "Equal potentials" },
  ],
  "10.3": [
    {
      slug: "hot-conductors",
      mode: "heater",
      label: "Heater as a thermometer",
    },
  ],
  "10.5": [
    { slug: "hot-conductors", mode: "heater", label: "Nichrome element" },
  ],
  "10.6": [{ slug: "inside-a-cell", mode: "supply", label: "Largest current" }],
  "10.7": [
    { slug: "inside-a-cell", mode: "supply", label: "10 V battery with 17 Ω" },
  ],
  "10.8": [
    { slug: "inside-a-cell", mode: "charge", label: "Charging a battery" },
  ],
};
