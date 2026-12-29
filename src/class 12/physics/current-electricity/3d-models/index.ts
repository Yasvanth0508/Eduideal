import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const currentElectricity3DModels: Model3DItem[] = [
  {
    slug: "charge-counter",
    poster: "/3d-posters/current-electricity/charge-counter.webp",
    title: "The Electron Counting Gate",
    category: "1.1–1.4 · Electric current",
    formula: "I = Q / t",
    description:
      "Count the charge that crosses a gate in a wire and turn it into a number of electrons.",
    component: dynamic(() => import("./charge-counter")),
  },
  {
    slug: "water-and-voltage",
    poster: "/3d-posters/current-electricity/water-and-voltage.webp",
    title: "Water Twin of Ohm's Law",
    category: "2.1–2.2 · Ohm's law",
    formula: "V = I R",
    description:
      "A pump and a battery work side by side. Change the height and the pipe, and watch both flows.",
    component: dynamic(() => import("./water-and-voltage")),
  },
  {
    slug: "wire-stretcher",
    poster: "/3d-posters/current-electricity/wire-stretcher.webp",
    title: "The Wire Stretcher",
    category: "3.1–4.3 · Resistivity",
    formula: "R = ρ l / A",
    description:
      "Pull, thicken and replace a wire to see what decides its resistance.",
    component: dynamic(() => import("./wire-stretcher")),
  },
  {
    slug: "current-density",
    poster: "/3d-posters/current-electricity/current-density.webp",
    title: "Current Density in a Funnel Wire",
    category: "3.2, 4.1 · Current density",
    formula: "J = I / A",
    description:
      "Squeeze one current through a narrow wire, then turn the field and see J follow it.",
    component: dynamic(() => import("./current-density")),
  },
  {
    slug: "inside-resistors",
    poster: "/3d-posters/current-electricity/inside-resistors.webp",
    title: "Inside Two Resistors",
    category: "4.2 · Types of resistors",
    formula: "R ∝ l",
    description:
      "Look into a wire-wound and a carbon resistor and follow the electrons.",
    component: dynamic(() => import("./inside-resistors")),
  },
  {
    slug: "colour-code",
    poster: "/3d-posters/current-electricity/colour-code.webp",
    title: "Paint Your Own Resistor",
    category: "4.4 · Colour code",
    formula: "R = AB × 10ⁿ",
    description:
      "Choose the four colours and read the resistance and its tolerance.",
    component: dynamic(() => import("./colour-code")),
  },
  {
    slug: "drift",
    poster: "/3d-posters/current-electricity/drift.webp",
    title: "Zigzag and Drift of One Electron",
    category: "5.1–5.5 · Drift velocity",
    formula: "V_d = eEτ / m",
    description:
      "Follow one electron through its collisions with the battery off and on, and time its flights.",
    component: dynamic(() => import("./drift")),
  },
  {
    slug: "drift-current",
    poster: "/3d-posters/current-electricity/drift-current.webp",
    title: "Slow Electrons, Large Current",
    category: "5.3, 5.6–5.8 · Drift and current",
    formula: "I = enAV_d",
    description:
      "Send a block of electrons through a gate, then see why a bulb lights at once.",
    component: dynamic(() => import("./drift-current")),
  },
  {
    slug: "charge-carriers",
    poster: "/3d-posters/current-electricity/charge-carriers.webp",
    title: "Who Carries the Current?",
    category: "5.9 · Carriers of current",
    formula: "Electrons, ions, holes",
    description:
      "Compare a metal, an ionised gas, an electrolyte and a semiconductor. Reverse the battery.",
    component: dynamic(() => import("./charge-carriers")),
  },
  {
    slug: "hot-conductors",
    poster: "/3d-posters/current-electricity/hot-conductors.webp",
    title: "What Heat Does to Resistance",
    category: "6.1–6.3, 10.3–10.5 · Temperature",
    formula: "ρ = m / ne²τ",
    description:
      "Heat a metal, a semiconductor, an alloy and a heater coil and follow the graph.",
    component: dynamic(() => import("./hot-conductors")),
  },
  {
    slug: "current-voltage-tracer",
    poster: "/3d-posters/current-electricity/current-voltage-tracer.webp",
    title: "The V–I Tracer",
    category: "6.4–6.5 · Ohmic and non-ohmic",
    formula: "V–I graph",
    description:
      "Turn the voltage knob for five devices and draw their V–I graphs.",
    component: dynamic(() => import("./current-voltage-tracer")),
  },
  {
    slug: "inside-a-cell",
    poster: "/3d-posters/current-electricity/inside-a-cell.webp",
    title: "The Potential Staircase in a Cell",
    category: "7.1, 7.3–7.4, 10.6–10.8 · emf",
    formula: "V = ε − I r",
    description:
      "Climb the potential steps inside a cell with no load, with a load and while charging.",
    component: dynamic(() => import("./inside-a-cell")),
  },
  {
    slug: "internal-resistance",
    poster: "/3d-posters/current-electricity/internal-resistance.webp",
    title: "What Makes Internal Resistance?",
    category: "7.2 · Internal resistance",
    formula: "r of a cell",
    description:
      "Move the plates, change their size, warm the cell and watch r.",
    component: dynamic(() => import("./internal-resistance")),
  },
  {
    slug: "potential-slides",
    poster: "/3d-posters/current-electricity/potential-slides.webp",
    title: "Potential Slides: Series and Parallel",
    category: "7.5–7.6 · Combinations",
    formula: "R_s and R_p",
    description:
      "Charges slide down from the battery. See who shares current and who shares voltage.",
    component: dynamic(() => import("./potential-slides")),
  },
  {
    slug: "kirchhoff-laws",
    poster: "/3d-posters/current-electricity/kirchhoff-laws.webp",
    title: "Kirchhoff's Junction and Roller Coaster",
    category: "8.1 · Kirchhoff's laws",
    formula: "ΣI = 0, ΣΔV = 0",
    description:
      "Balance the currents at a junction and ride once round a loop of potential.",
    component: dynamic(() => import("./kirchhoff-laws")),
  },
  {
    slug: "cell-groups",
    poster: "/3d-posters/current-electricity/cell-groups.webp",
    title: "Building with Cells",
    category: "8.2–8.6 · Combination of cells",
    formula: "R = nr / m",
    description:
      "Join cells in series, in parallel and in mixed groups to get the largest current.",
    component: dynamic(() => import("./cell-groups")),
  },
  {
    slug: "joule-heating",
    poster: "/3d-posters/current-electricity/joule-heating.webp",
    title: "Why a Current Makes Heat",
    category: "9.1–9.2 · Heating effect",
    formula: "H = I² R t",
    description:
      "See electrons shake the ions, then build the heat from cubes of one joule.",
    component: dynamic(() => import("./joule-heating")),
  },
  {
    slug: "bulb-battle",
    poster: "/3d-posters/current-electricity/bulb-battle.webp",
    title: "Battle of the Bulbs",
    category: "9.5–9.7 · Bulbs",
    formula: "Series or parallel",
    description:
      "Three bulbs compete in series and in parallel. Predict the brightest one.",
    component: dynamic(() => import("./bulb-battle")),
  },
  {
    slug: "electricity-meter",
    poster: "/3d-posters/current-electricity/electricity-meter.webp",
    title: "A Day at the Electricity Meter",
    category: "9.3–9.4, 9.8 · Power and energy",
    formula: "1 kWh = 3.6 × 10⁶ J",
    description:
      "Run a bulb, a fan and a heater for a day and read the units used.",
    component: dynamic(() => import("./electricity-meter")),
  },
  {
    slug: "maximum-power",
    poster: "/3d-posters/current-electricity/maximum-power.webp",
    title: "The Hill of Maximum Power",
    category: "9.9–9.10 · Efficiency and power",
    formula: "P_max = ε² / 4r",
    description: "Change the load and climb to the point of greatest output.",
    component: dynamic(() => import("./maximum-power")),
  },
  {
    slug: "wheatstone-bridge",
    poster: "/3d-posters/current-electricity/wheatstone-bridge.webp",
    title: "The Balanced Bridge",
    category: "10.1–10.2 · Wheatstone bridge",
    formula: "P / Q = R / S",
    description:
      "Bring two points to the same potential and find an unknown resistance.",
    component: dynamic(() => import("./wheatstone-bridge")),
  },
];
