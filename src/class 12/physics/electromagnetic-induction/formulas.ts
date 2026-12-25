import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const MU = 4e-7 * Math.PI;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const phi = tex`\phi`;
const emf = tex`\varepsilon`;
const theta = tex`\theta`;
const omega = tex`\omega`;
const peak = tex`\varepsilon_0`;
const change = tex`\Delta\phi`;
const wait = tex`\Delta t`;
const relative = tex`\mu_r`;

const B: Quantity = [
  "B",
  "Magnetic field (T)",
  0.5,
  [0, 2, 0.01],
  "nonnegative",
];
const N: Quantity = ["N", "Number of turns", 100, [1, 1000, 1]];
const A: Quantity = ["A", "Area (m²)", 0.02, [0.001, 0.1, 0.001]];
const t: Quantity = ["t", "Time (s)", 0.005, [0, 0.04, 0.0005], "nonnegative"];
const w: Quantity = [
  omega,
  "Angular velocity (rad/s)",
  314,
  [0, 628, 1],
  "nonnegative",
];

relation(
  "magnetic-flux",
  "1.1 4.1 4.2 4.4",
  "Magnetic flux",
  "Largest when the area vector is along B (0°), zero when the lines only slide along the surface (90°).",
  [
    [
      [phi, "Magnetic flux (Wb)", 0.005, undefined, "real"],
      tex`BA\cos\theta`,
      (v) => v.B * v.A * Math.cos(rad(v[theta])),
    ],
    [
      [theta, "Angle between area vector and B (°)", 60, [0, 180, 1], "real"],
      tex`\cos^{-1}\left(\frac{\phi}{BA}\right)`,
      (v) => (Math.acos(v[phi] / (v.B * v.A)) * 180) / Math.PI,
    ],
    [
      B,
      tex`\frac{\phi}{A\cos\theta}`,
      (v) => v[phi] / (v.A * Math.cos(rad(v[theta]))),
    ],
    [
      A,
      tex`\frac{\phi}{B\cos\theta}`,
      (v) => v[phi] / (v.B * Math.cos(rad(v[theta]))),
    ],
  ],
);
relation(
  "weber-and-maxwell",
  "1.1",
  "Weber and maxwell",
  "One weber is a hundred million maxwell.",
  [
    [
      [tex`\phi_{CGS}`, "Flux (maxwell)", 2e5, undefined, "nonnegative"],
      tex`10^{8}\,\phi_{SI}`,
      (v) => 1e8 * v[tex`\phi_{SI}`],
    ],
    [
      [tex`\phi_{SI}`, "Flux (Wb)", 0.002, [0, 0.01, 0.0001], "nonnegative"],
      tex`\frac{\phi_{CGS}}{10^{8}}`,
      (v) => v[tex`\phi_{CGS}`] / 1e8,
    ],
  ],
  { graph: "Maxwell vs weber" },
);
ratio(
  "induced-emf",
  "3.1 3.2 2.1",
  "Faraday's law: size of the emf",
  "The same change of flux in half the time gives twice the emf.",
  [emf, "Average induced emf (V)", 2, undefined, "nonnegative"],
  [
    [
      change,
      "Change of flux through one turn (Wb)",
      0.002,
      [0, 0.01, 0.0001],
      "nonnegative",
    ],
    N,
  ],
  [[wait, "Time taken (s)", 0.1, [0.01, 1, 0.01]]],
  { formula: tex`|\varepsilon|=N\,\frac{\Delta\phi}{\Delta t}` },
);
relation(
  "emf-from-two-fluxes",
  "3.2 5.1",
  "Faraday's law with its sign",
  "When the flux grows the emf is negative: it opposes the growth. When the flux falls the emf is positive.",
  [
    [
      [emf, "Average induced emf (V)", -2, undefined, "real"],
      tex`-N\,\frac{\phi_2-\phi_1}{\Delta t}`,
      (v) => (-v.N * (v[tex`\phi_2`] - v[tex`\phi_1`])) / v[wait],
    ],
    [
      [tex`\phi_2`, "Final flux (Wb)", 0.003, [-0.01, 0.01, 0.0001], "real"],
      tex`\phi_1-\frac{\varepsilon\,\Delta t}{N}`,
      (v) => v[tex`\phi_1`] - (v[emf] * v[wait]) / v.N,
    ],
    [
      [tex`\phi_1`, "Starting flux (Wb)", 0.001, [-0.01, 0.01, 0.0001], "real"],
      tex`\phi_2+\frac{\varepsilon\,\Delta t}{N}`,
      (v) => v[tex`\phi_2`] + (v[emf] * v[wait]) / v.N,
    ],
    [
      N,
      tex`-\frac{\varepsilon\,\Delta t}{\phi_2-\phi_1}`,
      (v) => (-v[emf] * v[wait]) / (v[tex`\phi_2`] - v[tex`\phi_1`]),
    ],
    [
      [wait, "Time taken (s)", 0.1, [0.01, 1, 0.01]],
      tex`-\frac{N(\phi_2-\phi_1)}{\varepsilon}`,
      (v) => (-v.N * (v[tex`\phi_2`] - v[tex`\phi_1`])) / v[emf],
    ],
  ],
);
ratio(
  "induced-current",
  "2.2 5.2",
  "Induced current",
  "The emf is there even in an open coil, but a current needs a closed circuit.",
  ["I", "Induced current (A)", 0.4, undefined, "nonnegative"],
  [[emf, "Induced emf (V)", 2, [0, 10, 0.1], "nonnegative"]],
  [["R", "Resistance of the circuit (Ω)", 5, [0.5, 50, 0.5]]],
);
ratio(
  "motional-emf",
  "4.2 4.3",
  "Motional emf",
  "The emf grows in direct proportion to the speed of the wire. B, l and v are at right angles to each other.",
  [emf, "Motional emf (V)", 0.5, undefined, "nonnegative"],
  [
    ["v", "Speed of the wire (m/s)", 2, [0, 10, 0.1], "nonnegative"],
    B,
    ["l", "Length of the wire (m)", 0.5, [0.05, 2, 0.05]],
  ],
  [],
  { formula: tex`|\varepsilon|=Blv` },
);
ratio(
  "self-flux",
  "6.3",
  "Flux and self inductance",
  "Double the current and the flux linked with the coil doubles.",
  [phi, "Total flux linked with the coil (Wb)", 0.4, undefined, "nonnegative"],
  [
    ["I", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
    ["L", "Self inductance (H)", 0.2, [0.01, 2, 0.01]],
  ],
);
const rate = tex`\frac{dI}{dt}`;
relation(
  "back-emf",
  "6.1 6.3 6.4",
  "Back emf of a coil",
  "A growing current gives a negative emf, a falling current gives a positive one. A steady current gives none.",
  [
    [
      [emf, "Back emf (V)", -2, undefined, "real"],
      tex`-L\,\frac{dI}{dt}`,
      (v) => -v.L * v[rate],
    ],
    [
      [rate, "Rate of change of current (A/s)", 10, [-50, 50, 1], "real"],
      tex`-\frac{\varepsilon}{L}`,
      (v) => -v[emf] / v.L,
    ],
    [
      ["L", "Self inductance (H)", 0.2, [0.01, 2, 0.01]],
      tex`\frac{-\varepsilon}{dI/dt}`,
      (v) => -v[emf] / v[rate],
    ],
  ],
);
relation(
  "solenoid-inductance",
  "7.1",
  "Self inductance of a solenoid",
  "Double the turns in the same length and L becomes four times as large.",
  [
    [
      ["L", "Self inductance (H)", 0.00251],
      tex`\frac{\mu_0\mu_rN^{2}A}{l}`,
      (v) => (MU * v[relative] * v.N ** 2 * v.A) / v.l,
    ],
    [
      ["N", "Number of turns", 500, [10, 2000, 10]],
      tex`\sqrt{\frac{Ll}{\mu_0\mu_rA}}`,
      (v) => Math.sqrt((v.L * v.l) / (MU * v[relative] * v.A)),
    ],
    [
      ["A", "Area of cross-section (m²)", 0.004, [0.0005, 0.02, 0.0005]],
      tex`\frac{Ll}{\mu_0\mu_rN^{2}}`,
      (v) => (v.L * v.l) / (MU * v[relative] * v.N ** 2),
    ],
    [
      ["l", "Length (m)", 0.5, [0.1, 2, 0.05]],
      tex`\frac{\mu_0\mu_rN^{2}A}{L}`,
      (v) => (MU * v[relative] * v.N ** 2 * v.A) / v.L,
    ],
    [
      [relative, "Relative permeability of the core (air: 1)", 1, [1, 1000, 1]],
      tex`\frac{Ll}{\mu_0N^{2}A}`,
      (v) => (v.L * v.l) / (MU * v.N ** 2 * v.A),
    ],
  ],
);
const primaryRate = tex`\frac{dI_1}{dt}`;
ratio(
  "mutual-flux",
  "8.3",
  "Flux and mutual inductance",
  "The flux in the secondary coil follows the current of the primary coil.",
  [
    tex`\phi_2`,
    "Total flux linked with the secondary coil (Wb)",
    0.1,
    undefined,
    "nonnegative",
  ],
  [
    ["I_1", "Current in the primary coil (A)", 2, [0, 10, 0.1], "nonnegative"],
    ["M", "Mutual inductance (H)", 0.05, [0.001, 1, 0.001]],
  ],
);
relation(
  "mutual-emf",
  "8.2 8.3 8.4",
  "Emf in the secondary coil",
  "Only a changing current in the primary coil gives an emf in the secondary coil.",
  [
    [
      [
        tex`\varepsilon_2`,
        "Emf in the secondary coil (V)",
        -1,
        undefined,
        "real",
      ],
      tex`-M\,\frac{dI_1}{dt}`,
      (v) => -v.M * v[primaryRate],
    ],
    [
      [
        primaryRate,
        "Rate of change of primary current (A/s)",
        20,
        [-100, 100, 1],
        "real",
      ],
      tex`-\frac{\varepsilon_2}{M}`,
      (v) => -v[tex`\varepsilon_2`] / v.M,
    ],
    [
      ["M", "Mutual inductance (H)", 0.05, [0.001, 1, 0.001]],
      tex`\frac{-\varepsilon_2}{dI_1/dt}`,
      (v) => -v[tex`\varepsilon_2`] / v[primaryRate],
    ],
  ],
);
relation(
  "coaxial-inductance",
  "9.1",
  "Mutual inductance of two solenoids",
  "Only the product of the two numbers of turns matters. A is the area of the inner coil.",
  [
    [
      ["M", "Mutual inductance (H)", 0.00201],
      tex`\frac{\mu_0N_1N_2A}{l}`,
      (v) => (MU * v.N_1 * v.N_2 * v.A) / v.l,
    ],
    [
      ["N_1", "Turns of the primary coil", 400, [10, 2000, 10]],
      tex`\frac{Ml}{\mu_0N_2A}`,
      (v) => (v.M * v.l) / (MU * v.N_2 * v.A),
    ],
    [
      ["N_2", "Turns of the secondary coil", 500, [10, 2000, 10]],
      tex`\frac{Ml}{\mu_0N_1A}`,
      (v) => (v.M * v.l) / (MU * v.N_1 * v.A),
    ],
    [
      ["A", "Area of the primary coil (m²)", 0.004, [0.0005, 0.02, 0.0005]],
      tex`\frac{Ml}{\mu_0N_1N_2}`,
      (v) => (v.M * v.l) / (MU * v.N_1 * v.N_2),
    ],
    [
      ["l", "Length (m)", 0.5, [0.1, 2, 0.05]],
      tex`\frac{\mu_0N_1N_2A}{M}`,
      (v) => (MU * v.N_1 * v.N_2 * v.A) / v.M,
    ],
  ],
);
relation(
  "rotating-rod",
  "10.1",
  "Emf of a rotating rod",
  "A rod twice as long gives four times the emf, because its end also moves twice as fast.",
  [
    [
      [emf, "Emf across the rod (V)", 0.785, undefined, "nonnegative"],
      tex`\frac{Bl^{2}\omega}{2}`,
      (v) => (v.B * v.l ** 2 * v[omega]) / 2,
    ],
    [
      ["l", "Length of the rod (m)", 0.5, [0.05, 2, 0.05]],
      tex`\sqrt{\frac{2\varepsilon}{B\omega}}`,
      (v) => Math.sqrt((2 * v[emf]) / (v.B * v[omega])),
    ],
    [
      B,
      tex`\frac{2\varepsilon}{l^{2}\omega}`,
      (v) => (2 * v[emf]) / (v.l ** 2 * v[omega]),
    ],
    [
      [omega, "Angular velocity (rad/s)", 12.56, [0, 400, 1], "nonnegative"],
      tex`\frac{2\varepsilon}{Bl^{2}}`,
      (v) => (2 * v[emf]) / (v.B * v.l ** 2),
    ],
  ],
);
relation(
  "angular-velocity",
  "10.1 10.2",
  "Angular velocity",
  "One full turn is 2π radians. ν is the number of turns in one second.",
  [
    [
      [omega, "Angular velocity (rad/s)", 314.16, undefined, "nonnegative"],
      tex`2\pi\nu`,
      (v) => 2 * Math.PI * v[tex`\nu`],
    ],
    [
      [tex`\nu`, "Frequency (Hz)", 50, [0, 100, 1], "nonnegative"],
      tex`\frac{\omega}{2\pi}`,
      (v) => v[omega] / (2 * Math.PI),
    ],
  ],
  { formula: tex`\omega=2\pi\nu=\frac{2\pi}{T}` },
);
ratio(
  "peak-emf",
  "10.2",
  "Maximum emf of a rotating coil",
  "Turn the coil faster and the peak of the emf grows in proportion.",
  [peak, "Maximum emf (V)", 314, undefined, "nonnegative"],
  [w, N, B, A],
  [],
  { formula: tex`\varepsilon_0=NBA\omega` },
);
relation(
  "alternating-emf",
  "10.2",
  "Alternating emf",
  "The emf is largest when the flux is zero, and zero when the flux is largest.",
  [
    [
      [emf, "Emf at the time t (V)", 314, undefined, "real"],
      tex`\varepsilon_0\sin(\omega t)`,
      (v) => v[peak] * Math.sin(v[omega] * v.t),
    ],
    [t],
    [
      [peak, "Maximum emf (V)", 314, [0, 500, 1], "nonnegative"],
      tex`\frac{\varepsilon}{\sin(\omega t)}`,
      (v) => v[emf] / Math.sin(v[omega] * v.t),
    ],
    [w],
  ],
  {
    other: (time, top, speed) => top * Math.cos(speed * time),
    legend: "shape of the flux, ∝ cos ωt",
    graph: "Emf vs time",
    formula: tex`\varepsilon=\varepsilon_0\sin\omega t`,
  },
);
relation(
  "rotating-flux",
  "10.2 4.4",
  "Flux through a rotating coil",
  "The flux changes from full to zero to reversed in half a turn.",
  [
    [
      [phi, "Total flux through the coil (Wb)", 0.707, undefined, "real"],
      tex`NBA\cos(\omega t)`,
      (v) => v.N * v.B * v.A * Math.cos(v[omega] * v.t),
    ],
    [["t", "Time (s)", 0.0025, [0, 0.04, 0.0005], "nonnegative"]],
    [
      N,
      tex`\frac{\phi}{BA\cos(\omega t)}`,
      (v) => v[phi] / (v.B * v.A * Math.cos(v[omega] * v.t)),
    ],
    [
      B,
      tex`\frac{\phi}{NA\cos(\omega t)}`,
      (v) => v[phi] / (v.N * v.A * Math.cos(v[omega] * v.t)),
    ],
    [
      A,
      tex`\frac{\phi}{NB\cos(\omega t)}`,
      (v) => v[phi] / (v.N * v.B * Math.cos(v[omega] * v.t)),
    ],
    [w],
  ],
  { formula: tex`\phi=NBA\cos\omega t`, graph: "Flux vs time" },
);

export { experiments, modes };
export const inductionFormulas = widgets();
