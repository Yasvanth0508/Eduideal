import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const phi = tex`\phi_0`;
const nu = tex`\nu`;
const nu0 = tex`\nu_0`;
const lambda = tex`\lambda`;
/** Planck's constant (J s), charge of the electron (C), speed of light (m/s). */
const H = 6.63e-34;
const E = 1.6e-19;
const C = 3e8;
const ELECTRON = 9.11e-31;
/** Planck's constant in eV s, for energies in electron volts. */
const HE = H / E;

const work: Quantity = [phi, "Work function (eV)", 2.14, [1.5, 6, 0.01]];
const threshold: Quantity = [
  nu0,
  "Threshold frequency (Hz)",
  5e14,
  [3e14, 1.4e15, 1e13],
];
const light: Quantity = [
  nu,
  "Frequency of the light (Hz)",
  8e14,
  [1e14, 2e15, 1e13],
];
const wave: Quantity = [
  lambda,
  "Wavelength of the light (nm)",
  500,
  [100, 1000, 5],
];
const intensity: Quantity = [
  "I_0",
  "Intensity of the light (W/m²)",
  5,
  [0, 20, 0.1],
  "nonnegative",
];

ratio(
  "electron-volt",
  "2.1",
  "Electron volt and joule",
  "One electron volt is a tiny energy, but it is a handy unit for a single electron.",
  ["E", "Energy (J)", 3.424e-19],
  [["W", "Energy (eV)", 2.14, [0, 10, 0.01], "nonnegative"]],
  [],
  {
    scale: E,
    constant: [tex`1.6\times10^{-19}\,`],
    formula: tex`1\ \text{eV}=1.6\times10^{-19}\ \text{J}`,
  },
);
ratio(
  "threshold-frequency",
  "2.1 7.1 7.2",
  "Work function and threshold frequency",
  "A metal with a larger work function needs light of a higher frequency. Here 1 eV = 1.6 × 10⁻¹⁹ J and h = 6.63 × 10⁻³⁴ J s.",
  [phi, "Work function (eV)", 2.14],
  [[nu0, "Threshold frequency (Hz)", 5.16e14, [3e14, 1.4e15, 1e12]]],
  [],
  { scale: HE, constant: ["h"], formula: tex`\phi_0=h\nu_0` },
);
relation(
  "photocurrent-and-intensity",
  "6.1 8.1",
  "Photocurrent and intensity",
  "Twice the intensity means twice as many photons, so twice the current. The constant k depends on the metal and the lamp.",
  [
    [
      ["I", "Photocurrent (μA)", 10, undefined, "nonnegative"],
      "k\\,I_0",
      (v) => v.k * v.I_0,
    ],
    [intensity, tex`\frac{I}{k}`, (v) => v.I / v.k],
    [
      ["k", "Constant k (μA per W/m²)", 2, [0.5, 5, 0.1]],
      tex`\frac{I}{I_0}`,
      (v) => v.I / v.I_0,
    ],
  ],
  { graph: "Photocurrent vs intensity", formula: tex`I\propto I_0` },
);
relation(
  "photoelectric-equation",
  "7.1 7.2 7.3",
  "Einstein's photoelectric equation",
  "Below the threshold frequency there is no emission. Above it every extra bit of frequency becomes kinetic energy.",
  [
    [
      [
        "K_{max}",
        "Maximum kinetic energy (eV)",
        1.24,
        undefined,
        "nonnegative",
      ],
      tex`h(\nu-\nu_0)`,
      (v) => Math.max(0, HE * (v[nu] - v[nu0])),
    ],
    [light, tex`\nu_0+\frac{K_{max}}{h}`, (v) => v[nu0] + v["K_{max}"] / HE],
    [threshold, tex`\nu-\frac{K_{max}}{h}`, (v) => v[nu] - v["K_{max}"] / HE],
  ],
  { graph: "Kinetic energy vs frequency" },
);
relation(
  "electron-speed",
  "7.1",
  "Speed of the fastest photoelectrons",
  "The fastest photoelectrons move with several hundred kilometres per second. The mass of the electron is 9.11 × 10⁻³¹ kg.",
  [
    [
      [
        "K_{max}",
        "Maximum kinetic energy (J)",
        1.64e-19,
        undefined,
        "nonnegative",
      ],
      tex`\frac{1}{2}mv_{max}^{2}`,
      (v) => 0.5 * ELECTRON * v["v_{max}"] ** 2,
    ],
    [
      ["v_{max}", "Maximum speed (m/s)", 6e5, [0, 1.5e6, 1e4], "nonnegative"],
      tex`\sqrt{\frac{2K_{max}}{m}}`,
      (v) => Math.sqrt((2 * v["K_{max}"]) / ELECTRON),
    ],
  ],
);

