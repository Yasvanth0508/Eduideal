import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const sigma = tex`\sigma`;
const rho = tex`\rho`;
const eta = tex`\eta`;
/** Boltzmann constant in eV per kelvin. */
const BOLTZMANN = 8.617e-5;

ratio(
  "resistivity",
  "1.1 1.2 1.3 1.4",
  "Resistivity and conductivity",
  "A good conductor has a small resistivity. The two values are each other's reciprocals.",
  [rho, "Resistivity (Ω m)", 0.5],
  [],
  [[sigma, "Conductivity (S/m)", 2, [0.2, 10, 0.1]]],
);
relation(
  "energy-gap",
  "2.4 3.1 4.4",
  "Energy gap",
  "The gap is the smallest energy that sets a valence electron free. In silicon it is 1.1 eV.",
  [
    [
      ["E_g", "Energy gap (eV)", 1.1, undefined, "nonnegative"],
      "E_C-E_V",
      (v) => v.E_C - v.E_V,
    ],
    [
      ["E_C", "Bottom of the conduction band (eV)", 1.1, [0, 6, 0.05], "real"],
      "E_V+E_g",
      (v) => v.E_V + v.E_g,
    ],
    [
      ["E_V", "Top of the valence band (eV)", 0, [-2, 0, 0.05], "real"],
      "E_C-E_g",
      (v) => v.E_C - v.E_g,
    ],
  ],
);
relation(
  "carriers-and-temperature",
  "3.4",
  "Free carriers and temperature",
  "The number is compared with the number at 300 K. A small rise of temperature sets many more electrons free, so the semiconductor conducts better.",
  [
    [
      [
        "n/n_{300}",
        "Free carriers compared with 300 K",
        1,
        undefined,
        "nonnegative",
      ],
      tex`\left(\frac{T}{300}\right)^{3/2}e^{\frac{E_g}{2k}\left(\frac{1}{300}-\frac{1}{T}\right)}`,
      (v) =>
        (v.T / 300) ** 1.5 *
        Math.exp((v.E_g / (2 * BOLTZMANN)) * (1 / 300 - 1 / v.T)),
    ],
    [["T", "Temperature (K)", 300, [220, 380, 1]]],
    [["E_g", "Energy gap (eV)", 1.1, [0.5, 1.5, 0.01]]],
  ],
  { graph: "Free carriers vs temperature", sketch: true },
);
relation(
  "intrinsic-current",
  "4.2 4.3",
  "Current in a semiconductor",
  "Electrons and holes move in opposite directions, but their currents have the same direction and are added.",
  [
    [
      ["I", "Total current (mA)", 5, undefined, "nonnegative"],
      "I_e+I_h",
      (v) => v.I_e + v.I_h,
    ],
    [
      ["I_e", "Electron current (mA)", 3.5, [0, 10, 0.1], "nonnegative"],
      "I-I_h",
      (v) => v.I - v.I_h,
    ],
    [
      ["I_h", "Hole current (mA)", 1.5, [0, 10, 0.1], "nonnegative"],
      "I-I_e",
      (v) => v.I - v.I_e,
    ],
  ],
);
relation(
  "mass-action",
  "5.2 5.3 6.1 6.2",
  "Electrons and holes after doping",
  "More electrons mean fewer holes. Their product stays the same as in the pure crystal.",
  [
    [
      ["n_h", "Holes per m³", 4.5e9],
      tex`\frac{n_i^{2}}{n_e}`,
      (v) => v.n_i ** 2 / v.n_e,
    ],
    [
      ["n_e", "Free electrons per m³", 5e22, [5e21, 1e23, 1e21]],
      tex`\frac{n_i^{2}}{n_h}`,
      (v) => v.n_i ** 2 / v.n_h,
    ],
    [
      ["n_i", "Intrinsic concentration per m³", 1.5e16, [1e15, 5e16, 5e14]],
      tex`\sqrt{n_en_h}`,
      (v) => Math.sqrt(v.n_e * v.n_h),
    ],
  ],
  { formula: tex`n_e\,n_h=n_i^{2}` },
);
ratio(
  "donor-concentration",
  "5.3",
  "Doping in parts per million",
  "One donor in a million atoms gives far more free electrons than the pure crystal has.",
  ["N_D", "Donor atoms per m³", 5e22],
  [
    ["N", "Atoms of the crystal per m³", 5e28, [1e28, 1e29, 1e27]],
    ["c", "Doping (ppm)", 1, [0.1, 10, 0.1]],
  ],
  [],
  { scale: 1e-6, constant: ["", "10^{6}"] },
);

