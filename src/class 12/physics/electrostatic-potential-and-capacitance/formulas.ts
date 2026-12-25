import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const K = 9e9;
const E0 = 8.854e-12;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const theta = tex`\theta`;

const Q: Quantity = [
  "Q",
  "Charge (C)",
  1.8e-9,
  [0, 1e-8, 1e-10],
  "nonnegative",
];
const V: Quantity = [
  "V",
  "Potential difference (V)",
  100,
  [0, 400, 5],
  "nonnegative",
];
const C: Quantity = ["C", "Capacitance (F)", 1.8e-11, [1e-12, 1e-10, 1e-12]];
const A: Quantity = ["A", "Plate area (m²)", 6e-3, [1e-3, 5e-2, 1e-3]];
const d: Quantity = [
  "d",
  "Distance between plates (m)",
  3e-3,
  [5e-4, 1e-2, 1e-4],
];
const p: Quantity = [
  "p",
  "Dipole moment (C m)",
  4e-9,
  [0, 2e-8, 1e-10],
  "nonnegative",
];
const E: Quantity = [
  "E",
  "Electric field (V/m)",
  1e5,
  [0, 5e5, 1e4],
  "nonnegative",
];
const angle = (label = "Angle with the field (°)", initial = 60): Quantity => [
  theta,
  label,
  initial,
  [0, 180, 1],
  "real",
];

