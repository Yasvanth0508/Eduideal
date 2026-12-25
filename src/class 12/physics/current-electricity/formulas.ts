import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const E_CHARGE = 1.6e-19;
const E_MASS = 9.1e-31;
const alpha = tex`\alpha`;
const rise = tex`\Delta t`;
const startRho = tex`\rho_0`;
const emf1 = tex`\mathcal{E}_1`;
const emf2 = tex`\mathcal{E}_2`;

const I: Quantity = ["I", "Current (A)", 2, [0, 10, 0.1], "nonnegative"];
const V: Quantity = ["V", "Voltage (V)", 12, [0, 24, 0.1], "nonnegative"];
const R: Quantity = ["R", "Resistance (Ω)", 6, [0.5, 50, 0.5]];
const t: Quantity = ["t", "Time (s)", 10, [1, 120, 1]];
const A: Quantity = ["A", "Area (m²)", 1e-6, [1e-7, 5e-6, 1e-7]];
const l: Quantity = ["l", "Length (m)", 2, [0.1, 20, 0.1]];
const rho: Quantity = [
  tex`\rho`,
  "Resistivity (Ω m)",
  1.7e-8,
  [1e-8, 1e-6, 1e-8],
];
const field: Quantity = [
  "E",
  "Electric field (V/m)",
  0.02,
  [0, 1, 0.01],
  "nonnegative",
];
const n: Quantity = ["n", "Free electrons per m³", 8.5e28, [1e28, 2e29, 1e27]];
const tau: Quantity = [
  tex`\tau`,
  "Relaxation time (s)",
  2.5e-14,
  [1e-15, 1e-13, 1e-15],
];
const drift: Quantity = [
  "V_d",
  "Drift velocity (m/s)",
  1.1e-3,
  [1e-5, 5e-3, 1e-5],
];
const emf: Quantity = [
  tex`\mathcal{E}`,
  "emf (V)",
  10,
  [0, 24, 0.1],
  "nonnegative",
];
const inner: Quantity = [
  "r",
  "Internal resistance (Ω)",
  3,
  [0, 10, 0.1],
  "nonnegative",
];
const cells: Quantity = ["n", "Cells in a row, n", 4, [1, 20, 1], "integer"];
const rows: Quantity = ["m", "Rows in parallel, m", 3, [1, 20, 1], "integer"];
const P: Quantity = ["P", "Power (W)", 100, [0, 3000, 10], "nonnegative"];

