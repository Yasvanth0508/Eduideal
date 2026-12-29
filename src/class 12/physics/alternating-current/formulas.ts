import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const deg = (radians: number) => (radians * 180) / Math.PI;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const emf = tex`\varepsilon`;
const peak = tex`\varepsilon_0`;
const omega = tex`\omega`;
const phi = tex`\phi`;
const rms = tex`\varepsilon_{RMS}`;

const time: Quantity = [
  "t",
  "Time (s)",
  0.005,
  [0, 0.04, 0.0005],
  "nonnegative",
];
const w: Quantity = [omega, "Angular frequency (rad/s)", 314, [31, 628, 1]];
const f: Quantity = ["f", "Frequency (Hz)", 50, [5, 200, 1]];
const E0: Quantity = [peak, "Peak emf (V)", 311, [0, 500, 1], "nonnegative"];
const I0: Quantity = [
  "I_0",
  "Peak current (A)",
  5,
  [0, 20, 0.1],
  "nonnegative",
];
const R: Quantity = ["R", "Resistance (Ω)", 100, [1, 500, 1]];
const L: Quantity = ["L", "Self inductance (H)", 0.1, [0.01, 2, 0.01]];
const C: Quantity = ["C", "Capacitance (F)", 2e-5, [1e-6, 1e-4, 1e-6]];
const XL: Quantity = [
  "X_L",
  "Inductive reactance (Ω)",
  80,
  [0, 300, 1],
  "nonnegative",
];
const XC: Quantity = [
  "X_C",
  "Capacitive reactance (Ω)",
  40,
  [0, 300, 1],
  "nonnegative",
];