ratio(
  "potential",
  "1.1",
  "Potential from work",
  "Potential is the work needed for each coulomb brought from infinity.",
  ["V", "Potential (V)", 50, undefined, "real"],
  [["W", "Work (J)", 1e-4, [0, 1e-3, 1e-5], "real"]],
  [["q", "Charge (C)", 2e-6, [1e-7, 1e-5, 1e-7]]],
);
relation(
  "potential-difference",
  "1.3",
  "Potential difference",
  "Only the difference between two points matters. Raise both potentials equally and nothing changes.",
  [
    [
      [tex`V_{AB}`, "Potential difference (V)", 60, undefined, "real"],
      "V_A-V_B",
      (v) => v.V_A - v.V_B,
    ],
    [
      ["V_A", "Potential at A (V)", 100, [-200, 200, 5], "real"],
      tex`V_{AB}+V_B`,
      (v) => v[tex`V_{AB}`] + v.V_B,
    ],
    [
      ["V_B", "Potential at B (V)", 40, [-200, 200, 5], "real"],
      tex`V_A-V_{AB}`,
      (v) => v.V_A - v[tex`V_{AB}`],
    ],
  ],
);
relation(
  "point-charge-potential",
  "1.4 1.5",
  "Potential of a point charge",
  "Twice as far means half the potential. A negative charge gives a negative potential. Here k = 9 × 10⁹ N m²/C².",
  [
    [
      ["V", "Potential (V)", 2.25e6, undefined, "real"],
      tex`\frac{kq}{r}`,
      ({ q, r }) => (K * q) / r,
    ],
    [
      ["r", "Distance (m)", 0.02, [0.01, 0.2, 0.005]],
      tex`\frac{kq}{V}`,
      ({ q, V: volts }) => (K * q) / volts,
    ],
    [
      ["q", "Charge (C)", 5e-6, [-1e-5, 1e-5, 1e-7], "real"],
      tex`\frac{Vr}{k}`,
      ({ V: volts, r }) => (volts * r) / K,
    ],
  ],
  { formula: tex`V=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r}` },
);
relation(
  "dipole-axis",
  "2.1",
  "Potential on the axis of a dipole",
  "The potential of a dipole falls as 1/x². Twice as far means one fourth.",
  [
    [
      ["V", "Potential (V)", 3600, undefined, "nonnegative"],
      tex`\frac{kp}{x^{2}}`,
      (v) => (K * v.p) / v.x ** 2,
    ],
    [
      ["x", "Distance from the centre (m)", 0.1, [0.05, 0.5, 0.01]],
      tex`\sqrt{\frac{kp}{V}}`,
      (v) => Math.sqrt((K * v.p) / v.V),
    ],
    [p, tex`\frac{Vx^{2}}{k}`, (v) => (v.V * v.x ** 2) / K],
  ],
);
relation(
  "dipole-general",
  "2.2 2.3",
  "Potential of a dipole in any direction",
  "Largest on the axis at 0°, zero at 90° and negative beyond 90°, on the side of the negative charge.",
  [
    [
      ["V", "Potential (V)", 1800, undefined, "real"],
      tex`\frac{kp\cos\theta}{r^{2}}`,
      (v) => (K * v.p * Math.cos(rad(v[theta]))) / v.r ** 2,
    ],
    [
      angle("Angle from the dipole moment (°)"),
      tex`\cos^{-1}\left(\frac{Vr^{2}}{kp}\right)`,
      (v) => (Math.acos((v.V * v.r ** 2) / (K * v.p)) * 180) / Math.PI,
    ],
    [
      p,
      tex`\frac{Vr^{2}}{k\cos\theta}`,
      (v) => (v.V * v.r ** 2) / (K * Math.cos(rad(v[theta]))),
    ],
    [
      ["r", "Distance (m)", 0.1, [0.05, 0.5, 0.01]],
      tex`\sqrt{\frac{kp\cos\theta}{V}}`,
      (v) => Math.sqrt((K * v.p * Math.cos(rad(v[theta]))) / v.V),
    ],
  ],
);
relation(
  "system-potential",
  "3.1",
  "Potential of three charges",
  "Potential is a scalar. Add the three values with their signs. No directions are needed.",
  [
    [
      ["V", "Total potential (V)", 0, undefined, "real"],
      tex`k\left(\frac{q_1}{r_1}+\frac{q_2}{r_2}+\frac{q_3}{r_3}\right)`,
      (v) => K * (v.q_1 / v.r_1 + v.q_2 / v.r_2 + v.q_3 / v.r_3),
    ],
    [
      ["q_1", "q₁ (C)", 4e-9, [-1e-8, 1e-8, 1e-10], "real"],
      tex`r_1\left(\frac{V}{k}-\frac{q_2}{r_2}-\frac{q_3}{r_3}\right)`,
      (v) => v.r_1 * (v.V / K - v.q_2 / v.r_2 - v.q_3 / v.r_3),
    ],
    [["r_1", "r₁ (m)", 0.1, [0.02, 1, 0.01]]],
    [["q_2", "q₂ (C)", -3e-9, [-1e-8, 1e-8, 1e-10], "real"]],
    [["r_2", "r₂ (m)", 0.2, [0.02, 1, 0.01]]],
    [["q_3", "q₃ (C)", 2e-9, [-1e-8, 1e-8, 1e-10], "real"]],
    [["r_3", "r₃ (m)", 0.1, [0.02, 1, 0.01]]],
  ],
  { formula: tex`V=k\sum\frac{q_i}{r_i}` },
);
relation(
  "field-from-potential",
  "3.2 3.3",
  "Field from potential",
  "A steeper change of potential means a stronger field. The minus sign shows that the field points towards lower potential.",
  [
    [
      ["E", "Electric field (V/m)", 2000, undefined, "real"],
      tex`-\frac{\Delta V}{\Delta r}`,
      (v) => -v[tex`\Delta V`] / v[tex`\Delta r`],
    ],
    [
      [tex`\Delta V`, "Change of potential (V)", -100, [-500, 500, 10], "real"],
      tex`-E\,\Delta r`,
      (v) => -v.E * v[tex`\Delta r`],
    ],
    [
      [tex`\Delta r`, "Step along the field (m)", 0.05, [0.005, 0.5, 0.005]],
      tex`-\frac{\Delta V}{E}`,
      (v) => -v[tex`\Delta V`] / v.E,
    ],
  ],
  { formula: tex`E=-\frac{dV}{dr}` },
);
const shell = (r: number, charge: number, R: number) =>
  (K * charge) / Math.max(r, R);
