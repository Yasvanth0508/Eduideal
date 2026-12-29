import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const MU = 4e-7 * Math.PI;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const sin = (degrees: number) => Math.sin(rad(degrees));
const arcsin = (value: number) => (Math.asin(value) * 180) / Math.PI;
const theta = tex`\theta`;

const I: Quantity = ["I", "Current (A)", 5, [0, 20, 0.1], "nonnegative"];
const field = (initial = 0.5): Quantity => [
  "B",
  "Magnetic field (T)",
  initial,
  [0, 2, 0.01],
  "nonnegative",
];
const out = (initial: number, label = "Magnetic field (T)"): Quantity => [
  "B",
  label,
  initial,
  undefined,
  "nonnegative",
];
const q: Quantity = ["q", "Charge (C)", 1.6e-19, [1.6e-19, 9.6e-19, 1.6e-19]];
const m: Quantity = ["m", "Mass (kg)", 1.67e-27, [1.67e-27, 2e-26, 1e-28]];
const v: Quantity = ["v", "Speed (m/s)", 1e6, [1e5, 1e7, 1e5], "nonnegative"];
const angle = (label: string, initial = 90): Quantity => [
  theta,
  label,
  initial,
  [0, 180, 1],
  "real",
];
const turns: Quantity = ["N", "Number of turns", 100, [1, 500, 1], "integer"];