relation(
  "alternating-emf",
  "1.1 10.4",
  "Alternating emf",
  "One full wave takes the time T. The emf is zero at 0, T/2 and T.",
  [
    [
      [emf, "Emf at the time t (V)", 311, undefined, "real"],
      tex`\varepsilon_0\sin(\omega t)`,
      (v) => v[peak] * Math.sin(v[omega] * v.t),
    ],
    [time],
    [
      E0,
      tex`\frac{\varepsilon}{\sin(\omega t)}`,
      (v) => v[emf] / Math.sin(v[omega] * v.t),
    ],
    [w],
  ],
  {
    graph: "Alternating emf vs time",
    formula: tex`\varepsilon=\varepsilon_0\sin\omega t`,
  },
);
relation(
  "alternating-current",
  "1.2",
  "Alternating current",
  "Above the axis the current runs one way, below the axis it runs the other way.",
  [
    [
      ["I", "Current at the time t (A)", 5, undefined, "real"],
      tex`I_0\sin(\omega t)`,
      (v) => v.I_0 * Math.sin(v[omega] * v.t),
    ],
    [time],
    [I0, tex`\frac{I}{\sin(\omega t)}`, (v) => v.I / Math.sin(v[omega] * v.t)],
    [w],
  ],
  { graph: "Alternating current vs time", formula: tex`I=I_0\sin\omega t` },
);
relation(
  "direct-current",
  "1.3",
  "Direct current",
  "A steady current is a straight line: the same size and the same direction all the time.",
  [
    [
      ["I", "Current (A)", 2, undefined, "nonnegative"],
      tex`\frac{V}{R}`,
      (v) => v.V / v.R,
    ],
    [["t", "Time (s)", 5, [0, 10, 0.1], "nonnegative"]],
    [
      ["V", "Steady voltage (V)", 12, [0, 24, 0.5], "nonnegative"],
      "IR",
      (v) => v.I * v.R,
    ],
    [
      ["R", "Resistance (Ω)", 6, [1, 50, 0.5]],
      tex`\frac{V}{I}`,
      (v) => v.V / v.I,
    ],
  ],
  { graph: "Direct current vs time", sketch: true },
);
relation(
  "time-period",
  "1.3",
  "Time period and frequency",
  "For 50 Hz one cycle takes 0.02 s. For a very small frequency T becomes very long.",
  [
    [["T", "Time period (s)", 0.02], tex`\frac{1}{f}`, (v) => 1 / v.f],
    [
      ["f", "Frequency (Hz)", 50, [1, 100, 1]],
      tex`\frac{1}{T}`,
      (v) => 1 / v.T,
    ],
  ],
);
relation(
  "angular-frequency",
  "2.2",
  "Angular frequency",
  "50 cycles in a second are 314 rad/s.",
  [
    [
      [omega, "Angular frequency (rad/s)", 314.16],
      tex`2\pi f`,
      (v) => 2 * Math.PI * v.f,
    ],
    [f, tex`\frac{\omega}{2\pi}`, (v) => v[omega] / (2 * Math.PI)],
  ],
);
relation(
  "charge-in-half-cycle",
  "2.2",
  "Charge in one half cycle",
  "A faster alternation leaves less time, so less charge flows in each half cycle.",
  [
    [
      ["q", "Charge in half a cycle (C)", 0.0318, undefined, "nonnegative"],
      tex`\frac{2I_0}{\omega}`,
      (v) => (2 * v.I_0) / v[omega],
    ],
    [w, tex`\frac{2I_0}{q}`, (v) => (2 * v.I_0) / v.q],
    [I0, tex`\frac{q\,\omega}{2}`, (v) => (v.q * v[omega]) / 2],
  ],
);
relation(
  "mean-current",
  "2.1 2.2",
  "Mean value of AC",
  "The mean over half a cycle is 63.7 % of the peak. Over a full cycle it is zero.",
  [
    [
      ["I_m", "Mean current (A)", 3.18, undefined, "nonnegative"],
      tex`\frac{2I_0}{\pi}`,
      (v) => (2 * v.I_0) / Math.PI,
    ],
    [I0, tex`\frac{\pi I_m}{2}`, (v) => (Math.PI * v.I_m) / 2],
  ],
);
relation(
  "mean-emf",
  "2.3 2.4",
  "Mean value of alternating emf",
  "The mean over half a cycle is 63.7 % of the peak emf.",
  [
    [
      [tex`\varepsilon_m`, "Mean emf (V)", 198, undefined, "nonnegative"],
      tex`\frac{2\varepsilon_0}{\pi}`,
      (v) => (2 * v[peak]) / Math.PI,
    ],
    [
      E0,
      tex`\frac{\pi\varepsilon_m}{2}`,
      (v) => (Math.PI * v[tex`\varepsilon_m`]) / 2,
    ],
  ],
);
relation(
  "rms-current",
  "3.1 3.2",
  "RMS value of AC",
  "The rms value is 70.7 % of the peak. The dashed line is the mean value, 63.7 %.",
  [
    [
      ["I_{RMS}", "RMS current (A)", 3.54, undefined, "nonnegative"],
      tex`\frac{I_0}{\sqrt{2}}`,
      (v) => v.I_0 / Math.SQRT2,
    ],
    [I0, tex`\sqrt{2}\,I_{RMS}`, (v) => Math.SQRT2 * v["I_{RMS}"]],
  ],
  {
    other: (top) => (2 * top) / Math.PI,
    legend: "mean value over half a cycle",
  },
);
relation(
  "heat-of-ac",
  "3.2",
  "Heat of an alternating current",
  "Twice the peak current gives four times the heat.",
  [
    [
      ["H", "Heat in the time T (J)", 1250, undefined, "nonnegative"],
      tex`\frac{I_0^{2}RT}{2}`,
      (v) => (v.I_0 ** 2 * v.R * v.T) / 2,
    ],
    [I0, tex`\sqrt{\frac{2H}{RT}}`, (v) => Math.sqrt((2 * v.H) / (v.R * v.T))],
    [R, tex`\frac{2H}{I_0^{2}T}`, (v) => (2 * v.H) / (v.I_0 ** 2 * v.T)],
    [
      ["T", "Time (s), many full cycles", 1, [0.1, 60, 0.1]],
      tex`\frac{2H}{I_0^{2}R}`,
      (v) => (2 * v.H) / (v.I_0 ** 2 * v.R),
    ],
  ],
);
relation(
  "power-at-an-instant",
  "3.1",
  "Heating power at each instant",
  "I² is never negative, so both halves of the cycle heat the wire. The dashed line is the average power.",
  [
    [
      ["P", "Power at the time t (W)", 2500, undefined, "nonnegative"],
      tex`I_0^{2}R\sin^{2}(\omega t)`,
      (v) => v.I_0 ** 2 * v.R * Math.sin(v[omega] * v.t) ** 2,
    ],
    [time],
    [I0],
    [R],
    [w],
  ],
  {
    other: (_t, top, ohm) => (top ** 2 * ohm) / 2,
    legend: "average power, I₀²R/2",
  },
);
relation(
  "rms-emf",
  "3.3 3.4",
  "RMS value of alternating emf",
  "The 220 V of the mains is an rms value. Its peak is 311 V.",
  [
    [
      [rms, "RMS emf (V)", 220, undefined, "nonnegative"],
      tex`\frac{\varepsilon_0}{\sqrt{2}}`,
      (v) => v[peak] / Math.SQRT2,
    ],
    [E0, tex`\sqrt{2}\,\varepsilon_{RMS}`, (v) => Math.SQRT2 * v[rms]],
  ],
);

