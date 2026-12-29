import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const MU = 4e-7 * Math.PI;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const theta = tex`\theta`;
const chi = tex`\chi_m`;
const relative = tex`\mu_r`;

const m: Quantity = [
  "m",
  "Pole strength (A m)",
  10,
  [0, 50, 0.5],
  "nonnegative",
];
const M: Quantity = [
  "M",
  "Magnetic moment (A m²)",
  1,
  [0, 5, 0.05],
  "nonnegative",
];
const B: Quantity = [
  "B",
  "Magnetic field (T)",
  0.2,
  [0, 2, 0.01],
  "nonnegative",
];
const r: Quantity = ["r", "Distance (m)", 0.2, [0.1, 1, 0.01]];
const angle: Quantity = [
  theta,
  "Angle between M and B (°)",
  30,
  [0, 180, 1],
  "real",
];
const H: Quantity = [
  "H",
  "Magnetising intensity H (A/m)",
  2000,
  [0, 10000, 100],
  "nonnegative",
];

relation(
  "dipole-moment",
  "1.3 2.2 2.4",
  "Dipole moment of a magnet",
  "Cut the magnet across its length and 2l becomes half, so M becomes half.",
  [
    [
      ["M", "Dipole moment (A m²)", 1, undefined, "nonnegative"],
      tex`m\times2l`,
      (v) => v.m * v[tex`2l`],
    ],
    [
      [tex`2l`, "Magnetic length 2l (m)", 0.1, [0.01, 0.5, 0.01]],
      tex`\frac{M}{m}`,
      (v) => v.M / v.m,
    ],
    [m, tex`\frac{M}{2l}`, (v) => v.M / v[tex`2l`]],
  ],
);
relation(
  "pole-force",
  "2.3",
  "Coulomb's law for poles",
  "Twice as far apart, one fourth of the force. Like poles repel and unlike poles attract.",
  [
    [
      ["F", "Force (N)", 1e-3, undefined, "nonnegative"],
      tex`\frac{\mu_0}{4\pi}\,\frac{m\,m_0}{r^{2}}`,
      (v) => (1e-7 * v.m * v.m_0) / v.r ** 2,
    ],
    [
      ["r", "Distance (m)", 0.1, [0.02, 0.5, 0.01]],
      tex`\sqrt{\frac{\mu_0}{4\pi}\,\frac{m\,m_0}{F}}`,
      (v) => Math.sqrt((1e-7 * v.m * v.m_0) / v.F),
    ],
    [
      m,
      tex`\frac{4\pi}{\mu_0}\,\frac{Fr^{2}}{m_0}`,
      (v) => (v.F * v.r ** 2) / (1e-7 * v.m_0),
    ],
    [
      ["m_0", "Second pole strength (A m)", 10, [0, 50, 0.5], "nonnegative"],
      tex`\frac{4\pi}{\mu_0}\,\frac{Fr^{2}}{m}`,
      (v) => (v.F * v.r ** 2) / (1e-7 * v.m),
    ],
  ],
);
relation(
  "magnetic-length",
  "2.4",
  "Magnetic length",
  "The poles lie a little inside the ends of the bar.",
  [
    [
      [tex`2l`, "Magnetic length (cm)", 10],
      tex`\frac{5}{6}\,L`,
      (v) => (5 * v.L) / 6,
    ],
    [
      ["L", "Length of the bar (cm)", 12, [1, 50, 1]],
      tex`\frac{6}{5}\times2l`,
      (v) => (6 * v[tex`2l`]) / 5,
    ],
  ],
);
ratio(
  "loop-moment",
  "2.4",
  "Dipole moment of a loop",
  "A current loop is a magnet too. Its moment is current times area.",
  ["M", "Dipole moment (A m²)", 0.02, undefined, "nonnegative"],
  [
    ["I", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
    ["A", "Area (m²)", 0.01, [0.001, 0.1, 0.001]],
  ],
);
relation(
  "pole-field",
  "3.4",
  "Field of one pole",
  "The field of a pole falls as 1/r².",
  [
    [
      ["B", "Magnetic field (T)", 1e-4, undefined, "nonnegative"],
      tex`\frac{\mu_0m}{4\pi r^{2}}`,
      (v) => (1e-7 * v.m) / v.r ** 2,
    ],
    [
      ["r", "Distance (m)", 0.1, [0.02, 0.5, 0.01]],
      tex`\sqrt{\frac{\mu_0m}{4\pi B}}`,
      (v) => Math.sqrt((1e-7 * v.m) / v.B),
    ],
    [m, tex`\frac{4\pi r^{2}B}{\mu_0}`, (v) => (v.B * v.r ** 2) / 1e-7],
  ],
  { formula: tex`B=\frac{\mu_0\,m}{4\pi\,r^{2}}` },
);
relation(
  "axial-field",
  "4.1",
  "Field on the axis of a magnet",
  "On the axis the field of a short magnet is twice as large as on the equator (dashed line).",
  [
    [
      ["B", "Axial field (T)", 2.5e-5, undefined, "nonnegative"],
      tex`\frac{\mu_0}{4\pi}\,\frac{2M}{r^{3}}`,
      (v) => (2e-7 * v.M) / v.r ** 3,
    ],
    [
      r,
      tex`\left(\frac{\mu_0}{4\pi}\,\frac{2M}{B}\right)^{1/3}`,
      (v) => Math.cbrt((2e-7 * v.M) / v.B),
    ],
    [
      M,
      tex`\frac{4\pi}{\mu_0}\,\frac{Br^{3}}{2}`,
      (v) => (v.B * v.r ** 3) / 2e-7,
    ],
  ],
  {
    other: (distance, moment) => (1e-7 * moment) / distance ** 3,
    legend: "equatorial field, half as large",
  },
);
relation(
  "axial-exact",
  "4.1",
  "Axial field of a long magnet",
  "Close to a long magnet the short formula is not good enough. Here l is half of the magnetic length.",
  [
    [
      ["B", "Axial field (T)", 2.8e-5, undefined, "nonnegative"],
      tex`\frac{\mu_0}{4\pi}\,\frac{2Mr}{(r^{2}-l^{2})^{2}}`,
      (v) => (2e-7 * v.M * v.r) / (v.r ** 2 - v.l ** 2) ** 2,
    ],
    [r],
    [
      M,
      tex`\frac{4\pi}{\mu_0}\,\frac{B(r^{2}-l^{2})^{2}}{2r}`,
      (v) => (v.B * (v.r ** 2 - v.l ** 2) ** 2) / (2e-7 * v.r),
    ],
    [["l", "Half length l (m)", 0.05, [0.01, 0.09, 0.005]]],
  ],
  {
    other: (distance, moment) => (2e-7 * moment) / distance ** 3,
    legend: "short magnet formula",
  },
);
relation(
  "equatorial-field",
  "4.2",
  "Field on the equator of a magnet",
  "The field points opposite to M. For r much larger than l it becomes μ₀M/4πr³.",
  [
    [
      ["B", "Equatorial field (T)", 1.1e-5, undefined, "nonnegative"],
      tex`\frac{\mu_0}{4\pi}\,\frac{M}{(r^{2}+l^{2})^{3/2}}`,
      (v) => (1e-7 * v.M) / (v.r ** 2 + v.l ** 2) ** 1.5,
    ],
    [r],
    [
      M,
      tex`\frac{4\pi}{\mu_0}\,B(r^{2}+l^{2})^{3/2}`,
      (v) => (v.B * (v.r ** 2 + v.l ** 2) ** 1.5) / 1e-7,
    ],
    [["l", "Half length l (m)", 0.05, [0.01, 0.09, 0.005]]],
  ],
);
relation(
  "magnet-torque",
  "5.1",
  "Torque on a magnet",
  "Largest at 90°, zero at 0° and at 180°.",
  [
    [
      [tex`\tau`, "Torque (N m)", 0.1, undefined, "nonnegative"],
      tex`MB\sin\theta`,
      (v) => v.M * v.B * Math.sin(rad(v[theta])),
    ],
    [angle],
    [
      M,
      tex`\frac{\tau}{B\sin\theta}`,
      (v) => v[tex`\tau`] / (v.B * Math.sin(rad(v[theta]))),
    ],
    [
      B,
      tex`\frac{\tau}{M\sin\theta}`,
      (v) => v[tex`\tau`] / (v.M * Math.sin(rad(v[theta]))),
    ],
  ],
);
relation(
  "magnet-energy",
  "5.2",
  "Energy of a magnet in a field",
  "The lowest point at 0° is the stable position. The highest point at 180° is unstable.",
  [
    [
      ["U", "Potential energy (J)", -0.17, undefined, "real"],
      tex`-MB\cos\theta`,
      (v) => -v.M * v.B * Math.cos(rad(v[theta])),
    ],
    [
      angle,
      tex`\cos^{-1}\left(-\frac{U}{MB}\right)`,
      (v) => (Math.acos(-v.U / (v.M * v.B)) * 180) / Math.PI,
    ],
    [
      M,
      tex`-\frac{U}{B\cos\theta}`,
      (v) => -v.U / (v.B * Math.cos(rad(v[theta]))),
    ],
    [
      B,
      tex`-\frac{U}{M\cos\theta}`,
      (v) => -v.U / (v.M * Math.cos(rad(v[theta]))),
    ],
  ],
  {
    other: (a, moment, field) => moment * field * Math.sin(rad(a)),
    legend: "torque MB sin θ in N m",
    graph: "Energy vs angle",
  },
);
relation(
  "magnet-work",
  "5.2",
  "Work to turn a magnet",
  "Turning a magnet out of the field direction needs work. It is stored as potential energy.",
  [
    [
      ["W", "Work (J)", 0.2, undefined, "real"],
      tex`MB(\cos\theta_1-\cos\theta_2)`,
      (v) =>
        v.M *
        v.B *
        (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`]))),
    ],
    [[tex`\theta_2`, "Final angle (°)", 90, [0, 180, 1], "real"]],
    [[tex`\theta_1`, "Starting angle (°)", 0, [0, 180, 1], "real"]],
    [
      M,
      tex`\frac{W}{B(\cos\theta_1-\cos\theta_2)}`,
      (v) =>
        v.W /
        (v.B *
          (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`])))),
    ],
    [
      B,
      tex`\frac{W}{M(\cos\theta_1-\cos\theta_2)}`,
      (v) =>
        v.W /
        (v.M *
          (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`])))),
    ],
  ],
);
const delta = tex`\delta`;
const dip: Quantity = [delta, "Angle of dip (°)", 60, [0, 90, 1], "real"];
relation(
  "horizontal-part",
  "7.4 7.5",
  "Horizontal and vertical part",
  "At the magnetic equator the dip is 0° and all of the field is horizontal. The dashed line is the vertical part.",
  [
    [
      ["H", "Horizontal part (µT)", 20, undefined, "nonnegative"],
      tex`R\cos\delta`,
      (v) => v.R * Math.cos(rad(v[delta])),
    ],
    [
      dip,
      tex`\cos^{-1}\left(\frac{H}{R}\right)`,
      (v) => (Math.acos(v.H / v.R) * 180) / Math.PI,
    ],
    [
      ["R", "Total field of the earth (µT)", 40, [20, 70, 1], "nonnegative"],
      tex`\frac{H}{\cos\delta}`,
      (v) => v.H / Math.cos(rad(v[delta])),
    ],
  ],
  {
    other: (a, total) => total * Math.sin(rad(a)),
    legend: "vertical part, V = R sin δ",
    graph: "Parts of the field vs dip",
  },
);
relation(
  "dip-angle",
  "7.5",
  "Dip from the two parts",
  "When V equals H, the dip is 45°.",
  [
    [
      [delta, "Angle of dip (°)", 60, undefined, "real"],
      tex`\tan^{-1}\left(\frac{V}{H}\right)`,
      (v) => (Math.atan(v.V / v.H) * 180) / Math.PI,
    ],
    [
      ["V", "Vertical part (µT)", 34.6, [0, 70, 1], "nonnegative"],
      tex`H\tan\delta`,
      (v) => v.H * Math.tan(rad(v[delta])),
    ],
    [
      ["H", "Horizontal part (µT)", 20, [1, 70, 1]],
      tex`\frac{V}{\tan\delta}`,
      (v) => v.V / Math.tan(rad(v[delta])),
    ],
  ],
  { formula: tex`\frac{V}{H}=\tan\delta` },
);
relation(
  "earth-total",
  "7.5",
  "Total field of the earth",
  "The two parts are the sides of a right triangle. The total field is its long side.",
  [
    [
      ["R", "Total field (µT)", 40, undefined, "nonnegative"],
      tex`\sqrt{H^{2}+V^{2}}`,
      (v) => Math.hypot(v.H, v.V),
    ],
    [
      ["H", "Horizontal part (µT)", 24, [0, 70, 1], "nonnegative"],
      tex`\sqrt{R^{2}-V^{2}}`,
      (v) => Math.sqrt(v.R ** 2 - v.V ** 2),
    ],
    [
      ["V", "Vertical part (µT)", 32, [0, 70, 1], "nonnegative"],
      tex`\sqrt{R^{2}-H^{2}}`,
      (v) => Math.sqrt(v.R ** 2 - v.H ** 2),
    ],
  ],
);
ratio(
  "permeability",
  "8.1",
  "Magnetic permeability",
  "A larger permeability gives a larger field for the same H.",
  [tex`\mu`, "Permeability (T m/A)", 5e-4],
  [["B", "Field in the material (T)", 1, [0, 2, 0.01], "nonnegative"]],
  [["H", "Magnetising intensity H (A/m)", 2000, [100, 10000, 100]]],
);
relation(
  "relative-permeability",
  "8.1",
  "Relative permeability",
  "It tells how many times larger the field is than in vacuum. Iron can reach more than 1000.",
  [
    [
      [relative, "Relative permeability", 400],
      tex`\frac{B}{B_0}`,
      (v) => v.B / v.B_0,
    ],
    [
      ["B", "Field in the material (T)", 1, [0, 2, 0.01], "nonnegative"],
      tex`\mu_rB_0`,
      (v) => v[relative] * v.B_0,
    ],
    [
      ["B_0", "Field in vacuum (T)", 0.0025, [0.0005, 0.02, 0.0005]],
      tex`\frac{B}{\mu_r}`,
      (v) => v.B / v[relative],
    ],
  ],
);
ratio(
  "field-strength",
  "8.2",
  "Field from the force on a charge",
  "One coulomb at 1 m/s across a field of 1 T feels 1 N.",
  ["B", "Magnetic field (T)", 0.5, undefined, "nonnegative"],
  [["F", "Force (N)", 1.6e-13, [0, 1e-12, 1e-14], "nonnegative"]],
  [
    ["q", "Charge (C)", 1.6e-19, [1.6e-19, 9.6e-19, 1.6e-19]],
    ["v", "Speed (m/s)", 2e6, [1e5, 1e7, 1e5]],
  ],
);
ratio(
  "magnetising-intensity",
  "8.3",
  "Magnetising intensity",
  "H depends only on the turns per metre and on the current, not on the core.",
  ["H", "Magnetising intensity H (A/m)", 2000, undefined, "nonnegative"],
  [
    ["n", "Turns per metre", 1000, [100, 5000, 50]],
    ["I", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
  ],
);
relation(
  "core-field",
  "8.3",
  "Field with a core",
  "Put a core with a relative permeability of 400 into the coil and the field becomes 400 times larger.",
  [
    [
      ["B", "Field in the core (T)", 1, undefined, "nonnegative"],
      tex`\mu_0\mu_rH`,
      (v) => MU * v[relative] * v.H,
    ],
    [H, tex`\frac{B}{\mu_0\mu_r}`, (v) => v.B / (MU * v[relative])],
    [
      [relative, "Relative permeability", 400, [1, 2000, 1]],
      tex`\frac{B}{\mu_0H}`,
      (v) => v.B / (MU * v.H),
    ],
  ],
  { formula: tex`B=\mu H=\mu_0\mu_rH` },
);
ratio(
  "magnetisation",
  "8.4",
  "Intensity of magnetisation",
  "More magnetic moment in the same volume means stronger magnetisation.",
  ["I", "Magnetisation I (A/m)", 8e5, undefined, "nonnegative"],
  [["M", "Magnetic moment (A m²)", 8, [0, 50, 0.5], "nonnegative"]],
  [["V", "Volume (m³)", 1e-5, [1e-6, 1e-4, 1e-6]]],
);
relation(
  "total-field",
  "8.4",
  "Field of coil and material together",
  "The material adds its own magnetisation to the magnetising intensity.",
  [
    [
      ["B", "Total field (T)", 1, undefined, "real"],
      tex`\mu_0(H+I)`,
      (v) => MU * (v.H + v.I),
    ],
    [
      ["I", "Magnetisation I (A/m)", 7.94e5, [0, 2e6, 1e4], "real"],
      tex`\frac{B}{\mu_0}-H`,
      (v) => v.B / MU - v.H,
    ],
    [H, tex`\frac{B}{\mu_0}-I`, (v) => v.B / MU - v.I],
  ],
);
relation(
  "susceptibility",
  "8.5",
  "Magnetic susceptibility",
  "Diamagnetic: small and negative. Paramagnetic: small and positive. Ferromagnetic: very large.",
  [
    [
      [chi, "Susceptibility", 399, undefined, "real"],
      tex`\frac{I}{H}`,
      (v) => v.I / v.H,
    ],
    [
      ["I", "Magnetisation I (A/m)", 7.98e5, [0, 2e6, 1e4], "real"],
      tex`\chi_mH`,
      (v) => v[chi] * v.H,
    ],
    [
      ["H", "Magnetising intensity H (A/m)", 2000, [100, 10000, 100]],
      tex`\frac{I}{\chi_m}`,
      (v) => v.I / v[chi],
    ],
  ],
);
relation(
  "mu-and-chi",
  "8.5 9.1 9.2 9.3",
  "Permeability and susceptibility",
  "For a superconductor the susceptibility is −1, so the relative permeability is zero.",
  [
    [
      [relative, "Relative permeability", 1.0035, undefined, "nonnegative"],
      tex`1+\chi_m`,
      (v) => 1 + v[chi],
    ],
    [
      [chi, "Susceptibility", 0.0035, [-1, 5, 0.01], "real"],
      tex`\mu_r-1`,
      (v) => v[relative] - 1,
    ],
  ],
);
relation(
  "curie-law",
  "9.1",
  "Curie's law for paramagnets",
  "Heat shakes the atomic magnets out of line, so the susceptibility falls as 1/T.",
  [
    [[chi, "Susceptibility", 2e-5], tex`\frac{C}{T}`, (v) => v.C / v.T],
    [
      ["T", "Temperature (K)", 300, [50, 1000, 10]],
      tex`\frac{C}{\chi_m}`,
      (v) => v.C / v[chi],
    ],
    [
      ["C", "Curie constant (K)", 6e-3, [1e-3, 2e-2, 1e-3]],
      tex`\chi_mT`,
      (v) => v[chi] * v.T,
    ],
  ],
);
const atanh = (x: number) => 0.5 * Math.log((1 + x) / (1 - x));
relation(
  "hysteresis-loop",
  "10.1",
  "Hysteresis loop",
  "Solid line: H is falling. It cuts the B-axis at the retentivity and the H-axis at the coercivity. Dashed line: H is rising again.",
  [
    [
      ["B", "Field B (T)", 0.8, undefined, "real"],
      tex`B_s\tanh\left(\frac{H+H_c}{w}\right)`,
      (v) => v.B_s * Math.tanh(((v.H + v.H_c) * atanh(v.B_r / v.B_s)) / v.H_c),
    ],
    [["H", "Magnetising intensity H (A/m)", 0, [-1000, 1000, 10], "real"]],
    [["B_r", "Retentivity (T)", 0.8, [0.1, 1.1, 0.05]]],
    [["H_c", "Coercivity (A/m)", 250, [20, 600, 10]]],
    [["B_s", "Saturation field (T)", 1.2, [1.15, 2, 0.05]]],
  ],
  {
    sketch: true,
    graph: "B–H loop",
    other: (h, rest, force, top) =>
      top * Math.tanh(((h - force) * atanh(rest / top)) / force),
    legend: "way back, H rising",
  },
);
relation(
  "soft-iron-and-steel",
  "10.2",
  "Soft iron and steel",
  "Solid line: soft iron, tall and narrow. Dashed line: steel, short and wide. Both are drawn for falling H.",
  [
    [
      ["B", "Field in soft iron (T)", 1, undefined, "real"],
      tex`B_s\tanh\left(\frac{H+H_c}{w}\right)`,
      (v) => 1.5 * Math.tanh(((v.H + v.H_c) * atanh(0.68)) / v.H_c),
    ],
    [["H", "Magnetising intensity H (A/m)", 0, [-1000, 1000, 10], "real"]],
    [["H_c", "Coercivity of soft iron (A/m)", 60, [20, 200, 10]]],
  ],
  {
    sketch: true,
    graph: "B–H curves of soft iron and steel",
    other: (h) => 1.1 * Math.tanh(((h + 450) * atanh(0.8)) / 450),
    legend: "steel, coercivity 450 A/m",
  },
);

export { experiments, modes };
export const magnetismFormulas = widgets();
