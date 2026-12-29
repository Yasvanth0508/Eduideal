import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const EPS = 8.854e-12;
const MU = 4e-7 * Math.PI;
const LIGHT = 3e8;
const eps0 = tex`\varepsilon_0`;
const mu0 = tex`\mu_0`;
const lambda = tex`\lambda`;
const nu = tex`\nu`;
const omega = tex`\omega`;
const flux = tex`\frac{d\phi}{dt}`;

const E0: Quantity = [
  "E_0",
  "Peak electric field (V/m)",
  60,
  [0, 200, 1],
  "nonnegative",
];
const B0: Quantity = [
  "B_0",
  "Peak magnetic field (T)",
  2e-7,
  [0, 1e-6, 1e-9],
  "nonnegative",
];

ratio(
  "displacement-current",
  "1.1 1.3",
  "Displacement current",
  "The faster the electric flux changes, the larger the displacement current. A steady flux gives none.",
  ["I_D", "Displacement current (A)", 0.15, undefined, "nonnegative"],
  [
    [
      flux,
      "Change of electric flux per second (V m/s)",
      1.694e10,
      [0, 5e10, 1e8],
      "nonnegative",
    ],
  ],
  [],
  {
    scale: EPS,
    constant: [eps0],
    formula: tex`I_D=\varepsilon_0\,\frac{d\phi}{dt}`,
  },
);
relation(
  "ampere-maxwell",
  "1.2 1.4 2.4",
  "Ampere-Maxwell law",
  "Conduction current and displacement current make a magnetic field in the same way. Their sum counts.",
  [
    [
      [
        tex`\oint B\,dl`,
        "Sum of B along the loop (T m)",
        1.88e-7,
        undefined,
        "nonnegative",
      ],
      tex`\mu_0(I+I_D)`,
      (v) => MU * (v.I + v.I_D),
    ],
    [
      ["I_D", "Displacement current (A)", 0.1, [0, 1, 0.01], "nonnegative"],
      tex`\frac{1}{\mu_0}\oint B\,dl-I`,
      (v) => v[tex`\oint B\,dl`] / MU - v.I,
    ],
    [
      ["I", "Conduction current (A)", 0.05, [0, 1, 0.01], "nonnegative"],
      tex`\frac{1}{\mu_0}\oint B\,dl-I_D`,
      (v) => v[tex`\oint B\,dl`] / MU - v.I_D,
    ],
  ],
);
ratio(
  "electric-flux",
  "1.3 2.1",
  "Gauss's law for electricity",
  "Double the charge and twice as many field lines leave the surface.",
  [tex`\phi_E`, "Electric flux (V m)", 1130, undefined, "nonnegative"],
  [["q", "Charge (C)", 1e-8, [0, 1e-7, 1e-9], "nonnegative"]],
  [],
  {
    scale: 1 / EPS,
    constant: ["", eps0],
    formula: tex`\phi_E=\oint\vec{E}\cdot\vec{dS}=\frac{q}{\varepsilon_0}`,
  },
);
relation(
  "faraday-emf",
  "2.3",
  "Faraday's law",
  "A falling magnetic flux gives a positive emf, a growing flux a negative one.",
  [
    [
      [tex`\oint E\,dl`, "Emf round the loop (V)", -0.2, undefined, "real"],
      tex`-\frac{\Delta\phi_B}{\Delta t}`,
      (v) => -v[tex`\Delta\phi_B`] / v[tex`\Delta t`],
    ],
    [
      [
        tex`\Delta\phi_B`,
        "Change of magnetic flux (Wb)",
        0.02,
        [-0.1, 0.1, 0.001],
        "real",
      ],
      tex`-\Delta t\oint E\,dl`,
      (v) => -v[tex`\Delta t`] * v[tex`\oint E\,dl`],
    ],
    [
      [tex`\Delta t`, "Time taken (s)", 0.1, [0.01, 1, 0.01]],
      tex`-\frac{\Delta\phi_B}{\oint E\,dl}`,
      (v) => -v[tex`\Delta\phi_B`] / v[tex`\oint E\,dl`],
    ],
  ],
);

const place: Quantity = [
  "z",
  "Place along the wave (m)",
  0.25,
  [0, 3, 0.01],
  "nonnegative",
];
const wave: Quantity = [lambda, "Wavelength (m)", 1, [0.2, 3, 0.05]];
const instant: Quantity = ["t", "Time (ns)", 0, [0, 10, 0.1], "nonnegative"];
const swing = (z: number, length: number, ns: number) =>
  Math.sin((2 * Math.PI * (z - LIGHT * ns * 1e-9)) / length);