ratio(
  "pole-field",
  "2.2",
  "Field from the force on a pole",
  "A stronger field pushes a pole with a larger force.",
  out(0.2),
  [["F", "Magnetic force (N)", 2, [0, 10, 0.1], "nonnegative"]],
  [["m", "Pole strength (A m)", 10, [1, 50, 1]]],
);
ratio(
  "tesla-gauss",
  "2.3",
  "Tesla and gauss",
  "The tesla is a large unit. The Earth's field is only about half a gauss.",
  ["G", "Field in gauss", 5000, undefined, "nonnegative"],
  [["T", "Field in tesla", 0.5, [0, 2, 0.01], "nonnegative"]],
  [],
  {
    scale: 1e4,
    constant: [tex`10^{4}\,`],
    formula: tex`1\ \text{T}=10^{4}\ \text{G}`,
  },
);
relation(
  "biot-savart",
  "3.1",
  "Biot–Savart law",
  "The field of a small element is largest at right angles to it and zero straight ahead of it. Twice as far means one fourth.",
  [
    [
      ["dB", "Field of the element (T)", 5e-7, undefined, "nonnegative"],
      tex`\frac{\mu_0}{4\pi}\,\frac{I\,dl\sin\theta}{r^{2}}`,
      (x) => (1e-7 * x.I * x.dl * sin(x[theta])) / x.r ** 2,
    ],
    [angle("Angle between dl and r (°)")],
    [
      I,
      tex`\frac{4\pi}{\mu_0}\,\frac{dB\,r^{2}}{dl\sin\theta}`,
      (x) => (x.dB * x.r ** 2) / (1e-7 * x.dl * sin(x[theta])),
    ],
    [
      ["dl", "Length of the element (m)", 0.01, [0.001, 0.05, 0.001]],
      tex`\frac{4\pi}{\mu_0}\,\frac{dB\,r^{2}}{I\sin\theta}`,
      (x) => (x.dB * x.r ** 2) / (1e-7 * x.I * sin(x[theta])),
    ],
    [
      ["r", "Distance (m)", 0.1, [0.05, 1, 0.01]],
      tex`\sqrt{\frac{\mu_0}{4\pi}\,\frac{I\,dl\sin\theta}{dB}}`,
      (x) => Math.sqrt((1e-7 * x.I * x.dl * sin(x[theta])) / x.dB),
    ],
  ],
);
const phi1 = tex`\phi_1`;
const phi2 = tex`\phi_2`;
relation(
  "straight-wire",
  "4.1",
  "Field of a straight wire",
  "The two angles tell how much of the wire is seen from the point. A longer wire means larger angles and a stronger field.",
  [
    [
      out(1.41e-5),
      tex`\frac{\mu_0}{4\pi}\,\frac{I}{a}\left[\sin\phi_1+\sin\phi_2\right]`,
      (x) => ((1e-7 * x.I) / x.a) * (sin(x[phi1]) + sin(x[phi2])),
    ],
    [
      ["a", "Distance from the wire (m)", 0.05, [0.01, 0.5, 0.01]],
      tex`\frac{\mu_0}{4\pi}\,\frac{I}{B}\left[\sin\phi_1+\sin\phi_2\right]`,
      (x) => ((1e-7 * x.I) / x.B) * (sin(x[phi1]) + sin(x[phi2])),
    ],
    [
      I,
      tex`\frac{4\pi}{\mu_0}\,\frac{Ba}{\sin\phi_1+\sin\phi_2}`,
      (x) => (x.B * x.a) / (1e-7 * (sin(x[phi1]) + sin(x[phi2]))),
    ],
    [[phi1, "Angle φ₁ (°)", 45, [0, 90, 1], "real"]],
    [[phi2, "Angle φ₂ (°)", 45, [0, 90, 1], "real"]],
  ],
);
relation(
  "long-wire",
  "4.2 6.3",
  "Field of a long straight wire",
  "Twice as far from the wire, half the field.",
  [
    [
      out(2e-5),
      tex`\frac{\mu_0I}{2\pi r}`,
      (x) => (MU * x.I) / (2 * Math.PI * x.r),
    ],
    [
      ["r", "Distance from the wire (m)", 0.05, [0.01, 0.5, 0.01]],
      tex`\frac{\mu_0I}{2\pi B}`,
      (x) => (MU * x.I) / (2 * Math.PI * x.B),
    ],
    [I, tex`\frac{2\pi rB}{\mu_0}`, (x) => (2 * Math.PI * x.r * x.B) / MU],
  ],
);
relation(
  "loop-centre",
  "5.1",
  "Field at the centre of a coil",
  "A smaller loop or more turns make a stronger field at the centre.",
  [
    [
      out(3.14e-3),
      tex`\frac{\mu_0NI}{2r}`,
      (x) => (MU * x.N * x.I) / (2 * x.r),
    ],
    [
      ["r", "Radius (m)", 0.1, [0.01, 0.5, 0.01]],
      tex`\frac{\mu_0NI}{2B}`,
      (x) => (MU * x.N * x.I) / (2 * x.B),
    ],
    [I, tex`\frac{2rB}{\mu_0N}`, (x) => (2 * x.r * x.B) / (MU * x.N)],
    [turns],
  ],
);
relation(
  "loop-axis",
  "5.2",
  "Field on the axis of a loop",
  "The field is largest at the centre and falls equally on both sides.",
  [
    [
      out(2.25e-5),
      tex`\frac{\mu_0Ia^{2}}{2(a^{2}+r^{2})^{3/2}}`,
      (x) => (MU * x.I * x.a ** 2) / (2 * (x.a ** 2 + x.r ** 2) ** 1.5),
    ],
    [["r", "Distance along the axis (m)", 0.05, [-0.3, 0.3, 0.005], "real"]],
    [
      I,
      tex`\frac{2B(a^{2}+r^{2})^{3/2}}{\mu_0a^{2}}`,
      (x) => (2 * x.B * (x.a ** 2 + x.r ** 2) ** 1.5) / (MU * x.a ** 2),
    ],
    [["a", "Radius of the loop (m)", 0.1, [0.02, 0.3, 0.01]]],
  ],
);
ratio(
  "ampere-law",
  "6.1 6.2",
  "Ampère's circuital law",
  "Only the current that passes through the loop counts. The shape and the size of the loop do not matter.",
  [
    tex`\oint \vec B\cdot d\vec l`,
    "Line integral (T m)",
    6.28e-6,
    undefined,
    "nonnegative",
  ],
  [I],
  [],
  {
    scale: MU,
    constant: [tex`\mu_0\,`],
    formula: tex`\oint \vec{B}\cdot d\vec{l}=\mu_0I`,
  },
);
const shell = (r: number, current: number, R: number) =>
  r < R ? 0 : (MU * current) / (2 * Math.PI * r);
const solid = (r: number, current: number, R: number) =>
  (MU * current * (r < R ? r / R ** 2 : 1 / r)) / (2 * Math.PI);