/** Emf drawn as large as the current, to compare the phases. */
const emfShape = (top: number, t: number, speed: number) =>
  1.25 * top * Math.sin(speed * t);
relation(
  "resistor-wave",
  "4.1",
  "Current in a resistor",
  "Both curves cross zero and reach their peaks together. The phase difference is zero.",
  [
    [
      ["I", "Current at the time t (A)", 3.11, undefined, "real"],
      tex`\frac{\varepsilon_0}{R}\sin(\omega t)`,
      (v) => (v[peak] / v.R) * Math.sin(v[omega] * v.t),
    ],
    [time],
    [
      E0,
      tex`\frac{IR}{\sin(\omega t)}`,
      (v) => (v.I * v.R) / Math.sin(v[omega] * v.t),
    ],
    [
      R,
      tex`\frac{\varepsilon_0\sin(\omega t)}{I}`,
      (v) => (v[peak] * Math.sin(v[omega] * v.t)) / v.I,
    ],
    [w],
  ],
  {
    graph: "Current and emf vs time",
    other: (t, top, ohm, speed) => emfShape(top / ohm, t, speed),
    legend: "shape of the emf",
    formula: tex`I=\frac{\varepsilon_0\sin\omega t}{R}`,
  },
);
relation(
  "capacitor-wave",
  "4.2",
  "Current in a capacitor",
  "The current reaches its peak a quarter of a cycle before the emf.",
  [
    [
      ["I", "Current at the time t (A)", 1.95, undefined, "real"],
      tex`\omega C\varepsilon_0\cos(\omega t)`,
      (v) => v[omega] * v.C * v[peak] * Math.cos(v[omega] * v.t),
    ],
    [["t", "Time (s)", 0, [0, 0.04, 0.0005], "nonnegative"]],
    [
      E0,
      tex`\frac{I}{\omega C\cos(\omega t)}`,
      (v) => v.I / (v[omega] * v.C * Math.cos(v[omega] * v.t)),
    ],
    [
      C,
      tex`\frac{I}{\omega\varepsilon_0\cos(\omega t)}`,
      (v) => v.I / (v[omega] * v[peak] * Math.cos(v[omega] * v.t)),
    ],
    [w],
  ],
  {
    graph: "Current and emf vs time",
    other: (t, top, farad, speed) => emfShape(top * speed * farad, t, speed),
    legend: "shape of the emf",
    formula: tex`I=\omega C\varepsilon_0\cos\omega t`,
  },
);
relation(
  "inductor-wave",
  "4.3",
  "Current in an inductor",
  "The current reaches its peak a quarter of a cycle after the emf.",
  [
    [
      ["I", "Current at the time t (A)", -9.9, undefined, "real"],
      tex`-\frac{\varepsilon_0}{\omega L}\cos(\omega t)`,
      (v) => (-v[peak] / (v[omega] * v.L)) * Math.cos(v[omega] * v.t),
    ],
    [["t", "Time (s)", 0, [0, 0.04, 0.0005], "nonnegative"]],
    [
      E0,
      tex`-\frac{\omega LI}{\cos(\omega t)}`,
      (v) => (-v[omega] * v.L * v.I) / Math.cos(v[omega] * v.t),
    ],
    [
      L,
      tex`-\frac{\varepsilon_0\cos(\omega t)}{\omega I}`,
      (v) => (-v[peak] * Math.cos(v[omega] * v.t)) / (v[omega] * v.I),
    ],
    [w],
  ],
  {
    graph: "Current and emf vs time",
    other: (t, top, henry, speed) => emfShape(top / (speed * henry), t, speed),
    legend: "shape of the emf",
    formula: tex`I=-\frac{\varepsilon_0}{\omega L}\cos\omega t`,
  },
);
relation(
  "inductive-reactance",
  "5.1",
  "Inductive reactance",
  "A straight line through zero: an inductor lets DC pass and holds back high frequencies.",
  [
    [
      ["X_L", "Inductive reactance (Ω)", 31.4, undefined, "nonnegative"],
      "2\\pi fL",
      (v) => 2 * Math.PI * v.f * v.L,
    ],
    [f, tex`\frac{X_L}{2\pi L}`, (v) => v.X_L / (2 * Math.PI * v.L)],
    [L, tex`\frac{X_L}{2\pi f}`, (v) => v.X_L / (2 * Math.PI * v.f)],
  ],
);
relation(
  "capacitive-reactance",
  "5.2",
  "Capacitive reactance",
  "Very large at low frequency and small at high frequency: a capacitor blocks DC.",
  [
    [
      ["X_C", "Capacitive reactance (Ω)", 159],
      tex`\frac{1}{2\pi fC}`,
      (v) => 1 / (2 * Math.PI * v.f * v.C),
    ],
    [f, tex`\frac{1}{2\pi X_CC}`, (v) => 1 / (2 * Math.PI * v.X_C * v.C)],
    [C, tex`\frac{1}{2\pi fX_C}`, (v) => 1 / (2 * Math.PI * v.f * v.X_C)],
  ],
);
relation(
  "impedance",
  "5.3 5.4",
  "Impedance of an LCR circuit",
  "Z is smallest when X_L equals X_C. Then only R is left.",
  [
    [
      ["Z", "Impedance (Ω)", 107.7],
      tex`\sqrt{(X_L-X_C)^{2}+R^{2}}`,
      (v) => Math.hypot(v.X_L - v.X_C, v.R),
    ],
    [XL],
    [XC],
    [
      R,
      tex`\sqrt{Z^{2}-(X_L-X_C)^{2}}`,
      (v) => Math.sqrt(v.Z ** 2 - (v.X_L - v.X_C) ** 2),
    ],
  ],
  {
    formula: tex`Z=\sqrt{(X_L-X_C)^{2}+R^{2}}`,
    graph: "Impedance vs inductive reactance",
  },
);
relation(
  "phase-angle",
  "5.4",
  "Phase difference",
  "Positive: the voltage leads. Negative: the current leads. Zero: resonance.",
  [
    [
      [phi, "Phase difference (°)", 21.8, undefined, "real"],
      tex`\tan^{-1}\left(\frac{X_L-X_C}{R}\right)`,
      (v) => deg(Math.atan2(v.X_L - v.X_C, v.R)),
    ],
    [XL, tex`X_C+R\tan\phi`, (v) => v.X_C + v.R * Math.tan(rad(v[phi]))],
    [XC, tex`X_L-R\tan\phi`, (v) => v.X_L - v.R * Math.tan(rad(v[phi]))],
    [
      R,
      tex`\frac{X_L-X_C}{\tan\phi}`,
      (v) => (v.X_L - v.X_C) / Math.tan(rad(v[phi])),
    ],
  ],
);
const cosine = tex`\cos\phi`;
relation(
  "power-factor",
  "5.4 5.5 5.6 7.1",
  "Power factor",
  "1 for a pure resistor. It gets smaller when the impedance grows.",
  [
    [
      [cosine, "Power factor", 0.8, undefined, "nonnegative"],
      tex`\frac{R}{Z}`,
      (v) => v.R / v.Z,
    ],
    [
      ["Z", "Impedance (Ω)", 125, [100, 500, 1]],
      tex`\frac{R}{\cos\phi}`,
      (v) => v.R / v[cosine],
    ],
    [
      ["R", "Resistance (Ω)", 100, [1, 100, 1]],
      tex`Z\cos\phi`,
      (v) => v.Z * v[cosine],
    ],
  ],
);
relation(
  "resultant-voltage",
  "5.4",
  "Voltages in a series circuit",
  "The three voltages do not simply add up, because they are out of phase.",
  [
    [
      ["V", "Total voltage (V)", 100, undefined, "nonnegative"],
      tex`\sqrt{(V_L-V_C)^{2}+V_R^{2}}`,
      (v) => Math.hypot(v.V_L - v.V_C, v.V_R),
    ],
    [["V_L", "Voltage across L (V)", 120, [0, 300, 1], "nonnegative"]],
    [["V_C", "Voltage across C (V)", 60, [0, 300, 1], "nonnegative"]],
    [
      ["V_R", "Voltage across R (V)", 80, [0, 300, 1], "nonnegative"],
      tex`\sqrt{V^{2}-(V_L-V_C)^{2}}`,
      (v) => Math.sqrt(v.V ** 2 - (v.V_L - v.V_C) ** 2),
    ],
  ],
  {
    formula: tex`V=\sqrt{(V_L-V_C)^{2}+V_R^{2}}`,
    graph: "Total voltage vs voltage across L",
  },
);
ratio(
  "ac-current",
  "5.4 5.5 5.6",
  "Current in an AC circuit",
  "Ohm's law for AC: the impedance takes the place of the resistance.",
  ["I", "Current (A)", 2, undefined, "nonnegative"],
  [["V", "Voltage (V)", 220, [0, 400, 1], "nonnegative"]],
  [["Z", "Impedance (Ω)", 110, [1, 500, 1]]],
);
relation(
  "rl-impedance",
  "5.5",
  "Impedance of an R-L circuit",
  "At X_L = 0 only R is left. For a large X_L the impedance is nearly X_L.",
  [
    [
      ["Z", "Impedance (Ω)", 128],
      tex`\sqrt{X_L^{2}+R^{2}}`,
      (v) => Math.hypot(v.X_L, v.R),
    ],
    [XL, tex`\sqrt{Z^{2}-R^{2}}`, (v) => Math.sqrt(v.Z ** 2 - v.R ** 2)],
    [R, tex`\sqrt{Z^{2}-X_L^{2}}`, (v) => Math.sqrt(v.Z ** 2 - v.X_L ** 2)],
  ],
  { formula: tex`Z=\sqrt{X_L^{2}+R^{2}}` },
);
relation(
  "rc-impedance",
  "5.6",
  "Impedance of an R-C circuit",
  "At X_C = 0 only R is left. For a large X_C the impedance is nearly X_C.",
  [
    [
      ["Z", "Impedance (Ω)", 107.7],
      tex`\sqrt{X_C^{2}+R^{2}}`,
      (v) => Math.hypot(v.X_C, v.R),
    ],
    [XC, tex`\sqrt{Z^{2}-R^{2}}`, (v) => Math.sqrt(v.Z ** 2 - v.R ** 2)],
    [R, tex`\sqrt{Z^{2}-X_C^{2}}`, (v) => Math.sqrt(v.Z ** 2 - v.X_C ** 2)],
  ],
  { formula: tex`Z=\sqrt{X_C^{2}+R^{2}}` },
);
const henry: Quantity = ["L", "Self inductance (H)", 0.1, [0.01, 1, 0.01]];
const farad: Quantity = ["C", "Capacitance (F)", 1e-5, [1e-6, 1e-4, 1e-6]];
relation(
  "resonance-frequency",
  "6.2",
  "Resonance frequency",
  "Four times the capacitance gives half the resonance frequency.",
  [
    [
      ["f", "Resonance frequency (Hz)", 159],
      tex`\frac{1}{2\pi\sqrt{LC}}`,
      (v) => 1 / (2 * Math.PI * Math.sqrt(v.L * v.C)),
    ],
    [
      farad,
      tex`\frac{1}{(2\pi f)^{2}L}`,
      (v) => 1 / ((2 * Math.PI * v.f) ** 2 * v.L),
    ],
    [
      henry,
      tex`\frac{1}{(2\pi f)^{2}C}`,
      (v) => 1 / ((2 * Math.PI * v.f) ** 2 * v.C),
    ],
  ],
);
const line = (v: number, ohm: number, h: number, c: number, hz: number) =>
  v / Math.hypot(ohm, 2 * Math.PI * hz * h - 1 / (2 * Math.PI * hz * c));