const barrier: Quantity = ["V_B", "Barrier potential (V)", 0.7, [0.1, 1, 0.01]];
ratio(
  "barrier-field",
  "7.2 7.3",
  "Electric field in the depletion region",
  "The voltage is small, but the region is extremely thin. So the field is several million volts per metre.",
  ["E", "Electric field (V/m)", 7e6],
  [barrier],
  [["d", "Width of the depletion region (m)", 1e-7, [5e-8, 1e-6, 1e-8]]],
);
relation(
  "forward-barrier",
  "8.2",
  "Barrier in forward bias",
  "The battery works against the barrier and makes it lower.",
  [
    [
      [
        tex`V_{\text{eff}}`,
        "Effective barrier (V)",
        0.4,
        undefined,
        "nonnegative",
      ],
      "V_B-V",
      (v) => v.V_B - v.V,
    ],
    [
      ["V", "Forward voltage (V)", 0.3, [0, 0.7, 0.01], "nonnegative"],
      tex`V_B-V_{\text{eff}}`,
      (v) => v.V_B - v[tex`V_{\text{eff}}`],
    ],
    [barrier, tex`V_{\text{eff}}+V`, (v) => v[tex`V_{\text{eff}}`] + v.V],
  ],
  { limit: (height) => height },
);
relation(
  "diode-current",
  "8.2",
  "Current in forward bias",
  "Below the barrier potential there is almost no current. Above it the resistance R sets the current.",
  [
    [
      ["I", "Current (A)", 0.023, undefined, "nonnegative"],
      tex`\frac{V-V_B}{R}`,
      (v) => Math.max(0, v.V - v.V_B) / v.R,
    ],
    [
      ["V", "Battery voltage (V)", 3, [0, 12, 0.1], "nonnegative"],
      "V_B+IR",
      (v) => v.V_B + v.I * v.R,
    ],
    [
      ["R", "Series resistance (Ω)", 100, [10, 1000, 10]],
      tex`\frac{V-V_B}{I}`,
      (v) => (v.V - v.V_B) / v.I,
    ],
    [barrier, "V-IR", (v) => v.V - v.I * v.R],
  ],
);
relation(
  "reverse-barrier",
  "8.3",
  "Barrier in reverse bias",
  "The battery helps the barrier and makes it higher. The majority carriers cannot cross.",
  [
    [
      [tex`V_{\text{eff}}`, "Effective barrier (V)", 5.7],
      "V_B+V",
      (v) => v.V_B + v.V,
    ],
    [
      ["V", "Reverse voltage (V)", 5, [0, 30, 0.1], "nonnegative"],
      tex`V_{\text{eff}}-V_B`,
      (v) => v[tex`V_{\text{eff}}`] - v.V_B,
    ],
    [barrier, tex`V_{\text{eff}}-V`, (v) => v[tex`V_{\text{eff}}`] - v.V],
  ],
);

const KNEE = 0.045;
relation(
  "forward-characteristic",
  "9.1 9.2",
  "Forward characteristic of a diode",
  "Almost nothing happens before the knee. Then the current shoots up. Set the knee voltage to 0.3 V for germanium and to 0.7 V for silicon.",
  [
    [
      ["I", "Forward current (mA)", 5, undefined, "nonnegative"],
      tex`5\,e^{(V-V_k)/0.045}`,
      (v) => 5 * Math.exp((v.V - v.V_k) / KNEE),
    ],
    [["V", "Forward voltage (V)", 0.7, [0, 0.9, 0.005], "nonnegative"]],
    [["V_k", "Knee voltage (V)", 0.7, [0.2, 0.8, 0.01]]],
  ],
  {
    graph: "Forward current vs forward voltage",
    sketch: true,
    limit: (knee) => knee + 0.09,
  },
);
relation(
  "reverse-characteristic",
  "9.1 9.2",
  "Reverse characteristic of a diode",
  "The small current stays the same until the breakdown voltage. There it grows abruptly.",
  [
    [
      ["I", "Reverse current (μA)", -10, undefined, "real"],
      tex`-I_s\left(1+e^{(|V|-V_{br})/0.6}\right)`,
      (v) => -v.I_s * (1 + Math.exp((-v.V - v[tex`V_{br}`]) / 0.6)),
    ],
    [["V", "Voltage (V)", -20, [-52, 0, 0.5], "real"]],
    [[tex`V_{br}`, "Breakdown voltage (V)", 50, [50, 80, 1]]],
    [["I_s", "Reverse saturation current (μA)", 10, [1, 50, 1]]],
  ],
  { graph: "Reverse current vs voltage", sketch: true },
);
ratio(
  "dynamic-resistance",
  "9.2",
  "Dynamic resistance",
  "On the steep part a small change of voltage gives a large change of current. So the resistance is small.",
  ["r_d", "Dynamic resistance (Ω)", 10],
  [[tex`\Delta V`, "Change of voltage (V)", 0.1, [0, 1, 0.01], "nonnegative"]],
  [[tex`\Delta I`, "Change of current (A)", 0.01, [0.001, 0.1, 0.001]]],
);