const place: Quantity = [
  "r",
  "Distance from the axis (m)",
  0.015,
  [0, 0.1, 0.0005],
  "nonnegative",
];
const wide: Quantity = [
  "R",
  "Radius of the cylinder (m)",
  0.02,
  [0.005, 0.05, 0.001],
];
relation(
  "hollow-cylinder",
  "6.3",
  "Hollow cylinder with current",
  "Inside there is no field at all. At the surface it jumps to its largest value and then falls as 1/r.",
  [
    [
      out(0),
      tex`\begin{cases}0&r<R\\[4pt]\frac{\mu_0I}{2\pi r}&r\ge R\end{cases}`,
      (x) => shell(x.r, x.I, x.R),
    ],
    [place],
    [["I", "Current (A)", 20, [0, 100, 1], "nonnegative"]],
    [wide],
  ],
  { graph: "Field vs distance: hollow cylinder" },
);
relation(
  "solid-cylinder",
  "6.3",
  "Solid cylinder with current",
  "Inside, the field grows in proportion to r. It is largest at the surface and falls as 1/r outside.",
  [
    [
      out(1.5e-4),
      tex`\begin{cases}\frac{\mu_0Ir}{2\pi R^{2}}&r\le R\\[4pt]\frac{\mu_0I}{2\pi r}&r>R\end{cases}`,
      (x) => solid(x.r, x.I, x.R),
    ],
    [place],
    [
      ["I", "Current (A)", 20, [0, 100, 1], "nonnegative"],
      tex`\begin{cases}\frac{2\pi R^{2}B}{\mu_0r}&r\le R\\[4pt]\frac{2\pi rB}{\mu_0}&r>R\end{cases}`,
      (x) => x.B / solid(x.r, 1, x.R),
    ],
    [wide],
  ],
  { graph: "Field vs distance: solid cylinder" },
);
relation(
  "solenoid",
  "7.2",
  "Field of a solenoid",
  "The field depends on turns for each metre, not on the total number. At an end it is only half (dashed line).",
  [
    [out(6.28e-3), tex`\mu_0ni`, (x) => MU * x.n * x.i],
    [
      ["i", "Current (A)", 5, [0, 20, 0.1], "nonnegative"],
      tex`\frac{B}{\mu_0n}`,
      (x) => x.B / (MU * x.n),
    ],
    [
      ["n", "Turns per metre", 1000, [100, 5000, 50]],
      tex`\frac{B}{\mu_0i}`,
      (x) => x.B / (MU * x.i),
    ],
  ],
  { other: (i, n) => 0.5 * MU * n * i, legend: "near an end, B = ½ μ₀ni" },
);
relation(
  "toroid",
  "7.3",
  "Field of a toroid",
  "The field stays inside the ring. With N turns in all, n = N / 2πr.",
  [
    [
      out(2e-3),
      tex`\frac{\mu_0Ni}{2\pi r}`,
      (x) => (MU * x.N * x.i) / (2 * Math.PI * x.r),
    ],
    [
      ["i", "Current (A)", 5, [0, 20, 0.1], "nonnegative"],
      tex`\frac{2\pi rB}{\mu_0N}`,
      (x) => (2 * Math.PI * x.r * x.B) / (MU * x.N),
    ],
    [["N", "Total number of turns", 500, [50, 2000, 10], "integer"]],
    [
      ["r", "Mean radius (m)", 0.25, [0.05, 1, 0.01]],
      tex`\frac{\mu_0Ni}{2\pi B}`,
      (x) => (MU * x.N * x.i) / (2 * Math.PI * x.B),
    ],
  ],
  { formula: tex`B=\mu_0ni=\frac{\mu_0Ni}{2\pi r}` },
);
relation(
  "magnetic-force",
  "8.1",
  "Force on a moving charge",
  "The force is largest when the charge moves at right angles to the field and zero when it moves along the field.",
  [
    [
      ["F", "Force (N)", 8e-14, undefined, "nonnegative"],
      tex`qBv\sin\theta`,
      (x) => x.q * x.B * x.v * sin(x[theta]),
    ],
    [angle("Angle between v and B (°)")],
    [q, tex`\frac{F}{Bv\sin\theta}`, (x) => x.F / (x.B * x.v * sin(x[theta]))],
    [v, tex`\frac{F}{qB\sin\theta}`, (x) => x.F / (x.q * x.B * sin(x[theta]))],
    [
      field(),
      tex`\frac{F}{qv\sin\theta}`,
      (x) => x.F / (x.q * x.v * sin(x[theta])),
    ],
  ],
);
relation(
  "momentum",
  "8.2",
  "Momentum after a voltage",
  "A charge that has crossed a voltage V has the kinetic energy qV.",
  [
    [
      ["p", "Momentum (kg m/s)", 7.3e-22, undefined, "nonnegative"],
      tex`\sqrt{2mqV}`,
      (x) => Math.sqrt(2 * x.m * x.q * x.V),
    ],
    [
      ["V", "Accelerating voltage (V)", 1000, [0, 10000, 100], "nonnegative"],
      tex`\frac{p^{2}}{2mq}`,
      (x) => x.p ** 2 / (2 * x.m * x.q),
    ],
    [m, tex`\frac{p^{2}}{2qV}`, (x) => x.p ** 2 / (2 * x.q * x.V)],
    [q, tex`\frac{p^{2}}{2mV}`, (x) => x.p ** 2 / (2 * x.m * x.V)],
  ],
);
relation(
  "orbit-radius",
  "8.3",
  "Radius of the circle",
  "A faster or heavier particle makes a wider circle. A stronger field makes it narrower.",
  [
    [
      ["r", "Radius (m)", 0.0209, undefined, "nonnegative"],
      tex`\frac{mv\sin\theta}{qB}`,
      (x) => (x.m * x.v * sin(x[theta])) / (x.q * x.B),
    ],
    [
      ["B", "Magnetic field (T)", 0.5, [0.05, 2, 0.01]],
      tex`\frac{mv\sin\theta}{qr}`,
      (x) => (x.m * x.v * sin(x[theta])) / (x.q * x.r),
    ],
    [
      v,
      tex`\frac{qBr}{m\sin\theta}`,
      (x) => (x.q * x.B * x.r) / (x.m * sin(x[theta])),
    ],
    [
      m,
      tex`\frac{qBr}{v\sin\theta}`,
      (x) => (x.q * x.B * x.r) / (x.v * sin(x[theta])),
    ],
    [
      q,
      tex`\frac{mv\sin\theta}{Br}`,
      (x) => (x.m * x.v * sin(x[theta])) / (x.B * x.r),
    ],
    [angle("Angle between v and B (°)")],
  ],
);
relation(
  "orbit-time",
  "8.3",
  "Time period and frequency",
  "The time for one turn does not depend on the speed. A stronger field makes it shorter.",
  [
    [
      ["T", "Time period (s)", 1.31e-7],
      tex`\frac{2\pi m}{qB}`,
      (x) => (2 * Math.PI * x.m) / (x.q * x.B),
    ],
    [
      ["B", "Magnetic field (T)", 0.5, [0.05, 2, 0.01]],
      tex`\frac{2\pi m}{qT}`,
      (x) => (2 * Math.PI * x.m) / (x.q * x.T),
    ],
    [m, tex`\frac{qBT}{2\pi}`, (x) => (x.q * x.B * x.T) / (2 * Math.PI)],
    [q, tex`\frac{2\pi m}{BT}`, (x) => (2 * Math.PI * x.m) / (x.B * x.T)],
  ],
);
relation(
  "angular-frequency",
  "8.3",
  "Angular frequency",
  "ω grows with the field and with the charge for each kilogram.",
  [
    [
      [tex`\omega`, "Angular frequency (rad/s)", 4.8e7],
      tex`\frac{qB}{m}`,
      (x) => (x.q * x.B) / x.m,
    ],
    [
      ["B", "Magnetic field (T)", 0.5, [0.05, 2, 0.01]],
      tex`\frac{m\omega}{q}`,
      (x) => (x.m * x[tex`\omega`]) / x.q,
    ],
    [m, tex`\frac{qB}{\omega}`, (x) => (x.q * x.B) / x[tex`\omega`]],
    [q, tex`\frac{m\omega}{B}`, (x) => (x.m * x[tex`\omega`]) / x.B],
  ],
);
relation(
  "helix-pitch",
  "8.3",
  "Pitch of the helix",
  "Near 0° the helix is long and stretched. At 90° the pitch is zero and the path is a plain circle.",
  [
    [
      ["p", "Pitch (m)", 0.1, undefined, "nonnegative"],
      tex`\frac{2\pi mv\cos\theta}{qB}`,
      (x) => (2 * Math.PI * x.m * x.v * Math.cos(rad(x[theta]))) / (x.q * x.B),
    ],
    [
      [theta, "Angle between v and B (°)", 40, [0, 90, 1], "real"],
      tex`\cos^{-1}\left(\frac{pqB}{2\pi mv}\right)`,
      (x) => 90 - arcsin((x.p * x.q * x.B) / (2 * Math.PI * x.m * x.v)),
    ],
    [
      v,
      tex`\frac{pqB}{2\pi m\cos\theta}`,
      (x) => (x.p * x.q * x.B) / (2 * Math.PI * x.m * Math.cos(rad(x[theta]))),
    ],
    [
      ["B", "Magnetic field (T)", 0.5, [0.05, 2, 0.01]],
      tex`\frac{2\pi mv\cos\theta}{pq}`,
      (x) => (2 * Math.PI * x.m * x.v * Math.cos(rad(x[theta]))) / (x.p * x.q),
    ],
    [m],
    [q],
  ],
  { formula: tex`\text{pitch}=\frac{2\pi mv\cos\theta}{qB}` },
);
relation(
  "lorentz-force",
  "8.4",
  "Electric and magnetic force together",
  "Here both forces act along one line. A minus sign for vB means that the magnetic force is opposite to the electric one. At the balance point the total is zero.",
  [
    [
      ["F", "Total force (N)", 0, undefined, "real"],
      "q(E-vB)",
      (x) => x.q * (x.E - x.v * x.B),
    ],
    [v, tex`\frac{E-\frac{F}{q}}{B}`, (x) => (x.E - x.F / x.q) / x.B],
    [
      ["E", "Electric field (V/m)", 3e5, [0, 1e6, 1e4], "real"],
      tex`\frac{F}{q}+vB`,
      (x) => x.F / x.q + x.v * x.B,
    ],
    [field(0.5), tex`\frac{E-\frac{F}{q}}{v}`, (x) => (x.E - x.F / x.q) / x.v],
    [q],
  ],
  { formula: tex`F=q(E-vB)`, graph: "Total force vs speed" },
);
ratio(
  "velocity-filter",
  "8.4 8.5",
  "Velocity filter",
  "Only particles with v = E/B pass straight through. Mass and charge do not matter.",
  ["v", "Selected speed (m/s)", 6e5, undefined, "nonnegative"],
  [["E", "Electric field (V/m)", 3e5, [0, 1e6, 1e4], "nonnegative"]],
  [["B", "Magnetic field (T)", 0.5, [0.05, 2, 0.01]]],
);
relation(
  "wire-force",
  "9.1",
  "Force on a wire",
  "The force is largest at right angles to the field and zero along the field.",
  [
    [
      ["F", "Force (N)", 0.75, undefined, "nonnegative"],
      tex`iBL\sin\theta`,
      (x) => x.i * x.B * x.L * sin(x[theta]),
    ],
    [angle("Angle between wire and field (°)")],
    [
      ["i", "Current (A)", 5, [0, 20, 0.1], "nonnegative"],
      tex`\frac{F}{BL\sin\theta}`,
      (x) => x.F / (x.B * x.L * sin(x[theta])),
    ],
    [
      field(0.5),
      tex`\frac{F}{iL\sin\theta}`,
      (x) => x.F / (x.i * x.L * sin(x[theta])),
    ],
    [
      ["L", "Length in the field (m)", 0.3, [0.01, 2, 0.01]],
      tex`\frac{F}{iB\sin\theta}`,
      (x) => x.F / (x.i * x.B * sin(x[theta])),
    ],
  ],
);
relation(
  "parallel-wires",
  "9.2 9.3 9.4",
  "Force between two parallel wires",
  "Equal directions attract and opposite directions repel. With 1 A in each wire, 1 m apart, the force is 2 × 10⁻⁷ N on each metre.",
  [
    [
      ["f", "Force per metre (N/m)", 1e-4, undefined, "nonnegative"],
      tex`\frac{\mu_0}{2\pi}\,\frac{i_1i_2}{r}`,
      (x) => (2e-7 * x.i_1 * x.i_2) / x.r,
    ],
    [
      ["r", "Distance (m)", 0.05, [0.01, 1, 0.01]],
      tex`\frac{\mu_0}{2\pi}\,\frac{i_1i_2}{f}`,
      (x) => (2e-7 * x.i_1 * x.i_2) / x.f,
    ],
    [
      ["i_1", "First current (A)", 5, [0, 50, 0.5], "nonnegative"],
      tex`\frac{2\pi}{\mu_0}\,\frac{fr}{i_2}`,
      (x) => (x.f * x.r) / (2e-7 * x.i_2),
    ],
    [
      ["i_2", "Second current (A)", 5, [0, 50, 0.5], "nonnegative"],
      tex`\frac{2\pi}{\mu_0}\,\frac{fr}{i_1}`,
      (x) => (x.f * x.r) / (2e-7 * x.i_1),
    ],
  ],
  { formula: tex`\frac{F}{L}=\frac{\mu_0}{2\pi}\,\frac{i_1i_2}{r}` },
);
const area: Quantity = ["A", "Area (m²)", 0.01, [0.001, 0.1, 0.001]];
relation(
  "loop-torque",
  "10.1",
  "Torque on a coil",
  "The angle is measured between the field and the normal of the coil. The torque is zero at 0° and largest at 90°.",
  [
    [
      [tex`\tau`, "Torque (N m)", 1, undefined, "nonnegative"],
      tex`NiAB\sin\theta`,
      (x) => x.N * x.i * x.A * x.B * sin(x[theta]),
    ],
    [angle("Angle between m and B (°)")],
    [
      ["i", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
      tex`\frac{\tau}{NAB\sin\theta}`,
      (x) => x[tex`\tau`] / (x.N * x.A * x.B * sin(x[theta])),
    ],
    [
      field(0.5),
      tex`\frac{\tau}{NiA\sin\theta}`,
      (x) => x[tex`\tau`] / (x.N * x.i * x.A * sin(x[theta])),
    ],
    [
      area,
      tex`\frac{\tau}{NiB\sin\theta}`,
      (x) => x[tex`\tau`] / (x.N * x.i * x.B * sin(x[theta])),
    ],
    [turns],
  ],
  { formula: tex`\tau=mB\sin\theta=NiAB\sin\theta` },
);
relation(
  "magnetic-moment",
  "10.1",
  "Magnetic moment of a coil",
  "A larger area, more turns or a larger current make a stronger magnet of the coil.",
  [
    [
      ["m", "Magnetic moment (A m²)", 2, undefined, "nonnegative"],
      "NiA",
      (x) => x.N * x.i * x.A,
    ],
    [
      ["i", "Current (A)", 2, [0, 10, 0.1], "nonnegative"],
      tex`\frac{m}{NA}`,
      (x) => x.m / (x.N * x.A),
    ],
    [area, tex`\frac{m}{Ni}`, (x) => x.m / (x.N * x.i)],
    [turns],
  ],
);
const twist: Quantity = [
  "K",
  "Torsional constant (N m per degree)",
  1e-7,
  [1e-8, 1e-6, 1e-8],
];
const small: Quantity = [
  "A",
  "Area of the coil (m²)",
  4e-4,
  [1e-4, 2e-3, 1e-4],
];
relation(
  "galvanometer",
  "10.3",
  "Deflection of a galvanometer",
  "The deflection grows in proportion to the current, so the scale is uniform.",
  [
    [
      [tex`\phi`, "Deflection (°)", 20, undefined, "nonnegative"],
      tex`\frac{NAB}{K}\,i`,
      (x) => (x.N * x.A * x.B * x.i) / x.K,
    ],
    [
      ["i", "Current (A)", 1e-4, [0, 5e-4, 1e-6], "nonnegative"],
      tex`\frac{K\phi}{NAB}`,
      (x) => (x.K * x[tex`\phi`]) / (x.N * x.A * x.B),
    ],
    [turns],
    [
      field(0.5),
      tex`\frac{K\phi}{NAi}`,
      (x) => (x.K * x[tex`\phi`]) / (x.N * x.A * x.i),
    ],
    [small],
    [
      twist,
      tex`\frac{NABi}{\phi}`,
      (x) => (x.N * x.A * x.B * x.i) / x[tex`\phi`],
    ],
  ],
  { formula: tex`\frac{\phi}{i}=\frac{NAB}{K}` },
);
relation(
  "voltage-sensitivity",
  "10.3",
  "Voltage sensitivity",
  "More turns also mean more resistance. If N and R both double, the voltage sensitivity stays the same.",
  [
    [
      ["S_V", "Voltage sensitivity (°/V)", 4000],
      tex`\frac{NAB}{KR}`,
      (x) => (x.N * x.A * x.B) / (x.K * x.R),
    ],
    [
      ["R", "Resistance of the coil (Ω)", 50, [5, 500, 5]],
      tex`\frac{NAB}{KS_V}`,
      (x) => (x.N * x.A * x.B) / (x.K * x.S_V),
    ],
    [turns],
    [
      field(0.5),
      tex`\frac{S_VKR}{NA}`,
      (x) => (x.S_V * x.K * x.R) / (x.N * x.A),
    ],
    [small],
    [twist],
  ],
  { formula: tex`\frac{\phi}{V}=\left(\frac{NAB}{K}\right)\frac{1}{R}` },
);
const G: Quantity = ["G", "Galvanometer resistance (Ω)", 60, [5, 200, 1]];
const full: Quantity = [
  "i_g",
  "Full-scale current (A)",
  0.001,
  [1e-4, 0.01, 1e-4],
];
relation(
  "ammeter-shunt",
  "10.4 10.5",
  "Shunt for an ammeter",
  "For a larger range the shunt must be smaller, so that more current goes round the coil.",
  [
    [
      ["S", "Shunt (Ω)", 0.06],
      tex`\left(\frac{i_g}{i-i_g}\right)G`,
      (x) => (x.i_g * x.G) / (x.i - x.i_g),
    ],
    [
      ["i", "Range of the ammeter (A)", 1, [0.05, 10, 0.05]],
      tex`i_g\left(1+\frac{G}{S}\right)`,
      (x) => x.i_g * (1 + x.G / x.S),
    ],
    [G, tex`\frac{(i-i_g)S}{i_g}`, (x) => ((x.i - x.i_g) * x.S) / x.i_g],
    [full, tex`\frac{iS}{G+S}`, (x) => (x.i * x.S) / (x.G + x.S)],
  ],
);
relation(
  "ammeter-resistance",
  "10.5",
  "Resistance of the ammeter",
  "With the shunt the ammeter has a resistance smaller than the shunt itself.",
  [
    [
      ["R_A", "Resistance of the ammeter (Ω)", 0.06],
      tex`\frac{GS}{G+S}`,
      (x) => (x.G * x.S) / (x.G + x.S),
    ],
    [
      ["S", "Shunt (Ω)", 0.06, [0.01, 5, 0.01]],
      tex`\frac{GR_A}{G-R_A}`,
      (x) => (x.G * x.R_A) / (x.G - x.R_A),
    ],
    [G, tex`\frac{SR_A}{S-R_A}`, (x) => (x.S * x.R_A) / (x.S - x.R_A)],
  ],
);
relation(
  "voltmeter-resistance",
  "10.6",
  "Series resistance for a voltmeter",
  "A larger range needs a larger resistance in series.",
  [
    [
      ["R", "Series resistance (Ω)", 9940, undefined, "nonnegative"],
      tex`\frac{V}{i_g}-G`,
      (x) => x.V / x.i_g - x.G,
    ],
    [
      ["V", "Range of the voltmeter (V)", 10, [0.5, 100, 0.5]],
      "i_g(R+G)",
      (x) => x.i_g * (x.R + x.G),
    ],
    [full, tex`\frac{V}{R+G}`, (x) => x.V / (x.R + x.G)],
    [G, tex`\frac{V}{i_g}-R`, (x) => x.V / x.i_g - x.R],
  ],
);

export { experiments, modes };
export const movingChargesFormulas = widgets();