ratio(
  "current-charge",
  "1.3 1.4",
  "Current from charge and time",
  "Current is the charge that passes each second. The same charge in less time means a larger current.",
  I,
  [["Q", "Charge (C)", 20, [0, 200, 1], "nonnegative"]],
  [t],
);
ratio(
  "electron-count",
  "1.3 1.4",
  "Number of electrons",
  "Each electron carries 1.6 × 10⁻¹⁹ C, so even a tiny current needs an enormous number of electrons.",
  ["n", "Number of electrons", 1.25e14, undefined, "nonnegative"],
  [
    ["I", "Current (A)", 6.67e-8, [0, 5e-7, 1e-9], "nonnegative"],
    ["t", "Time (s)", 300, [1, 600, 1]],
  ],
  [],
  {
    scale: 1 / E_CHARGE,
    constant: ["", "e"],
  },
);
ratio(
  "ohms-law",
  "2.1 2.2 6.4",
  "Ohm's law",
  "The graph is a straight line through the origin. Its slope is the resistance, so a larger R gives a steeper line.",
  V,
  [I, R],
  [],
  { graph: "Voltage vs current (ohmic)" },
);
ratio(
  "resistance",
  "3.1",
  "Resistance of a wire",
  "Double the length and R doubles. Double the area and R becomes half. Resistivity belongs to the material.",
  ["R", "Resistance (Ω)", 0.034],
  [l, rho],
  [A],
  { formula: tex`R=\frac{\rho l}{A}` },
);
ratio(
  "current-density",
  "3.2",
  "Current density",
  "The same current through a thinner wire gives a larger current density.",
  ["J", "Current density (A/m²)", 2e6, undefined, "nonnegative"],
  [I],
  [A],
);
ratio(
  "conductance",
  "3.3",
  "Conductance",
  "Conductance is the reciprocal of resistance. When one doubles, the other becomes half.",
  ["G", "Conductance (S)", 0.17],
  [],
  [R],
);
ratio(
  "conductivity",
  "3.4",
  "Conductivity",
  "A good conductor has small resistivity and therefore large conductivity.",
  [tex`\sigma`, "Conductivity (S/m)", 5.9e7],
  [],
  [rho],
);
ratio(
  "field-form",
  "4.1",
  "Ohm's law in field form",
  "Current density grows in proportion to the electric field and points in the same direction.",
  ["J", "Current density (A/m²)", 1.2e6, undefined, "nonnegative"],
  [field],
  [rho],
  { formula: tex`J=\sigma E=\frac{E}{\rho}` },
);
relation(
  "colour-code",
  "4.4",
  "Colour code",
  "Enter the digits of the first three bands: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.",
  [
    [
      ["R", "Resistance (Ω)", 4700, undefined, "nonnegative"],
      tex`(10a+b)\times10^{c}`,
      ({ a, b, c }) => (10 * a + b) * 10 ** c,
    ],
    [["a", "First band digit", 4, [0, 9, 1], "nonnegative"]],
    [["b", "Second band digit", 7, [0, 9, 1], "nonnegative"]],
    [["c", "Third band (power of ten)", 2, [0, 9, 1], "nonnegative"]],
  ],
);
ratio(
  "drift-velocity",
  "5.2",
  "Drift velocity",
  "A stronger field or a longer time between collisions gives a larger drift velocity. The direction is opposite to the field.",
  drift,
  [field, tau],
  [],
  {
    scale: E_CHARGE / E_MASS,
    constant: ["e\\,", "m\\,"],
  },
);
ratio(
  "drift-current",
  "5.3 5.8",
  "Current and drift velocity",
  "Electrons drift only about a millimetre each second, yet the current is large because n is enormous.",
  ["I", "Current (A)", 1.5, undefined, "nonnegative"],
  [drift, n, ["A", "Area (m²)", 1e-7, [1e-8, 2e-6, 1e-8]]],
  [],
  { scale: E_CHARGE, constant: ["e\\,"], formula: "I=enAV_d" },
);
ratio(
  "mobility",
  "5.6",
  "Mobility",
  "Mobility tells how fast a carrier drifts in a field of 1 V/m. It depends only on the relaxation time.",
  [tex`\mu`, "Mobility (m²/V s)", 4.4e-3],
  [tau],
  [],
  {
    scale: E_CHARGE / E_MASS,
    constant: ["e\\,", "m\\,"],
    formula: tex`\mu=\frac{V_d}{E}=\frac{e\tau}{m}`,
  },
);
ratio(
  "mobility-current",
  "5.7",
  "Current from mobility",
  "At a fixed field, the current grows with mobility, electron density and area.",
  ["I", "Current (A)", 1.2, undefined, "nonnegative"],
  [field, [tex`\mu`, "Mobility (m²/V s)", 4.4e-3, [1e-4, 1e-2, 1e-4]], n, A],
  [],
  { scale: E_CHARGE, constant: ["e\\,"], formula: tex`I=enA\mu E` },
);
relation(
  "relaxation-resistivity",
  "6.1",
  "Resistivity from collisions",
  "Fewer free electrons or more frequent collisions make the resistivity larger.",
  [
    [
      rho,
      tex`\frac{m}{ne^{2}\tau}`,
      (v) => E_MASS / (v.n * E_CHARGE ** 2 * v[tex`\tau`]),
    ],
    [
      [tau[0], tau[1], tau[2], [5e-15, 1e-13, 1e-15]],
      tex`\frac{m}{ne^{2}\rho}`,
      (v) => E_MASS / (v.n * E_CHARGE ** 2 * v[tex`\rho`]),
    ],
    [
      n,
      tex`\frac{m}{e^{2}\rho\tau}`,
      (v) => E_MASS / (v[tex`\rho`] * E_CHARGE ** 2 * v[tex`\tau`]),
    ],
  ],
);
relation(
  "temperature-resistance",
  "6.2 6.3 10.3 10.4 10.5",
  "Resistance and temperature",
  "A metal wire rises steeply. The dashed line is nichrome, which hardly changes. That is why alloys are used for standard resistors.",
  [
    [
      ["R_t", "Resistance at t (Ω)", 139],
      tex`R_0(1+\alpha\Delta t)`,
      (v) => v.R_0 * (1 + v[alpha] * v[rise]),
    ],
    [
      [rise, "Temperature rise (°C)", 100, [0, 1000, 5], "real"],
      tex`\frac{R_t-R_0}{R_0\alpha}`,
      (v) => (v.R_t - v.R_0) / (v.R_0 * v[alpha]),
    ],
    [
      ["R_0", "Resistance at start (Ω)", 100, [1, 200, 1]],
      tex`\frac{R_t}{1+\alpha\Delta t}`,
      (v) => v.R_t / (1 + v[alpha] * v[rise]),
    ],
    [
      [alpha, "Coefficient α (°C⁻¹)", 0.0039, [0, 0.006, 0.0001], "real"],
      tex`\frac{R_t-R_0}{R_0\Delta t}`,
      (v) => (v.R_t - v.R_0) / (v.R_0 * v[rise]),
    ],
  ],
  {
    graph: "Resistance vs temperature: metal and nichrome",
    other: (d, start) => start * (1 + 1.7e-4 * d),
    legend: "nichrome, α = 1.7 × 10⁻⁴ °C⁻¹",
  },
);
relation(
  "semiconductor",
  "6.3",
  "Resistivity of a semiconductor",
  "Heating frees more charge carriers, so the curve falls steeply and then flattens. This is a simple model: E_g is the energy gap and k is 8.62 × 10⁻⁵ eV/K.",
  [
    [
      [tex`\rho`, "Resistivity (Ω m)", 2300],
      tex`\rho_0\,e^{\frac{E_g}{2k}\left(\frac{1}{T}-\frac{1}{300}\right)}`,
      (v) =>
        v[startRho] * Math.exp((v.E_g / (2 * 8.62e-5)) * (1 / v.T - 1 / 300)),
    ],
    [["T", "Temperature (K)", 350, [280, 500, 1]]],
    [[startRho, "Resistivity at 300 K (Ω m)", 2300, [100, 5000, 100]]],
    [["E_g", "Energy gap (eV)", 1.1, [0.3, 1.5, 0.05]]],
  ],
  { graph: "Resistivity vs temperature: semiconductor", sketch: true },
);
relation(
  "diode-curve",
  "6.5",
  "A diode does not obey Ohm's law",
  "The current rises sharply for a positive voltage and is almost zero for a negative one. The relation depends on the sign of V. This is the ideal diode model.",
  [
    [
      ["I", "Current (mA)", 0, undefined, "real"],
      tex`I_0\left(e^{V/0.052}-1\right)`,
      (v) => v.I_0 * (Math.exp(v.V / 0.052) - 1),
    ],
    [
      ["V", "Voltage (V)", 0.6, [-0.8, 0.72, 0.01], "real"],
      tex`0.052\,\ln\left(1+\frac{I}{I_0}\right)`,
      (v) => 0.052 * Math.log(1 + v.I / v.I_0),
    ],
    [["I_0", "Leakage current I₀ (mA)", 1e-4, [1e-5, 1e-3, 1e-5]]],
  ],
  { graph: "Current vs voltage: p-n junction", sketch: true },
);
relation(
  "gaas-curve",
  "6.5",
  "GaAs: two voltages for one current",
  "The current rises, reaches a peak and then falls. A horizontal line below the peak cuts the curve twice, at V₁ and V₂. This simple model shows only the shape.",
  [
    [
      ["I", "Current (mA)", 30, undefined, "nonnegative"],
      tex`\frac{2I_pVV_p}{V^{2}+V_p^{2}}`,
      (v) => (2 * v.I_p * v.V * v.V_p) / (v.V ** 2 + v.V_p ** 2),
    ],
    [
      ["V", "Smaller voltage V₁ (V)", 1, [0, 12, 0.05], "nonnegative"],
      tex`\frac{V_p\left(I_p-\sqrt{I_p^{2}-I^{2}}\right)}{I}`,
      (v) =>
        v.I === 0
          ? 0
          : (v.V_p * (v.I_p - Math.sqrt(v.I_p ** 2 - v.I ** 2))) / v.I,
    ],
    [["I_p", "Peak current (mA)", 50, [10, 100, 1]]],
    [["V_p", "Voltage at the peak (V)", 3, [1, 6, 0.1]]],
  ],
  { graph: "Current vs voltage: GaAs", sketch: true },
);
relation(
  "terminal-voltage",
  "7.3 7.4 10.7",
  "Terminal voltage of a cell",
  "The solid line falls as the cell supplies more current. The dashed line is a cell being charged, where V is larger than the emf.",
  [
    [V, tex`\mathcal{E}-Ir`, (v) => v[tex`\mathcal{E}`] - v.I * v.r],
    [
      ["I", "Current (A)", 0.5, [0, 5, 0.05], "nonnegative"],
      tex`\frac{\mathcal{E}-V}{r}`,
      (v) => (v[tex`\mathcal{E}`] - v.V) / v.r,
    ],
    [emf, "V+Ir", (v) => v.V + v.I * v.r],
    [
      inner,
      tex`\frac{\mathcal{E}-V}{I}`,
      (v) => (v[tex`\mathcal{E}`] - v.V) / v.I,
    ],
  ],
  {
    other: (i, e, r) => e + i * r,
    legend: "charging, V = ε + Ir",
    // A cell cannot supply more than its short-circuit current.
    limit: (e, r) => Math.max(0.1, Math.min(5, e / r)),
  },
);
relation(
  "charging",
  "7.4 10.8",
  "Charging a battery",
  "The supply drives current backwards through the battery, so the terminal voltage is larger than the emf.",
  [
    [
      V,
      tex`\mathcal{E}+\frac{(V_s-\mathcal{E})\,r}{R+r}`,
      (v) =>
        v[tex`\mathcal{E}`] +
        ((v.V_s - v[tex`\mathcal{E}`]) * v.r) / (v.R + v.r),
    ],
    [["V_s", "Supply voltage (V)", 120, [10, 240, 1]]],
    [[tex`\mathcal{E}`, "Battery emf (V)", 8, [1, 24, 0.5]]],
    [["r", "Internal resistance (Ω)", 0.5, [0.1, 5, 0.1]]],
    [["R", "Series resistor (Ω)", 15.5, [0.5, 50, 0.5]]],
  ],
);
relation(
  "circuit-current",
  "7.4 10.6",
  "Current from a real cell",
  "As R becomes smaller the current grows, but it can never be larger than the emf divided by r.",
  [
    [I, tex`\frac{\mathcal{E}}{R+r}`, (v) => v[tex`\mathcal{E}`] / (v.R + v.r)],
    [
      ["R", "External resistance (Ω)", 17, [0, 40, 0.5], "nonnegative"],
      tex`\frac{\mathcal{E}}{I}-r`,
      (v) => v[tex`\mathcal{E}`] / v.I - v.r,
    ],
    [emf, "I(R+r)", (v) => v.I * (v.R + v.r)],
    [
      inner,
      tex`\frac{\mathcal{E}}{I}-R`,
      (v) => v[tex`\mathcal{E}`] / v.I - v.R,
    ],
  ],
);
relation(
  "internal-resistance",
  "7.4",
  "Finding internal resistance",
  "Measure the emf with the circuit open. Then connect R and measure V. The bigger the drop, the larger the internal resistance.",
  [
    [
      inner,
      tex`R\left(\frac{\mathcal{E}}{V}-1\right)`,
      (v) => v.R * (v[tex`\mathcal{E}`] / v.V - 1),
    ],
    [["V", "Terminal voltage (V)", 8.5, [1, 10, 0.1]]],
    [emf, tex`V\left(1+\frac{r}{R}\right)`, (v) => v.V * (1 + v.r / v.R)],
    [["R", "External resistance (Ω)", 17, [1, 50, 0.5]]],
  ],
);
const three = (["R_1", "R_2", "R_3"] as const).map(
  (name, i): Quantity => [
    name,
    `${name.replace("_", "")} (Ω)`,
    [2, 3, 6][i],
    [0.5, 20, 0.5],
  ],
);
relation(
  "series-resistance",
  "7.5",
  "Resistances in series",
  "Every new resistor makes the path longer, so the total is always more than the largest one.",
  [
    [
      ["R_s", "Total in series (Ω)", 11],
      "R_1+R_2+R_3",
      (v) => v.R_1 + v.R_2 + v.R_3,
    ],
    [three[0], "R_s-R_2-R_3", (v) => v.R_s - v.R_2 - v.R_3],
    [three[1]],
    [three[2]],
  ],
);
relation(
  "parallel-resistance",
  "7.6",
  "Resistances in parallel",
  "Every new path helps the current, so the total is always less than the smallest one.",
  [
    [
      ["R_p", "Total in parallel (Ω)", 1],
      tex`\left(\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3}\right)^{-1}`,
      (v) => 1 / (1 / v.R_1 + 1 / v.R_2 + 1 / v.R_3),
    ],
    [
      three[0],
      tex`\left(\frac{1}{R_p}-\frac{1}{R_2}-\frac{1}{R_3}\right)^{-1}`,
      (v) => 1 / (1 / v.R_p - 1 / v.R_2 - 1 / v.R_3),
    ],
    [three[1]],
    [three[2]],
  ],
);
relation(
  "cells-parallel-pair",
  "8.3",
  "Two cells in parallel",
  "The equivalent emf lies between the two emfs. It is closer to the cell with the smaller internal resistance.",
  [
    [
      [
        tex`\mathcal{E}_{eq}`,
        "Equivalent emf (V)",
        1.667,
        undefined,
        "nonnegative",
      ],
      tex`\frac{\mathcal{E}_1r_2+\mathcal{E}_2r_1}{r_1+r_2}`,
      (v) => (v[emf1] * v.r_2 + v[emf2] * v.r_1) / (v.r_1 + v.r_2),
    ],
    [["r_1", "r₁ (Ω)", 1, [0.1, 10, 0.1]]],
    [["r_2", "r₂ (Ω)", 2, [0.1, 10, 0.1]]],
    [[emf1, "ε₁ (V)", 1.5, [0, 12, 0.1], "nonnegative"]],
    [[emf2, "ε₂ (V)", 2, [0, 12, 0.1], "nonnegative"]],
  ],
);
relation(
  "cells-series",
  "8.4",
  "n cells in series",
  "With a large R the current grows with n. With a small R it stays close to the current of one cell.",
  [
    [
      I,
      tex`\frac{n\mathcal{E}}{R+nr}`,
      (v) => (v.n * v[tex`\mathcal{E}`]) / (v.R + v.n * v.r),
    ],
    [cells],
    [
      ["R", "External resistance (Ω)", 10, [0, 50, 0.5], "nonnegative"],
      tex`\frac{n\mathcal{E}}{I}-nr`,
      (v) => (v.n * v[tex`\mathcal{E}`]) / v.I - v.n * v.r,
    ],
    [[tex`\mathcal{E}`, "emf of one cell (V)", 1.5, [0.1, 6, 0.1]]],
    [["r", "Internal resistance (Ω)", 0.5, [0.1, 5, 0.1]]],
  ],
);
relation(
  "cells-parallel",
  "8.5",
  "m cells in parallel",
  "With a small R the current grows with m. With a large R extra cells hardly help.",
  [
    [
      I,
      tex`\frac{m\mathcal{E}}{mR+r}`,
      (v) => (v.m * v[tex`\mathcal{E}`]) / (v.m * v.R + v.r),
    ],
    [rows],
    [
      ["R", "External resistance (Ω)", 0.5, [0, 20, 0.1], "nonnegative"],
      tex`\frac{\mathcal{E}}{I}-\frac{r}{m}`,
      (v) => v[tex`\mathcal{E}`] / v.I - v.r / v.m,
    ],
    [[tex`\mathcal{E}`, "emf of one cell (V)", 1.5, [0.1, 6, 0.1]]],
    [["r", "Internal resistance (Ω)", 2, [0.1, 10, 0.1]]],
  ],
);
relation(
  "mixed-cells",
  "8.6",
  "Mixed grouping: best arrangement",
  "All N cells are used, so m = N/n. Move n and find the peak. There the external resistance equals nr/m.",
  [
    [
      I,
      tex`\frac{N\mathcal{E}}{\frac{N}{n}R+nr}`,
      (v) => (v.N * v[tex`\mathcal{E}`]) / ((v.N / v.n) * v.R + v.n * v.r),
    ],
    [["n", "Cells in each row, n", 4, [1, 24, 1], "integer"]],
    [["N", "Total cells N = mn", 24, [2, 48, 1], "integer"]],
    [["R", "External resistance (Ω)", 3, [0.5, 20, 0.5]]],
    [["r", "Internal resistance (Ω)", 0.5, [0.1, 5, 0.1]]],
    [[tex`\mathcal{E}`, "emf of one cell (V)", 1.5, [0.1, 6, 0.1]]],
  ],
  { formula: tex`I=\frac{mn\mathcal{E}}{mR+nr}` },
);
relation(
  "joule-heat",
  "9.2",
  "Joule heating",
  "Double the current and the heat becomes four times as large, because H depends on the square of I.",
  [
    [
      ["H", "Heat (J)", 240, undefined, "nonnegative"],
      "I^{2}Rt",
      (v) => v.I ** 2 * v.R * v.t,
    ],
    [I, tex`\sqrt{\frac{H}{Rt}}`, (v) => Math.sqrt(v.H / (v.R * v.t))],
    [R, tex`\frac{H}{I^{2}t}`, (v) => v.H / (v.I ** 2 * v.t)],
    [t, tex`\frac{H}{I^{2}R}`, (v) => v.H / (v.I ** 2 * v.R)],
  ],
);
ratio(
  "power",
  "9.3",
  "Electric power",
  "One watt means one volt pushes one ampere. Power is the energy used each second.",
  P,
  [
    ["V", "Voltage (V)", 230, [0, 240, 1], "nonnegative"],
    ["I", "Current (A)", 0.5, [0, 15, 0.1], "nonnegative"],
  ],
);
relation(
  "power-rating",
  "9.5",
  "Resistance of a rated appliance",
  "At the same marked voltage, a high power appliance has a low resistance.",
  [
    [["R", "Resistance (Ω)", 484], tex`\frac{V^{2}}{P}`, (v) => v.V ** 2 / v.P],
    [
      ["P", "Power rating (W)", 100, [10, 2000, 10]],
      tex`\frac{V^{2}}{R}`,
      (v) => v.V ** 2 / v.R,
    ],
    [
      ["V", "Marked voltage (V)", 220, [12, 240, 1]],
      tex`\sqrt{PR}`,
      (v) => Math.sqrt(v.P * v.R),
    ],
  ],
);
ratio(
  "energy-units",
  "9.4 9.8",
  "Units of electricity (kWh)",
  "One unit is 1 kWh, or 3.6 × 10⁶ J. A 1000 W heater uses one unit in one hour.",
  ["W", "Energy (kWh)", 1, undefined, "nonnegative"],
  [["t", "Time (hours)", 5, [0, 24, 0.5], "nonnegative"], P],
  [],
  {
    scale: 1e-3,
    constant: ["", "1000\\,"],
  },
);
const bulbs = (["P_1", "P_2", "P_3"] as const).map(
  (name, i): Quantity => [
    name,
    `${name.replace("_", "")} (W)`,
    [25, 60, 100][i],
    [5, 500, 5],
  ],
);
relation(
  "bulbs",
  "9.6 9.7",
  "Bulbs in series and in parallel",
  "Solid line: series, where the total power is less than the smallest rating. Dashed line: parallel, where the ratings add up.",
  [
    [
      ["P_{series}", "Power in series (W)", 15],
      tex`\left(\frac{1}{P_1}+\frac{1}{P_2}+\frac{1}{P_3}\right)^{-1}`,
      (v) => 1 / (1 / v.P_1 + 1 / v.P_2 + 1 / v.P_3),
    ],
    [bulbs[0]],
    [bulbs[1]],
    [bulbs[2]],
  ],
  {
    other: (a, b, c) => a + b + c,
    legend: "parallel, P = P₁ + P₂ + P₃",
    graph: "Total power vs rating of one bulb",
  },
);
relation(
  "efficiency",
  "9.9",
  "Efficiency of a source",
  "Efficiency rises towards 100 % when R is much larger than r. At R = r it is only 50 %.",
  [
    [
      [tex`\eta`, "Efficiency (%)", 50, undefined, "percent"],
      tex`\frac{100R}{R+r}`,
      ({ R: load, r }) => (100 * load) / (load + r),
    ],
    [["R", "External resistance (Ω)", 6, [0, 30, 0.1], "nonnegative"]],
    [["r", "Internal resistance (Ω)", 2, [0.1, 10, 0.1]]],
  ],
  { formula: tex`\eta=\frac{V}{\mathcal{E}}=\frac{R}{R+r}` },
);
relation(
  "maximum-power",
  "9.10",
  "Maximum power theorem",
  "Move R along the axis. The curve is highest exactly where R equals the internal resistance r.",
  [
    [
      ["P", "Output power (W)", 8, undefined, "nonnegative"],
      tex`\frac{\mathcal{E}^{2}R}{(R+r)^{2}}`,
      (v) => (v[tex`\mathcal{E}`] ** 2 * v.R) / (v.R + v.r) ** 2,
    ],
    [["R", "External resistance (Ω)", 2, [0, 20, 0.1], "nonnegative"]],
    [["r", "Internal resistance (Ω)", 2, [0.5, 8, 0.1]]],
    [emf],
  ],
);
ratio(
  "wheatstone",
  "10.1 10.2",
  "Balanced Wheatstone bridge",
  "At balance no current flows through the galvanometer. Three known resistances give the fourth.",
  ["S", "Unknown S (Ω)", 30],
  [
    ["R", "R (Ω)", 20, [1, 100, 1]],
    ["Q", "Q (Ω)", 15, [1, 100, 1]],
  ],
  [["P", "P (Ω)", 10, [1, 100, 1]]],
  { formula: tex`\frac{P}{Q}=\frac{R}{S}` },
);

export { experiments, modes };
export const currentElectricityFormulas = widgets();