const peak: Quantity = ["V_m", "Peak voltage (V)", 10, [1, 20, 0.5]];
const phase: Quantity = [
  tex`\omega t`,
  "Phase ωt (°)",
  60,
  [0, 720, 5],
  "nonnegative",
];
const swing = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
relation(
  "half-wave-output",
  "10.3",
  "Input and output of a half wave rectifier",
  "Only the positive half cycles pass. The dashed line is the AC input.",
  [
    [
      [tex`V_{out}`, "Output voltage (V)", 8.66, undefined, "nonnegative"],
      tex`\max(0,\ V_m\sin\omega t)`,
      (v) => Math.max(0, v.V_m * swing(v[tex`\omega t`])),
    ],
    [phase],
    [peak],
  ],
  {
    graph: "Output of a half wave rectifier",
    sketch: true,
    other: (angle, top) => top * swing(angle),
    legend: "AC input",
  },
);
ratio(
  "half-wave-dc",
  "10.3",
  "DC voltage of a half wave rectifier",
  "The average of the pulses is only about one third of the peak voltage.",
  [tex`V_{dc}`, "Average output voltage (V)", 3.183],
  [peak],
  [],
  {
    scale: 1 / Math.PI,
    constant: ["", "\\pi "],
    formula: tex`V_{dc}=\frac{V_m}{\pi}`,
  },
);
relation(
  "full-wave-output",
  "10.4",
  "Input and output of a full wave rectifier",
  "The negative half cycles are turned over, so there are no gaps. The dashed line is the AC input.",
  [
    [
      [tex`V_{out}`, "Output voltage (V)", 8.66, undefined, "nonnegative"],
      tex`\left|V_m\sin\omega t\right|`,
      (v) => Math.abs(v.V_m * swing(v[tex`\omega t`])),
    ],
    [phase],
    [peak],
  ],
  {
    graph: "Output of a full wave rectifier",
    sketch: true,
    other: (angle, top) => top * swing(angle),
    legend: "AC input",
  },
);
ratio(
  "full-wave-dc",
  "10.4",
  "DC voltage of a full wave rectifier",
  "With both half cycles the average voltage is twice as large as for a half wave rectifier.",
  [tex`V_{dc}`, "Average output voltage (V)", 6.366],
  [peak],
  [],
  {
    scale: 2 / Math.PI,
    constant: ["2", "\\pi "],
    formula: tex`V_{dc}=\frac{2V_m}{\pi}`,
  },
);
ratio(
  "ripple-frequency",
  "10.4",
  "Frequency of the output",
  "Here n is the number of pulses in one cycle: 1 for a half wave and 2 for a full wave rectifier.",
  [tex`f_{out}`, "Frequency of the output (Hz)", 100],
  [
    ["f", "Frequency of the input (Hz)", 50, [10, 100, 1]],
    ["n", "Pulses in one cycle (1 or 2)", 2, [1, 2, 1]],
  ],
);
ratio(
  "rectifier-efficiency",
  "10.5",
  "Efficiency of a rectifier",
  "At best 40.6% for a half wave and 81.2% for a full wave rectifier.",
  [eta, "Efficiency (%)", 81.2, undefined, "nonnegative"],
  [
    [
      tex`P_{dc}`,
      "DC power in the load (W)",
      8.12,
      [0, 10, 0.1],
      "nonnegative",
    ],
  ],
  [[tex`P_{ac}`, "AC power from the supply (W)", 10, [10, 25, 0.5]]],
  {
    scale: 100,
    constant: [tex`100\,`],
    formula: tex`\eta=\frac{P_{dc}}{P_{ac}}\times100\%`,
  },
);
ratio(
  "time-constant",
  "10.5",
  "Time constant of the filter",
  "For 50 Hz a full wave pulse comes every 0.01 s. The time constant should be much longer.",
  [tex`\tau`, "Time constant (s)", 0.1],
  [
    ["C", "Capacitance (F)", 1e-4, [1e-6, 1e-3, 1e-6]],
    ["R_L", "Load resistance (Ω)", 1000, [100, 5000, 50]],
  ],
);

/** Full wave pulses with a capacitor: charge to the peak, then slow discharge. */
const smoothed = (degrees: number, top: number, tau: number) => {
  const seconds = (angle: number) => angle / 360 / 50;
  const now = Math.abs(top * swing(degrees));
  const last = 90 + 180 * Math.floor((degrees - 90) / 180);
  if (last < 90) return now;
  return Math.max(now, top * Math.exp(-seconds(degrees - last) / tau));
};
relation(
  "capacitor-filter",
  "10.5",
  "Output with a capacitor filter",
  "The capacitor fills the gaps between the pulses. A larger time constant gives a smoother voltage. The dashed line is the output without a capacitor.",
  [
    [
      [tex`V_{out}`, "Output voltage (V)", 9.5, undefined, "nonnegative"],
      tex`V_m\,e^{-t/\tau}`,
      (v) => smoothed(v[tex`\omega t`], v.V_m, v[tex`\tau`]),
    ],
    [[tex`\omega t`, "Phase ωt (°)", 180, [0, 720, 5], "nonnegative"]],
    [peak],
    [[tex`\tau`, "Time constant (s)", 0.05, [0.002, 0.2, 0.002]]],
  ],
  {
    graph: "Output with a capacitor filter",
    sketch: true,
    other: (angle, top) => Math.abs(top * swing(angle)),
    legend: "without the capacitor",
  },
);

export { experiments, modes };
export const semiconductorFormulas = widgets();