relation(
  "resonance-curve",
  "6.1 6.3",
  "Resonance curve",
  "The peak stands at the resonance frequency. With twice the resistance (dashed) it is only half as high and less sharp.",
  [
    [
      ["I", "Current (A)", 2, undefined, "nonnegative"],
      tex`\frac{V}{\sqrt{\left(2\pi fL-\frac{1}{2\pi fC}\right)^{2}+R^{2}}}`,
      (v) => line(v.V, v.R, v.L, v.C, v.f),
    ],
    [["f", "Frequency (Hz)", 159, [20, 400, 1]]],
    [
      ["V", "Voltage (V)", 40, [0, 240, 1], "nonnegative"],
      tex`I\sqrt{\left(2\pi fL-\frac{1}{2\pi fC}\right)^{2}+R^{2}}`,
      (v) => v.I / line(1, v.R, v.L, v.C, v.f),
    ],
    [["R", "Resistance (Ω)", 20, [5, 200, 1]]],
    [henry],
    [farad],
  ],
  {
    graph: "Current vs frequency",
    other: (hz, volt, ohm, h, c) => line(volt, 2 * ohm, h, c, hz),
    legend: "the same circuit with 2R",
  },
);
relation(
  "quality-factor",
  "6.4",
  "Quality factor",
  "A small resistance gives a large Q and a sharp resonance.",
  [
    [
      ["Q", "Quality factor", 5],
      tex`\frac{1}{R}\sqrt{\frac{L}{C}}`,
      (v) => Math.sqrt(v.L / v.C) / v.R,
    ],
    [
      ["R", "Resistance (Ω)", 20, [2, 200, 1]],
      tex`\frac{1}{Q}\sqrt{\frac{L}{C}}`,
      (v) => Math.sqrt(v.L / v.C) / v.Q,
    ],
    [henry, tex`Q^{2}R^{2}C`, (v) => (v.Q * v.R) ** 2 * v.C],
    [farad, tex`\frac{L}{Q^{2}R^{2}}`, (v) => v.L / (v.Q * v.R) ** 2],
  ],
);
const angle: Quantity = [phi, "Phase difference (°)", 60, [-90, 90, 1], "real"];
relation(
  "average-power",
  "7.1 7.2 7.3 7.4 7.5",
  "Average power",
  "Largest at 0° (resistor), zero at 90° (pure inductor or capacitor).",
  [
    [
      ["P", "Average power (W)", 220, undefined, "real"],
      tex`\varepsilon_{RMS}I_{RMS}\cos\phi`,
      (v) => v[rms] * v["I_{RMS}"] * Math.cos(rad(v[phi])),
    ],
    [
      angle,
      tex`\cos^{-1}\left(\frac{P}{\varepsilon_{RMS}I_{RMS}}\right)`,
      (v) => deg(Math.acos(v.P / (v[rms] * v["I_{RMS}"]))),
    ],
    [
      [rms, "RMS emf (V)", 220, [0, 400, 1], "nonnegative"],
      tex`\frac{P}{I_{RMS}\cos\phi}`,
      (v) => v.P / (v["I_{RMS}"] * Math.cos(rad(v[phi]))),
    ],
    [
      ["I_{RMS}", "RMS current (A)", 2, [0, 10, 0.1], "nonnegative"],
      tex`\frac{P}{\varepsilon_{RMS}\cos\phi}`,
      (v) => v.P / (v[rms] * Math.cos(rad(v[phi]))),
    ],
  ],
  { formula: tex`P=\varepsilon_{RMS}\,I_{RMS}\cos\phi` },
);
relation(
  "inductor-energy",
  "7.6",
  "Energy stored in an inductor",
  "Twice the current stores four times the energy.",
  [
    [
      ["U", "Energy (J)", 0.2, undefined, "nonnegative"],
      tex`\frac{1}{2}LI^{2}`,
      (v) => (v.L * v.I ** 2) / 2,
    ],
    [
      ["I", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
      tex`\sqrt{\frac{2U}{L}}`,
      (v) => Math.sqrt((2 * v.U) / v.L),
    ],
    [L, tex`\frac{2U}{I^{2}}`, (v) => (2 * v.U) / v.I ** 2],
  ],
);
ratio(
  "capacitor-voltage",
  "8.3",
  "Voltage across the capacitor",
  "While the charge flows away, the voltage falls in the same proportion.",
  ["V", "Voltage (V)", 10, undefined, "nonnegative"],
  [["q", "Charge (C)", 1e-4, [0, 1e-3, 1e-5], "nonnegative"]],
  [["C", "Capacitance (F)", 1e-5, [1e-6, 1e-4, 1e-6]]],
);
relation(
  "lc-frequency",
  "8.6",
  "Angular frequency of an LC circuit",
  "Small coils and small capacitors swing faster.",
  [
    [
      [omega, "Angular frequency (rad/s)", 1000],
      tex`\frac{1}{\sqrt{LC}}`,
      (v) => 1 / Math.sqrt(v.L * v.C),
    ],
    [farad, tex`\frac{1}{\omega^{2}L}`, (v) => 1 / (v[omega] ** 2 * v.L)],
    [henry, tex`\frac{1}{\omega^{2}C}`, (v) => 1 / (v[omega] ** 2 * v.C)],
  ],
);
relation(
  "undamped-oscillation",
  "8.5 8.7",
  "Undamped oscillation",
  "Without loss of energy the charge swings for ever with the same amplitude.",
  [
    [
      ["q", "Charge at the time t (C)", 1e-4, undefined, "real"],
      tex`q_0\cos(\omega t)`,
      (v) => v.q_0 * Math.cos(v[omega] * v.t),
    ],
    [["t", "Time (s)", 0, [0, 0.03, 0.0001], "nonnegative"]],
    [
      ["q_0", "Charge at the start (C)", 1e-4, [0, 1e-3, 1e-5], "nonnegative"],
      tex`\frac{q}{\cos(\omega t)}`,
      (v) => v.q / Math.cos(v[omega] * v.t),
    ],
    [[omega, "Angular frequency (rad/s)", 1000, [100, 2000, 10]]],
  ],
  { graph: "Charge vs time, no loss", sketch: true },
);
relation(
  "damped-oscillation",
  "8.7",
  "Damped oscillation",
  "With a resistance each swing is a little smaller than the one before. The dashed line shows the falling amplitude.",
  [
    [
      ["q", "Charge at the time t (C)", 1e-4, undefined, "real"],
      tex`q_0\,e^{-bt}\cos(\omega t)`,
      (v) => v.q_0 * Math.exp(-v.b * v.t) * Math.cos(v[omega] * v.t),
    ],
    [["t", "Time (s)", 0, [0, 0.03, 0.0001], "nonnegative"]],
    [["q_0", "Charge at the start (C)", 1e-4, [0, 1e-3, 1e-5], "nonnegative"]],
    [["b", "Damping (1/s)", 80, [0, 400, 5], "nonnegative"]],
    [[omega, "Angular frequency (rad/s)", 1000, [100, 2000, 10]]],
  ],
  {
    graph: "Charge vs time, with loss",
    sketch: true,
    other: (t, start, b) => start * Math.exp(-b * t),
    legend: "amplitude",
  },
);
relation(
  "transformer-voltage",
  "9.3 9.4",
  "Voltage of a transformer",
  "More turns on the secondary give a higher voltage. Equal turns leave it unchanged.",
  [
    [
      [tex`\varepsilon_S`, "Secondary emf (V)", 440, undefined, "nonnegative"],
      tex`\varepsilon_P\,\frac{N_S}{N_P}`,
      (v) => (v[tex`\varepsilon_P`] * v.N_S) / v.N_P,
    ],
    [
      ["N_S", "Turns of the secondary", 200, [10, 2000, 10]],
      tex`N_P\,\frac{\varepsilon_S}{\varepsilon_P}`,
      (v) => (v.N_P * v[tex`\varepsilon_S`]) / v[tex`\varepsilon_P`],
    ],
    [
      [tex`\varepsilon_P`, "Primary emf (V)", 220, [0, 400, 1], "nonnegative"],
      tex`\varepsilon_S\,\frac{N_P}{N_S}`,
      (v) => (v[tex`\varepsilon_S`] * v.N_P) / v.N_S,
    ],
    [
      ["N_P", "Turns of the primary", 100, [10, 2000, 10]],
      tex`N_S\,\frac{\varepsilon_P}{\varepsilon_S}`,
      (v) => (v.N_S * v[tex`\varepsilon_P`]) / v[tex`\varepsilon_S`],
    ],
  ],
  { formula: tex`\frac{\varepsilon_S}{\varepsilon_P}=\frac{N_S}{N_P}` },
);
relation(
  "transformer-current",
  "9.3",
  "Current of an ideal transformer",
  "When the voltage goes up, the current goes down in the same ratio.",
  [
    [
      ["I_S", "Secondary current (A)", 5, undefined, "nonnegative"],
      tex`I_P\,\frac{N_P}{N_S}`,
      (v) => (v.I_P * v.N_P) / v.N_S,
    ],
    [
      ["N_S", "Turns of the secondary", 200, [10, 2000, 10]],
      tex`N_P\,\frac{I_P}{I_S}`,
      (v) => (v.N_P * v.I_P) / v.I_S,
    ],
    [
      ["I_P", "Primary current (A)", 10, [0, 50, 0.5], "nonnegative"],
      tex`I_S\,\frac{N_S}{N_P}`,
      (v) => (v.I_S * v.N_S) / v.N_P,
    ],
    [
      ["N_P", "Turns of the primary", 100, [10, 2000, 10]],
      tex`N_S\,\frac{I_S}{I_P}`,
      (v) => (v.N_S * v.I_S) / v.I_P,
    ],
  ],
);
relation(
  "transformer-efficiency",
  "9.5",
  "Efficiency of a transformer",
  "100 % would mean no loss at all.",
  [
    [
      [tex`\eta`, "Efficiency (%)", 95, undefined, "nonnegative"],
      tex`\frac{\varepsilon_SI_S}{\varepsilon_PI_P}\times100`,
      (v) =>
        (100 * v[tex`\varepsilon_S`] * v.I_S) / (v[tex`\varepsilon_P`] * v.I_P),
    ],
    [
      ["I_S", "Secondary current (A)", 4.75, [0, 10, 0.05], "nonnegative"],
      tex`\frac{\eta\,\varepsilon_PI_P}{100\,\varepsilon_S}`,
      (v) =>
        (v[tex`\eta`] * v[tex`\varepsilon_P`] * v.I_P) /
        (100 * v[tex`\varepsilon_S`]),
    ],
    [
      [tex`\varepsilon_S`, "Secondary emf (V)", 440, [1, 1000, 1]],
      tex`\frac{\eta\,\varepsilon_PI_P}{100\,I_S}`,
      (v) => (v[tex`\eta`] * v[tex`\varepsilon_P`] * v.I_P) / (100 * v.I_S),
    ],
    [
      [tex`\varepsilon_P`, "Primary emf (V)", 220, [1, 1000, 1]],
      tex`\frac{100\,\varepsilon_SI_S}{\eta\,I_P}`,
      (v) => (100 * v[tex`\varepsilon_S`] * v.I_S) / (v[tex`\eta`] * v.I_P),
    ],
    [
      ["I_P", "Primary current (A)", 10, [0.5, 50, 0.5]],
      tex`\frac{100\,\varepsilon_SI_S}{\eta\,\varepsilon_P}`,
      (v) =>
        (100 * v[tex`\varepsilon_S`] * v.I_S) /
        (v[tex`\eta`] * v[tex`\varepsilon_P`]),
    ],
  ],
);
ratio(
  "generator-peak",
  "10.4",
  "Maximum emf of a generator",
  "Turn the armature faster and the peak of the emf grows in proportion.",
  [peak, "Maximum emf (V)", 314, undefined, "nonnegative"],
  [
    [omega, "Angular velocity (rad/s)", 314, [0, 628, 1], "nonnegative"],
    ["N", "Number of turns", 100, [1, 1000, 1]],
    ["B", "Magnetic field (T)", 1, [0, 2, 0.01], "nonnegative"],
    ["A", "Area of the coil (m²)", 0.01, [0.001, 0.1, 0.001]],
  ],
  [],
  { formula: tex`\varepsilon_0=NBA\omega` },
);
relation(
  "choke-current",
  "10.5",
  "Current through a choke coil",
  "More inductance means less current, and almost no heat.",
  [
    [
      ["I", "Current (A)", 0.7, undefined, "nonnegative"],
      tex`\frac{\varepsilon}{\omega L}`,
      (v) => v[emf] / (v[omega] * v.L),
    ],
    [
      ["L", "Self inductance (H)", 1, [0.1, 5, 0.1]],
      tex`\frac{\varepsilon}{\omega I}`,
      (v) => v[emf] / (v[omega] * v.I),
    ],
    [
      [emf, "RMS emf (V)", 220, [0, 400, 1], "nonnegative"],
      tex`I\omega L`,
      (v) => v.I * v[omega] * v.L,
    ],
    [w, tex`\frac{\varepsilon}{LI}`, (v) => v[emf] / (v.L * v.I)],
  ],
  { formula: tex`I=\frac{\varepsilon}{X_L}=\frac{\varepsilon}{\omega L}` },
);

export { experiments, modes };
export const alternatingFormulas = widgets();