const solid = (r: number, charge: number, R: number) =>
  r < R ? ((K * charge) / (2 * R)) * (3 - (r / R) ** 2) : (K * charge) / r;
relation(
  "conducting-sphere",
  "4.1",
  "Potential of a conducting sphere",
  "Inside, the potential is the same everywhere because the field is zero. Outside, it falls as 1/r.",
  [
    [
      ["V", "Potential (V)", 90, undefined, "nonnegative"],
      tex`\begin{cases}\frac{kQ}{R}&r\le R\\[4pt]\frac{kQ}{r}&r>R\end{cases}`,
      (v) => shell(v.r, v.Q, v.R),
    ],
    [
      [
        "r",
        "Distance from the centre (m)",
        0.05,
        [0, 0.6, 0.01],
        "nonnegative",
      ],
    ],
    [
      ["Q", "Charge (C)", 1e-9, [1e-10, 1e-8, 1e-10], "nonnegative"],
      tex`\begin{cases}\frac{VR}{k}&r\le R\\[4pt]\frac{Vr}{k}&r>R\end{cases}`,
      (v) => (v.V * Math.max(v.r, v.R)) / K,
    ],
    [["R", "Radius of the sphere (m)", 0.1, [0.05, 0.3, 0.01]]],
  ],
);
relation(
  "solid-sphere",
  "4.2",
  "Potential of a uniformly charged solid sphere",
  "The potential is highest at the centre, 1.5 times the surface value. The dashed line is a conducting sphere with the same charge.",
  [
    [
      ["V", "Potential (V)", 123.75, undefined, "nonnegative"],
      tex`\begin{cases}\frac{kQ}{2R}\left(3-\frac{r^{2}}{R^{2}}\right)&r\le R\\[4pt]\frac{kQ}{r}&r>R\end{cases}`,
      (v) => solid(v.r, v.Q, v.R),
    ],
    [
      [
        "r",
        "Distance from the centre (m)",
        0.05,
        [0, 0.6, 0.01],
        "nonnegative",
      ],
    ],
    [
      ["Q", "Charge (C)", 1e-9, [1e-10, 1e-8, 1e-10], "nonnegative"],
      tex`\begin{cases}\frac{2VR^{3}}{k\left(3R^{2}-r^{2}\right)}&r\le R\\[4pt]\frac{Vr}{k}&r>R\end{cases}`,
      (v) => v.V / solid(v.r, 1, v.R),
    ],
    [["R", "Radius of the sphere (m)", 0.1, [0.05, 0.3, 0.01]]],
  ],
  { other: shell, legend: "conducting sphere, constant inside" },
);
relation(
  "pair-energy",
  "5.2",
  "Energy of two charges",
  "Like charges store positive energy. Unlike charges have negative energy, so work is needed to pull them apart.",
  [
    [
      ["U", "Potential energy (J)", 0.018, undefined, "real"],
      tex`\frac{kq_1q_2}{r}`,
      (v) => (K * v.q_1 * v.q_2) / v.r,
    ],
    [
      ["r", "Distance r₁₂ (m)", 0.1, [0.02, 1, 0.01]],
      tex`\frac{kq_1q_2}{U}`,
      (v) => (K * v.q_1 * v.q_2) / v.U,
    ],
    [
      ["q_1", "q₁ (C)", 4e-7, [-1e-6, 1e-6, 1e-8], "real"],
      tex`\frac{Ur}{kq_2}`,
      (v) => (v.U * v.r) / (K * v.q_2),
    ],
    [
      ["q_2", "q₂ (C)", 5e-7, [-1e-6, 1e-6, 1e-8], "real"],
      tex`\frac{Ur}{kq_1}`,
      (v) => (v.U * v.r) / (K * v.q_1),
    ],
  ],
  { formula: tex`U=\frac{kq_1q_2}{r_{12}}` },
);
relation(
  "three-charge-energy",
  "5.3",
  "Energy of three charges",
  "Three charges make three pairs. Count every pair once.",
  [
    [
      ["U", "Potential energy (J)", 0, undefined, "real"],
      tex`k\left(\frac{q_1q_2}{r_{12}}+\frac{q_2q_3}{r_{23}}+\frac{q_1q_3}{r_{13}}\right)`,
      (v) =>
        K *
        ((v.q_1 * v.q_2) / v[tex`r_{12}`] +
          (v.q_2 * v.q_3) / v[tex`r_{23}`] +
          (v.q_1 * v.q_3) / v[tex`r_{13}`]),
    ],
    [["q_1", "q₁ (C)", 2e-7, [-1e-6, 1e-6, 1e-8], "real"]],
    [["q_2", "q₂ (C)", 3e-7, [-1e-6, 1e-6, 1e-8], "real"]],
    [["q_3", "q₃ (C)", -1e-7, [-1e-6, 1e-6, 1e-8], "real"]],
    [[tex`r_{12}`, "r₁₂ (m)", 0.1, [0.02, 1, 0.01]]],
    [[tex`r_{23}`, "r₂₃ (m)", 0.1, [0.02, 1, 0.01]]],
    [[tex`r_{13}`, "r₁₃ (m)", 0.1, [0.02, 1, 0.01]]],
  ],
);
relation(
  "external-energy",
  "5.4",
  "Two charges in an external field",
  "Each charge has energy in the outside field. The pair also has its own energy.",
  [
    [
      ["U", "Potential energy (J)", 0, undefined, "real"],
      tex`q_1V_1+q_2V_2+\frac{kq_1q_2}{r}`,
      (v) => v.q_1 * v.V_1 + v.q_2 * v.V_2 + (K * v.q_1 * v.q_2) / v.r,
    ],
    [["r", "Distance r₁₂ (m)", 0.1, [0.02, 1, 0.01]]],
    [["q_1", "q₁ (C)", 2e-7, [-1e-6, 1e-6, 1e-8], "real"]],
    [["V_1", "Outside potential at q₁ (V)", 1000, [-5000, 5000, 100], "real"]],
    [["q_2", "q₂ (C)", 3e-7, [-1e-6, 1e-6, 1e-8], "real"]],
    [["V_2", "Outside potential at q₂ (V)", 500, [-5000, 5000, 100], "real"]],
  ],
);
relation(
  "dipole-torque",
  "5.5",
  "Torque on a dipole",
  "The torque is largest at 90° and zero when the dipole points along the field.",
  [
    [
      [tex`\tau`, "Torque (N m)", 3.5e-4, undefined, "real"],
      tex`pE\sin\theta`,
      (v) => v.p * v.E * Math.sin(rad(v[theta])),
    ],
    [angle()],
    [
      p,
      tex`\frac{\tau}{E\sin\theta}`,
      (v) => v[tex`\tau`] / (v.E * Math.sin(rad(v[theta]))),
    ],
    [
      E,
      tex`\frac{\tau}{p\sin\theta}`,
      (v) => v[tex`\tau`] / (v.p * Math.sin(rad(v[theta]))),
    ],
  ],
);
relation(
  "dipole-energy",
  "5.5 5.6",
  "Energy of a dipole in a field",
  "The energy is lowest at 0°, zero at 90° and highest at 180°. A valley is stable and a hilltop is unstable.",
  [
    [
      ["U", "Potential energy (J)", -2e-4, undefined, "real"],
      tex`-pE\cos\theta`,
      (v) => -v.p * v.E * Math.cos(rad(v[theta])),
    ],
    [
      angle(),
      tex`\cos^{-1}\left(-\frac{U}{pE}\right)`,
      (v) => (Math.acos(-v.U / (v.p * v.E)) * 180) / Math.PI,
    ],
    [
      p,
      tex`-\frac{U}{E\cos\theta}`,
      (v) => -v.U / (v.E * Math.cos(rad(v[theta]))),
    ],
    [
      E,
      tex`-\frac{U}{p\cos\theta}`,
      (v) => -v.U / (v.p * Math.cos(rad(v[theta]))),
    ],
  ],
  {
    graph: "Energy vs angle",
    other: (a, moment, field) => moment * field * Math.sin(rad(a)),
    legend: "torque pE sin θ in N m",
  },
);
relation(
  "dipole-work",
  "5.5",
  "Work to turn a dipole",
  "Turning a dipole away from the field needs positive work.",
  [
    [
      ["W", "Work (J)", 4e-4, undefined, "real"],
      tex`pE(\cos\theta_1-\cos\theta_2)`,
      (v) =>
        v.p *
        v.E *
        (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`]))),
    ],
    [[tex`\theta_2`, "Final angle (°)", 90, [0, 180, 1], "real"]],
    [[tex`\theta_1`, "Starting angle (°)", 0, [0, 180, 1], "real"]],
    [
      p,
      tex`\frac{W}{E(\cos\theta_1-\cos\theta_2)}`,
      (v) =>
        v.W /
        (v.E *
          (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`])))),
    ],
    [
      E,
      tex`\frac{W}{p(\cos\theta_1-\cos\theta_2)}`,
      (v) =>
        v.W /
        (v.p *
          (Math.cos(rad(v[tex`\theta_1`])) - Math.cos(rad(v[tex`\theta_2`])))),
    ],
  ],
  { formula: tex`U=pE(\cos\theta_1-\cos\theta_2)` },
);
relation(
  "capacitance",
  "6.1",
  "Capacitance",
  "The charge grows in step with the voltage. The slope of the line is the capacitance.",
  [
    [Q, "CV", (v) => v.C * v.V],
    [V, tex`\frac{Q}{C}`, (v) => v.Q / v.C],
    [C, tex`\frac{Q}{V}`, (v) => v.Q / v.V],
  ],
  { formula: tex`C=\frac{Q}{V}` },
);
ratio(
  "sphere-capacitance",
  "6.3",
  "Capacitance of a sphere",
  "A bigger sphere holds more charge at the same potential. Even the Earth has only about 7 × 10⁻⁴ F.",
  ["C", "Capacitance (F)", 1.1e-11],
  [["R", "Radius (m)", 0.1, [0.01, 2, 0.01]]],
  [],
  { scale: 4 * Math.PI * E0, constant: [tex`4\pi\varepsilon_0\,`] },
);
relation(
  "parallel-plate",
  "6.4",
  "Parallel plate capacitor",
  "Bring the plates closer and the capacitance rises. Larger plates also help.",
  [
    [C, tex`\frac{\varepsilon_0A}{d}`, (v) => (E0 * v.A) / v.d],
    [d, tex`\frac{\varepsilon_0A}{C}`, (v) => (E0 * v.A) / v.C],
    [A, tex`\frac{Cd}{\varepsilon_0}`, (v) => (v.C * v.d) / E0],
  ],
);
relation(
  "dielectric-slab",
  "7.1",
  "Capacitor with a slab",
  "Push in a thicker slab and the capacitance rises. When the slab fills the gap, it is K times the first value.",
  [
    [
      ["C", "Capacitance (F)", 3e-11],
      tex`\frac{\varepsilon_0A}{(d-t)+\frac{t}{K}}`,
      (v) => (E0 * v.A) / (v.d - v.t + v.t / v.K),
    ],
    [
      [
        "t",
        "Thickness of the slab (m)",
        1.5e-3,
        [0, 3e-3, 1e-4],
        "nonnegative",
      ],
      tex`\frac{d-\frac{\varepsilon_0A}{C}}{1-\frac{1}{K}}`,
      (v) => (v.d - (E0 * v.A) / v.C) / (1 - 1 / v.K),
    ],
    [
      d,
      tex`\frac{\varepsilon_0A}{C}+t-\frac{t}{K}`,
      (v) => (E0 * v.A) / v.C + v.t - v.t / v.K,
    ],
    [["K", "Dielectric constant", 6, [1, 10, 0.1]]],
    [
      A,
      tex`\frac{C}{\varepsilon_0}\left[(d-t)+\frac{t}{K}\right]`,
      (v) => (v.C / E0) * (v.d - v.t + v.t / v.K),
    ],
  ],
  {
    formula: tex`C=\frac{A\varepsilon_0}{\left[(d-t)+\dfrac{t}{K}\right]}`,
    limit: (gap) => Math.min(3e-3, gap),
  },
);
relation(
  "new-capacitance",
  "7.1 10.3 10.4",
  "Change the gap and the filling",
  "A dielectric multiplies the capacitance by K. A smaller gap raises it too.",
  [
    [
      ["C_2", "New capacitance (pF)", 96],
      tex`C_1K\frac{d_1}{d_2}`,
      (v) => (v.C_1 * v.K * v.d_1) / v.d_2,
    ],
    [
      ["K", "Dielectric constant", 6, [1, 10, 0.1]],
      tex`\frac{C_2d_2}{C_1d_1}`,
      (v) => (v.C_2 * v.d_2) / (v.C_1 * v.d_1),
    ],
    [
      ["C_1", "Capacitance with air (pF)", 8, [1, 50, 1]],
      tex`\frac{C_2d_2}{Kd_1}`,
      (v) => (v.C_2 * v.d_2) / (v.K * v.d_1),
    ],
    [["d_1", "First gap (mm)", 2, [0.5, 10, 0.5]]],
    [
      ["d_2", "New gap (mm)", 1, [0.5, 10, 0.5]],
      tex`\frac{C_1Kd_1}{C_2}`,
      (v) => (v.C_1 * v.K * v.d_1) / v.C_2,
    ],
  ],
);
const three = (["C_1", "C_2", "C_3"] as const).map(
  (name, i): Quantity => [
    name,
    `${name.replace("_", "")} (µF)`,
    [2, 3, 6][i],
    [0.5, 20, 0.5],
  ],
);
relation(
  "capacitors-series",
  "7.2",
  "Capacitors in series",
  "In series the total is smaller than the smallest capacitor. Every capacitor holds the same charge.",
  [
    [
      ["C_s", "Total in series (µF)", 1],
      tex`\left(\frac{1}{C_1}+\frac{1}{C_2}+\frac{1}{C_3}\right)^{-1}`,
      (v) => 1 / (1 / v.C_1 + 1 / v.C_2 + 1 / v.C_3),
    ],
    [
      three[0],
      tex`\left(\frac{1}{C_s}-\frac{1}{C_2}-\frac{1}{C_3}\right)^{-1}`,
      (v) => 1 / (1 / v.C_s - 1 / v.C_2 - 1 / v.C_3),
    ],
    [three[1]],
    [three[2]],
  ],
  { formula: tex`\frac{1}{C_s}=\frac{1}{C_1}+\frac{1}{C_2}+\frac{1}{C_3}` },
);
relation(
  "capacitors-parallel",
  "7.2",
  "Capacitors in parallel",
  "In parallel the plate areas add, so the total is larger than the largest capacitor.",
  [
    [
      [tex`C_{eq}`, "Total in parallel (µF)", 11],
      "C_1+C_2+C_3",
      (v) => v.C_1 + v.C_2 + v.C_3,
    ],
    [three[0], tex`C_{eq}-C_2-C_3`, (v) => v[tex`C_{eq}`] - v.C_2 - v.C_3],
    [three[1]],
    [three[2]],
  ],
);
relation(
  "stored-energy",
  "8.1 10.5",
  "Energy stored in a capacitor",
  "Double the voltage and the energy becomes four times as large.",
  [
    [
      ["U", "Energy (J)", 4.5e-6, undefined, "nonnegative"],
      tex`\frac{1}{2}CV^{2}`,
      (v) => 0.5 * v.C * v.V ** 2,
    ],
    [V, tex`\sqrt{\frac{2U}{C}}`, (v) => Math.sqrt((2 * v.U) / v.C)],
    [
      ["C", "Capacitance (F)", 9e-10, [1e-11, 5e-9, 1e-11]],
      tex`\frac{2U}{V^{2}}`,
      (v) => (2 * v.U) / v.V ** 2,
    ],
  ],
);
relation(
  "energy-from-charge",
  "8.1",
  "Energy from charge",
  "With a fixed charge, a larger capacitor stores less energy.",
  [
    [
      ["U", "Energy (J)", 4.5e-6, undefined, "nonnegative"],
      tex`\frac{Q^{2}}{2C}`,
      (v) => v.Q ** 2 / (2 * v.C),
    ],
    [
      ["Q", "Charge (C)", 9e-8, [0, 5e-7, 1e-9], "nonnegative"],
      tex`\sqrt{2UC}`,
      (v) => Math.sqrt(2 * v.U * v.C),
    ],
    [
      ["C", "Capacitance (F)", 9e-10, [1e-10, 5e-9, 1e-10]],
      tex`\frac{Q^{2}}{2U}`,
      (v) => v.Q ** 2 / (2 * v.U),
    ],
  ],
);
relation(
  "energy-density",
  "8.3",
  "Energy density of a field",
  "The energy lives in the field itself. It grows with the square of the field.",
  [
    [
      ["u", "Energy density (J/m³)", 0.044, undefined, "nonnegative"],
      tex`\frac{1}{2}\varepsilon_0E^{2}`,
      (v) => 0.5 * E0 * v.E ** 2,
    ],
    [E, tex`\sqrt{\frac{2u}{\varepsilon_0}}`, (v) => Math.sqrt((2 * v.u) / E0)],
  ],
);
relation(
  "common-potential",
  "8.4",
  "Common potential",
  "Charge flows until both conductors have the same potential. The value lies between the two first potentials.",
  [
    [
      ["V", "Common potential (V)", 50, undefined, "real"],
      tex`\frac{C_1V_1+C_2V_2}{C_1+C_2}`,
      (v) => (v.C_1 * v.V_1 + v.C_2 * v.V_2) / (v.C_1 + v.C_2),
    ],
    [
      ["V_1", "First potential V₁ (V)", 100, [0, 400, 5], "real"],
      tex`\frac{V(C_1+C_2)-C_2V_2}{C_1}`,
      (v) => (v.V * (v.C_1 + v.C_2) - v.C_2 * v.V_2) / v.C_1,
    ],
    [["C_1", "C₁ (pF)", 900, [50, 2000, 50]]],
    [["C_2", "C₂ (pF)", 900, [50, 2000, 50]]],
    [["V_2", "Second potential V₂ (V)", 0, [0, 400, 5], "real"]],
  ],
  { formula: tex`V_{common}=\frac{C_1V_1+C_2V_2}{C_1+C_2}` },
);
relation(
  "sharing-loss",
  "8.4 10.6",
  "Energy lost when charge is shared",
  "Some energy always turns into heat, unless both potentials were equal at the start.",
  [
    [
      [tex`\Delta U`, "Energy lost (J)", 2.25e-6, undefined, "nonnegative"],
      tex`\frac{1}{2}\cdot\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^{2}`,
      (v) => 0.5 * ((v.C_1 * v.C_2) / (v.C_1 + v.C_2)) * (v.V_1 - v.V_2) ** 2,
    ],
    [["V_1", "First potential V₁ (V)", 100, [0, 400, 5], "real"]],
    [["C_1", "C₁ (F)", 9e-10, [5e-11, 2e-9, 5e-11]]],
    [["C_2", "C₂ (F)", 9e-10, [5e-11, 2e-9, 5e-11]]],
    [["V_2", "Second potential V₂ (V)", 0, [0, 400, 5], "real"]],
  ],
);
ratio(
  "polarisation",
  "9.4 9.5",
  "Polarisation and susceptibility",
  "A stronger field or a larger susceptibility gives more polarisation.",
  ["P", "Polarisation (C/m²)", 4.4e-6, undefined, "nonnegative"],
  [E, [tex`\chi`, "Electric susceptibility", 5, [0, 20, 0.1], "nonnegative"]],
  [],
  {
    scale: E0,
    constant: [tex`\varepsilon_0\,`],
    formula: tex`P=\varepsilon_0\chi E`,
  },
);
relation(
  "dielectric-constant",
  "9.6",
  "Field inside a dielectric",
  "The dielectric makes the field K times weaker.",
  [
    [
      ["E", "Field inside (V/m)", 2e4, undefined, "nonnegative"],
      tex`\frac{E_0}{K}`,
      (v) => v.E_0 / v.K,
    ],
    [
      ["K", "Dielectric constant", 5, [1, 80, 0.5]],
      tex`\frac{E_0}{E}`,
      (v) => v.E_0 / v.E,
    ],
    [
      ["E_0", "Applied field (V/m)", 1e5, [1e4, 5e5, 1e4], "nonnegative"],
      "KE",
      (v) => v.K * v.E,
    ],
  ],
  { formula: tex`K=\frac{E_0}{E}` },
);
relation(
  "susceptibility",
  "9.6",
  "K and susceptibility",
  "Vacuum has χ = 0, so K = 1. Every dielectric has K larger than 1.",
  [
    [["K", "Dielectric constant", 6], tex`1+\chi`, (v) => 1 + v[tex`\chi`]],
    [
      [tex`\chi`, "Electric susceptibility", 5, [0, 20, 0.1], "nonnegative"],
      "K-1",
      (v) => v.K - 1,
    ],
  ],
);
relation(
  "breakdown",
  "9.7",
  "Largest safe voltage",
  "Above this voltage the dielectric breaks down and a spark passes.",
  [
    [
      [tex`V_{max}`, "Largest voltage (V)", 3000],
      tex`E_{max}\,d`,
      (v) => v[tex`E_{max}`] * v.d,
    ],
    [
      ["d", "Thickness (m)", 1e-3, [1e-4, 1e-2, 1e-4]],
      tex`\frac{V_{max}}{E_{max}}`,
      (v) => v[tex`V_{max}`] / v[tex`E_{max}`],
    ],
    [
      [tex`E_{max}`, "Dielectric strength (V/m)", 3e6, [1e6, 1e8, 1e6]],
      tex`\frac{V_{max}}{d}`,
      (v) => v[tex`V_{max}`] / v.d,
    ],
  ],
);
relation(
  "zero-potential",
  "10.1 10.2",
  "Points of zero potential",
  "Between unlike charges there is one zero point. A second one lies beyond the smaller charge (dashed line).",
  [
    [
      ["x", "Zero point between the charges (cm)", 10],
      tex`\frac{q_1\,d}{q_1+|q_2|}`,
      (v) => (v.q_1 * v.d) / (v.q_1 + v[tex`|q_2|`]),
    ],
    [
      ["d", "Distance between the charges (cm)", 16, [1, 50, 1]],
      tex`\frac{x\,(q_1+|q_2|)}{q_1}`,
      (v) => (v.x * (v.q_1 + v[tex`|q_2|`])) / v.q_1,
    ],
    [["q_1", "Positive charge q₁ (10⁻⁸ C)", 5, [3.5, 10, 0.5]]],
    [
      [tex`|q_2|`, "Size of the negative charge (10⁻⁸ C)", 3, [0.5, 3, 0.1]],
      tex`\frac{q_1(d-x)}{x}`,
      (v) => (v.q_1 * (v.d - v.x)) / v.x,
    ],
  ],
  {
    other: (gap, q1, q2) => (q1 * gap) / (q1 - q2),
    legend: "outside point, x = q₁d / (q₁ − |q₂|)",
  },
);

export { experiments, modes };
export const potentialFormulas = widgets();