relation(
  "electric-wave",
  "3.2 3.3",
  "Electric field of the wave",
  "Move the time slider and the whole wave travels to the right. The dashed line is the magnetic field, drawn 3 × 10⁸ times larger.",
  [
    [
      ["E", "Electric field (V/m)", 60, undefined, "real"],
      tex`E_0\sin(kz-\omega t)`,
      (v) => v.E_0 * swing(v.z, v[lambda], v.t),
    ],
    [place],
    [
      E0,
      tex`\frac{E}{\sin(kz-\omega t)}`,
      (v) => v.E / swing(v.z, v[lambda], v.t),
    ],
    [wave],
    [instant],
  ],
  {
    graph: "E and B along the wave",
    other: (z, top, length, ns) => 0.75 * top * swing(z, length, ns),
    legend: "shape of the magnetic field, in the same phase",
  },
);
relation(
  "magnetic-wave",
  "3.3",
  "Magnetic field of the wave",
  "The magnetic field swings in step with the electric field, but at right angles to it.",
  [
    [
      ["B", "Magnetic field (T)", 2e-7, undefined, "real"],
      tex`B_0\sin(kz-\omega t)`,
      (v) => v.B_0 * swing(v.z, v[lambda], v.t),
    ],
    [place],
    [
      B0,
      tex`\frac{B}{\sin(kz-\omega t)}`,
      (v) => v.B / swing(v.z, v[lambda], v.t),
    ],
    [wave],
    [instant],
  ],
  { graph: "Magnetic field along the wave" },
);
relation(
  "wave-number",
  "3.3",
  "Wave number",
  "Short waves have a large wave number.",
  [
    [
      ["k", "Wave number (rad/m)", 6.28],
      tex`\frac{2\pi}{\lambda}`,
      (v) => (2 * Math.PI) / v[lambda],
    ],
    [
      [lambda, "Wavelength (m)", 1, [0.1, 5, 0.05]],
      tex`\frac{2\pi}{k}`,
      (v) => (2 * Math.PI) / v.k,
    ],
  ],
);
relation(
  "wave-angular-frequency",
  "3.3",
  "Angular frequency",
  "One vibration is 2π radians.",
  [
    [
      [omega, "Angular frequency (rad/s)", 6.28e8, undefined, "nonnegative"],
      tex`2\pi\nu`,
      (v) => 2 * Math.PI * v[nu],
    ],
    [
      [nu, "Frequency (Hz)", 1e8, [0, 1e9, 1e6], "nonnegative"],
      tex`\frac{\omega}{2\pi}`,
      (v) => v[omega] / (2 * Math.PI),
    ],
  ],
);
relation(
  "wavelength-frequency",
  "3.3 8.1 8.3 9.1 10.2",
  "Frequency and wavelength",
  "All waves of the spectrum have the same speed in vacuum. So a short wave has a high frequency.",
  [
    [
      [nu, "Frequency (Hz)", 1e8],
      tex`\frac{c}{\lambda}`,
      (v) => LIGHT / v[lambda],
    ],
    [
      [lambda, "Wavelength (m)", 3, [0.1, 10, 0.05]],
      tex`\frac{c}{\nu}`,
      (v) => LIGHT / v[nu],
    ],
  ],
  { formula: tex`\nu=\frac{c}{\lambda}` },
);
relation(
  "speed-of-light",
  "4.1 4.3",
  "Speed of light from two constants",
  "Two constants measured with magnets and charges give the speed of light: 3 × 10⁸ m/s.",
  [
    [
      ["c", "Speed in free space (m/s)", 2.998e8],
      tex`\frac{1}{\sqrt{\mu_0\varepsilon_0}}`,
      (v) => 1 / Math.sqrt(v[mu0] * v[eps0]),
    ],
    [
      [
        eps0,
        "Permittivity of free space (C²/N m²)",
        8.854e-12,
        [1e-12, 3e-11, 1e-13],
      ],
      tex`\frac{1}{\mu_0c^{2}}`,
      (v) => 1 / (v[mu0] * v.c ** 2),
    ],
    [
      [mu0, "Permeability of free space (T m/A)", MU, [5e-7, 3e-6, 1e-8]],
      tex`\frac{1}{\varepsilon_0c^{2}}`,
      (v) => 1 / (v[eps0] * v.c ** 2),
    ],
  ],
);
relation(
  "speed-in-medium",
  "4.2 5.3",
  "Speed in a medium",
  "At ε_r = 1 the wave has the speed of light. In every medium it is slower.",
  [
    [
      ["v", "Speed in the medium (m/s)", 2e8],
      tex`\frac{c}{\sqrt{\mu_r\varepsilon_r}}`,
      (v) => LIGHT / Math.sqrt(v[tex`\mu_r`] * v[tex`\varepsilon_r`]),
    ],
    [
      [tex`\varepsilon_r`, "Relative permittivity", 2.25, [1, 10, 0.05]],
      tex`\frac{1}{\mu_r}\left(\frac{c}{v}\right)^{2}`,
      (v) => (LIGHT / v.v) ** 2 / v[tex`\mu_r`],
    ],
    [
      [tex`\mu_r`, "Relative permeability", 1, [1, 5, 0.05]],
      tex`\frac{1}{\varepsilon_r}\left(\frac{c}{v}\right)^{2}`,
      (v) => (LIGHT / v.v) ** 2 / v[tex`\varepsilon_r`],
    ],
  ],
);
relation(
  "speed-from-material",
  "6.1",
  "Speed from μ and ε",
  "The electric and the magnetic properties of the medium decide the speed.",
  [
    [
      ["v", "Speed (m/s)", 2e8],
      tex`\frac{1}{\sqrt{\mu\varepsilon}}`,
      (v) => 1 / Math.sqrt(v[tex`\mu`] * v[tex`\varepsilon`]),
    ],
    [
      [
        tex`\varepsilon`,
        "Permittivity of the medium (C²/N m²)",
        1.99e-11,
        [8.9e-12, 1e-10, 1e-13],
      ],
      tex`\frac{1}{\mu v^{2}}`,
      (v) => 1 / (v[tex`\mu`] * v.v ** 2),
    ],
    [
      [
        tex`\mu`,
        "Permeability of the medium (T m/A)",
        MU,
        [1.26e-6, 6e-6, 1e-8],
      ],
      tex`\frac{1}{\varepsilon v^{2}}`,
      (v) => 1 / (v[tex`\varepsilon`] * v.v ** 2),
    ],
  ],
);
relation(
  "field-ratio",
  "5.2 7.3",
  "Electric and magnetic amplitude",
  "The magnetic field in tesla is 3 × 10⁸ times smaller than the electric field in V/m.",
  [
    [
      ["B_0", "Peak magnetic field (T)", 2e-7, undefined, "nonnegative"],
      tex`\frac{E_0}{c}`,
      (v) => v.E_0 / LIGHT,
    ],
    [E0, "cB_0", (v) => LIGHT * v.B_0],
  ],
);
relation(
  "electric-energy-density",
  "6.2",
  "Energy density of the electric field",
  "Twice the field stores four times the energy in each cubic metre.",
  [
    [
      ["u_E", "Energy density (J/m³)", 1.59e-8, undefined, "nonnegative"],
      tex`\frac{1}{2}\varepsilon_0E^{2}`,
      (v) => (EPS * v.E ** 2) / 2,
    ],
    [
      ["E", "Electric field (V/m)", 60, [0, 200, 1], "nonnegative"],
      tex`\sqrt{\frac{2u_E}{\varepsilon_0}}`,
      (v) => Math.sqrt((2 * v.u_E) / EPS),
    ],
  ],
);
relation(
  "magnetic-energy-density",
  "6.2",
  "Energy density of the magnetic field",
  "With B = E/c the magnetic part is just as large as the electric part.",
  [
    [
      ["u_m", "Energy density (J/m³)", 1.59e-8, undefined, "nonnegative"],
      tex`\frac{B^{2}}{2\mu_0}`,
      (v) => v.B ** 2 / (2 * MU),
    ],
    [
      ["B", "Magnetic field (T)", 2e-7, [0, 1e-6, 1e-9], "nonnegative"],
      tex`\sqrt{2\mu_0u_m}`,
      (v) => Math.sqrt(2 * MU * v.u_m),
    ],
  ],
);
relation(
  "average-energy-density",
  "6.3",
  "Average energy density",
  "Both fields together give twice the average of one field.",
  [
    [
      [
        "u_{av}",
        "Average energy density (J/m³)",
        1.59e-8,
        undefined,
        "nonnegative",
      ],
      tex`\frac{1}{2}\varepsilon_0E_0^{2}`,
      (v) => (EPS * v.E_0 ** 2) / 2,
    ],
    [
      E0,
      tex`\sqrt{\frac{2u_{av}}{\varepsilon_0}}`,
      (v) => Math.sqrt((2 * v["u_{av}"]) / EPS),
    ],
  ],
);
relation(
  "wave-intensity",
  "6.4",
  "Intensity from the electric field",
  "The intensity grows with the square of the amplitude.",
  [
    [
      ["I", "Intensity (W/m²)", 4.78, undefined, "nonnegative"],
      tex`\frac{1}{2}\varepsilon_0cE_0^{2}`,
      (v) => (EPS * LIGHT * v.E_0 ** 2) / 2,
    ],
    [
      E0,
      tex`\sqrt{\frac{2I}{\varepsilon_0c}}`,
      (v) => Math.sqrt((2 * v.I) / (EPS * LIGHT)),
    ],
  ],
);
relation(
  "point-source",
  "6.4",
  "Intensity of a small source",
  "Twice as far away the same energy is spread over four times the area.",
  [
    [
      ["I", "Intensity (W/m²)", 1.99, undefined, "nonnegative"],
      tex`\frac{P}{4\pi r^{2}}`,
      (v) => v.P / (4 * Math.PI * v.r ** 2),
    ],
    [
      ["r", "Distance (m)", 2, [0.5, 10, 0.05]],
      tex`\sqrt{\frac{P}{4\pi I}}`,
      (v) => Math.sqrt(v.P / (4 * Math.PI * v.I)),
    ],
    [
      ["P", "Power of the source (W)", 100, [0, 500, 1], "nonnegative"],
      tex`4\pi r^{2}I`,
      (v) => 4 * Math.PI * v.r ** 2 * v.I,
    ],
  ],
);
const energy: Quantity = [
  "U",
  "Energy that arrives (J)",
  300,
  [0, 1000, 1],
  "nonnegative",
];
relation(
  "momentum-absorbed",
  "7.1",
  "Momentum given to a black surface",
  "The dashed line shows a mirror: twice the momentum for the same energy.",
  [
    [
      ["p", "Momentum (kg m/s)", 1e-6, undefined, "nonnegative"],
      tex`\frac{U}{c}`,
      (v) => v.U / LIGHT,
    ],
    [energy, "pc", (v) => v.p * LIGHT],
  ],
  { other: (u) => (2 * u) / LIGHT, legend: "totally reflecting surface" },
);
relation(
  "momentum-reflected",
  "7.2",
  "Momentum given to a mirror",
  "The light turns back, so the mirror gets twice the momentum. The dashed line shows a black surface.",
  [
    [
      ["p", "Momentum (kg m/s)", 2e-6, undefined, "nonnegative"],
      tex`\frac{2U}{c}`,
      (v) => (2 * v.U) / LIGHT,
    ],
    [energy, tex`\frac{pc}{2}`, (v) => (v.p * LIGHT) / 2],
  ],
  { other: (u) => u / LIGHT, legend: "completely absorbing surface" },
);
relation(
  "radiation-force",
  "5.3",
  "Force of the radiation",
  "Force is the momentum given in each second.",
  [
    [
      ["F", "Force (N)", 1e-6, undefined, "nonnegative"],
      tex`\frac{\Delta p}{\Delta t}`,
      (v) => v[tex`\Delta p`] / v[tex`\Delta t`],
    ],
    [
      [
        tex`\Delta p`,
        "Momentum given (kg m/s)",
        1e-6,
        [0, 1e-5, 1e-7],
        "nonnegative",
      ],
      tex`F\,\Delta t`,
      (v) => v.F * v[tex`\Delta t`],
    ],
    [
      [tex`\Delta t`, "Time (s)", 1, [0.1, 10, 0.1]],
      tex`\frac{\Delta p}{F}`,
      (v) => v[tex`\Delta p`] / v.F,
    ],
  ],
);
relation(
  "poynting-vector",
  "10.5",
  "Size of the Poynting vector",
  "E and B are at right angles, so the size of S is EB/μ₀.",
  [
    [
      ["S", "Energy flow (W/m²)", 9.55, undefined, "nonnegative"],
      tex`\frac{EB}{\mu_0}`,
      (v) => (v.E * v.B) / MU,
    ],
    [
      ["E", "Electric field (V/m)", 60, [0, 200, 1], "nonnegative"],
      tex`\frac{\mu_0S}{B}`,
      (v) => (MU * v.S) / v.B,
    ],
    [
      ["B", "Magnetic field (T)", 2e-7, [0, 1e-6, 1e-9], "nonnegative"],
      tex`\frac{\mu_0S}{E}`,
      (v) => (MU * v.S) / v.E,
    ],
  ],
);

export { experiments, modes };
export const wavesFormulas = widgets();