const saturation: Quantity = [
  "I_s",
  "Saturation current (μA)",
  5,
  [1, 10, 0.5],
];
const plate: Quantity = [
  "V",
  "Potential of plate A (V)",
  2,
  [-4, 8, 0.05],
  "real",
];
const stop: Quantity = [
  "V_0",
  "Stopping potential (V)",
  1.5,
  [0.5, 3, 0.05],
  "nonnegative",
];
/** Only the shape of the measured curve: zero, steep rise, saturation. */
const collected = (potential: number, most: number, cutoff: number) =>
  potential <= -cutoff
    ? 0
    : most * (1 - Math.exp(-(((potential + cutoff) / 1.5) ** 1.3)));
relation(
  "saturation-and-stopping",
  "8.2",
  "Photocurrent and potential of plate A",
  "Move to the right: the current rises and becomes constant. Move to the left: at the stopping potential it is zero.",
  [
    [
      ["I", "Photocurrent (μA)", 4.9, undefined, "nonnegative"],
      tex`I_s\left(1-e^{-\left(\frac{V+V_0}{1.5}\right)^{1.3}}\right)`,
      (v) => collected(v.V, v.I_s, v.V_0),
    ],
    [plate],
    [saturation],
    [stop],
  ],
  { graph: "Photocurrent vs potential", sketch: true },
);
ratio(
  "stopping-potential",
  "8.2 10.3",
  "Stopping potential",
  "The electric field takes away the kinetic energy of the fastest electrons. An electron with 1.6 × 10⁻¹⁹ J (1 eV) is stopped by 1 V.",
  ["K_{max}", "Maximum kinetic energy (J)", 2.4e-19],
  [["V_0", "Stopping potential (V)", 1.5, [0, 5, 0.01], "nonnegative"]],
  [],
  { scale: E, constant: ["e\\,"], formula: "eV_0=K_{max}" },
);
relation(
  "three-intensities",
  "6.1 8.3",
  "Same frequency, more intensity",
  "The dashed curve belongs to light with twice the intensity. It is twice as high, but both curves start at the same point.",
  [
    [
      ["I", "Photocurrent (μA)", 3.9, undefined, "nonnegative"],
      tex`I_s\left(1-e^{-\left(\frac{V+V_0}{1.5}\right)^{1.3}}\right)`,
      (v) => collected(v.V, v.I_s, v.V_0),
    ],
    [plate],
    [["I_s", "Saturation current (μA)", 4, [1, 6, 0.5]]],
    [stop],
  ],
  {
    graph: "Photocurrent vs potential, two intensities",
    sketch: true,
    other: (potential, most, cutoff) => collected(potential, 2 * most, cutoff),
    legend: "twice the intensity",
  },
);
relation(
  "three-frequencies",
  "6.2 8.4",
  "Same intensity, higher frequency",
  "The dashed curve belongs to light of a higher frequency. It starts farther to the left, but both curves reach the same height.",
  [
    [
      ["I", "Photocurrent (μA)", 4.8, undefined, "nonnegative"],
      tex`I_s\left(1-e^{-\left(\frac{V+V_0}{1.5}\right)^{1.3}}\right)`,
      (v) => collected(v.V, v.I_s, v.V_0),
    ],
    [plate],
    [saturation],
    [["V_0", "Stopping potential (V)", 1, [0.5, 2.5, 0.05], "nonnegative"]],
  ],
  {
    graph: "Photocurrent vs potential, two frequencies",
    sketch: true,
    other: (potential, most, cutoff) => collected(potential, most, cutoff + 1),
    legend: "higher frequency, stopping potential 1 V larger",
  },
);
relation(
  "stopping-and-frequency",
  "6.2 8.5",
  "Stopping potential and frequency",
  "The line cuts the frequency axis at the threshold frequency. The dashed line is a second metal with 4.2 eV: it has the same slope. The part below the axis only shows where the line comes from.",
  [
    [
      ["V_0", "Stopping potential (V)", 1.175, undefined, "real"],
      tex`\frac{h\nu-\phi_0}{e}`,
      (v) => HE * v[nu] - v[phi],
    ],
    [
      [nu, "Frequency of the light (Hz)", 8e14, [0, 2e15, 1e13]],
      tex`\frac{eV_0+\phi_0}{h}`,
      (v) => (v.V_0 + v[phi]) / HE,
    ],
    [work, tex`h\nu-eV_0`, (v) => HE * v[nu] - v.V_0],
  ],
  {
    graph: "Stopping potential vs frequency",
    formula: tex`V_0=\frac{h}{e}\nu-\frac{\phi_0}{e}`,
    other: (frequency) => HE * frequency - 4.2,
    legend: "second metal, work function 4.2 eV",
  },
);
relation(
  "current-and-frequency",
  "8.6",
  "Photocurrent and frequency",
  "Below the threshold frequency nothing happens. Above it the current is constant, if the number of photons per second stays the same.",
  [
    [
      ["I", "Photocurrent (μA)", 5, undefined, "nonnegative"],
      tex`I_s\ (\nu\geq\nu_0)`,
      (v) => (v[nu] >= v[nu0] ? v.I_s : 0),
    ],
    [light],
    [threshold],
    [saturation],
  ],
  { graph: "Photocurrent vs frequency", sketch: true },
);
relation(
  "stopping-and-intensity",
  "6.1 8.7",
  "Stopping potential and intensity",
  "Change the intensity: nothing happens. Change the frequency: the whole line moves.",
  [
    [
      ["V_0", "Stopping potential (V)", 1.175, undefined, "nonnegative"],
      tex`\frac{h\nu-\phi_0}{e}`,
      (v) => Math.max(0, HE * v[nu] - v[phi]),
    ],
    [intensity],
    [light],
    [work],
  ],
  { graph: "Stopping potential vs intensity", sketch: true },
);
relation(
  "energy-and-frequency",
  "8.8",
  "Kinetic energy and frequency",
  "Follow the line back to zero frequency. There it shows the work function with a minus sign. Only the part above the axis can be measured.",
  [
    [
      ["K_{max}", "Maximum kinetic energy (eV)", 1.175, undefined, "real"],
      tex`h\nu-\phi_0`,
      (v) => HE * v[nu] - v[phi],
    ],
    [
      [nu, "Frequency of the light (Hz)", 8e14, [0, 2e15, 1e13]],
      tex`\frac{K_{max}+\phi_0}{h}`,
      (v) => (v["K_{max}"] + v[phi]) / HE,
    ],
    [work, tex`h\nu-K_{max}`, (v) => HE * v[nu] - v["K_{max}"]],
  ],
);
relation(
  "energy-and-intensity",
  "8.9",
  "Kinetic energy and intensity",
  "Brighter light ejects more electrons, but not one of them is faster.",
  [
    [
      [
        "K_{max}",
        "Maximum kinetic energy (eV)",
        1.175,
        undefined,
        "nonnegative",
      ],
      tex`h\nu-\phi_0`,
      (v) => Math.max(0, HE * v[nu] - v[phi]),
    ],
    [intensity],
    [light],
    [work],
  ],
  { graph: "Kinetic energy vs intensity", sketch: true },
);
ratio(
  "photon-energy",
  "7.1 9.1 10.3",
  "Energy of a photon",
  "A photon of violet light carries almost twice the energy of a photon of red light.",
  ["E", "Energy of the photon (eV)", 2.49],
  [[nu, "Frequency of the light (Hz)", 6e14, [0, 2e15, 1e13]]],
  [],
  { scale: HE, constant: ["h\\,"], formula: tex`E=h\nu` },
);
ratio(
  "photon-energy-wavelength",
  "9.1",
  "Photon energy and wavelength",
  "A shorter wavelength means a more energetic photon. For λ in nanometres, hc is about 1243 eV nm.",
  ["E", "Energy of the photon (eV)", 2.49],
  [],
  [wave],
  {
    scale: ((H * C) / E) * 1e9,
    constant: ["hc"],
    formula: tex`E=h\nu=\frac{hc}{\lambda}`,
  },
);
ratio(
  "photons-per-second",
  "9.1",
  "Photons per second",
  "Even a weak laser sends out an enormous number of photons. So we never notice the single packets.",
  ["P", "Power of the source (W)", 2e-3],
  [
    ["N", "Photons per second", 5.03e15, [0, 2e16, 1e14], "nonnegative"],
    [nu, "Frequency of the light (Hz)", 6e14, [1e14, 2e15, 1e13]],
  ],
  [],
  { scale: H, constant: ["h\\,"], formula: tex`P=N\,h\nu` },
);
ratio(
  "photon-momentum",
  "9.2",
  "Momentum of a photon",
  "A photon has no rest mass, but it can still push. Light of a shorter wavelength pushes more with each photon.",
  ["p", "Momentum (kg m/s)", 1.326e-27],
  [],
  [wave],
  {
    scale: H * 1e9,
    constant: ["h"],
    formula: tex`p=\frac{h\nu}{c}=\frac{h}{\lambda}`,
  },
);
ratio(
  "photon-mass",
  "9.2",
  "Moving mass of a photon",
  "This is the mass that belongs to the energy of the photon. A photon at rest does not exist.",
  ["m", "Moving mass (kg)", 4.42e-36],
  [[nu, "Frequency of the light (Hz)", 6e14, [0, 2e15, 1e13]]],
  [],
  {
    scale: H / C ** 2,
    constant: ["h\\,", "c^{2}"],
    formula: tex`m=\frac{E}{c^2}=\frac{h\nu}{c^2}=\frac{h}{c\lambda}`,
  },
);
relation(
  "moving-mass",
  "9.2",
  "Mass of a fast particle",
  "Come close to the speed of light: the mass grows without limit. So only something without rest mass can move with v = c.",
  [
    [
      ["m", "Moving mass (kg)", 1.139e-30],
      tex`\frac{m_0}{\sqrt{1-(v/c)^2}}`,
      (v) => v.m_0 / Math.sqrt(1 - v["v/c"] ** 2),
    ],
    [
      ["v/c", "Speed as a part of c", 0.6, [0, 0.99, 0.01], "nonnegative"],
      tex`\sqrt{1-\left(\frac{m_0}{m}\right)^2}`,
      (v) => Math.sqrt(1 - (v.m_0 / v.m) ** 2),
    ],
    [
      [
        "m_0",
        "Rest mass (kg)",
        ELECTRON,
        [ELECTRON, 5 * ELECTRON, ELECTRON / 10],
      ],
      tex`m\sqrt{1-(v/c)^2}`,
      (v) => v.m * Math.sqrt(1 - v["v/c"] ** 2),
    ],
  ],
  { formula: tex`m=\frac{m_0}{\sqrt{1-\dfrac{v^2}{c^2}}}` },
);
ratio(
  "de-broglie-wavelength",
  "10.2",
  "De Broglie wavelength",
  "The starting values belong to a fast electron: 0.135 nm, similar to X-rays. For a ball of 0.15 kg at 30 m/s it is only 1.5 × 10⁻³⁴ m.",
  [lambda, "De Broglie wavelength (m)", 1.35e-10],
  [],
  [
    ["v", "Speed (m/s)", 5.4e6, [1e6, 2e7, 1e5]],
    ["m", "Mass (kg)", ELECTRON, [ELECTRON, 20 * ELECTRON, ELECTRON / 2]],
  ],
  {
    scale: H,
    constant: ["h"],
    formula: tex`\lambda=\frac{h}{mv}`,
    graph: "De Broglie wavelength vs speed",
  },
);
ratio(
  "wavelength-and-momentum",
  "10.2 10.3",
  "Wavelength and momentum",
  "One side is a wave quantity, the other side a particle quantity. Planck's constant connects them.",
  [lambda, "De Broglie wavelength (m)", 1.35e-10],
  [],
  [["p", "Momentum (kg m/s)", 4.92e-24, [1e-24, 2e-23, 1e-25]]],
  { scale: H, constant: ["h"], formula: tex`\lambda=\frac{h}{p}` },
);

export { experiments, modes };
export const dualNatureFormulas = widgets();
