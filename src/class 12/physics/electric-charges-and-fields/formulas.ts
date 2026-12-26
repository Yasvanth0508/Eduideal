import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
/** Coulomb's constant, permittivity of free space, basic unit of charge. */
const K = 9e9;
const EPS = 8.854e-12;
const E = 1.6e-19;
const MICRO = 1e-6;
const NANO = 1e-9;
const theta = tex`\theta`;
const sigma = tex`\sigma`;
const rho = tex`\rho`;
const lambda = tex`\lambda`;
const flux = tex`\phi_E`;

const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
const degrees = (radians: number) => (radians * 180) / Math.PI;

ratio(
  "charge-and-current",
  "1.2 1.3",
  "Charge and current",
  "One ampere carries one coulomb in every second.",
  ["Q", "Charge (C)", 10],
  [
    ["t", "Time (s)", 5, [0, 20, 0.1]],
    ["I", "Current (A)", 2, [0, 10, 0.1]],
  ],
  [],
  { formula: tex`Q=I\,t` },
);
ratio(
  "coulomb-and-esu",
  "1.4",
  "Coulomb and stat coulomb",
  "The stat coulomb is tiny. Even one nanocoulomb is 3 stat coulomb.",
  ["Q", "Charge (stat coulomb)", 3],
  [["q", "Charge (nC)", 1, [0, 20, 0.1]]],
  [],
  {
    scale: 3,
    constant: ["3\\,"],
    formula: tex`1\ \text{C}=3\times10^{9}\ \text{stat coulomb}`,
  },
);
ratio(
  "charge-quantisation",
  "3.2",
  "Number of electrons in a charge",
  "Every electron adds one step of 1.6 × 10⁻¹⁹ C. For a charge of 1 μC the steps are far too small to be seen.",
  ["q", "Charge (C)", 1.6e-6],
  [["n", "Number of electrons", 1e13, [0, 5e13, 1e11]]],
  [],
  { scale: E, constant: ["e\\,"], formula: "q=ne" },
);

const first: Quantity = ["q_1", "First charge (μC)", 2, [0.1, 10, 0.1]];
const second: Quantity = ["q_2", "Second charge (μC)", 3, [0.1, 10, 0.1]];
relation(
  "coulombs-law",
  "4.1 4.2 4.3",
  "Coulomb's law",
  "Double the distance and the force is four times smaller. The values are for vacuum, with k = 9 × 10⁹ N m² C⁻².",
  [
    [
      ["F", "Force (N)", 0.6],
      tex`\frac{k\,q_1q_2}{r^2}`,
      (v) => (K * v.q_1 * v.q_2 * MICRO ** 2) / v.r ** 2,
    ],
    [
      ["r", "Distance (m)", 0.3, [0.1, 1.5, 0.01]],
      tex`\sqrt{\frac{k\,q_1q_2}{F}}`,
      (v) => Math.sqrt((K * v.q_1 * v.q_2 * MICRO ** 2) / v.F),
    ],
    [
      first,
      tex`\frac{F\,r^2}{k\,q_2}`,
      (v) => (v.F * v.r ** 2) / (K * v.q_2 * MICRO ** 2),
    ],
    [
      second,
      tex`\frac{F\,r^2}{k\,q_1}`,
      (v) => (v.F * v.r ** 2) / (K * v.q_1 * MICRO ** 2),
    ],
  ],
  { formula: tex`F=\frac{k\,|q_1 q_2|}{r^2}` },
);
ratio(
  "force-in-a-medium",
  "5.1 5.2 5.3",
  "Force in a medium",
  "Water has K = 80. There the force is only one eightieth of the force in vacuum.",
  ["F_m", "Force in the medium (N)", 0.2],
  [["F_0", "Force in vacuum (N)", 16, [0, 40, 0.1]]],
  [["K", "Dielectric constant", 80, [1, 100, 1]]],
  {
    formula: tex`F_m=\frac{F_0}{K}`,
    graph: "Force in the medium vs force in vacuum",
  },
);
ratio(
  "permittivity",
  "5.2",
  "Permittivity of a medium",
  "The permittivity of a medium is K times the permittivity of free space.",
  [tex`\varepsilon`, "Permittivity (C² N⁻¹ m⁻²)", 7.08e-10],
  [["K", "Dielectric constant", 80, [1, 100, 1]]],
  [],
  {
    scale: EPS,
    constant: [tex`\varepsilon_0\,`],
    formula: tex`\varepsilon=K\varepsilon_0`,
  },
);
relation(
  "resultant-force",
  "6.3",
  "Resultant of two forces",
  "In the same direction the forces add up. At 180° only their difference is left.",
  [
    [
      ["F", "Resultant force (N)", 6.08, undefined, "nonnegative"],
      tex`\sqrt{F_1^2+F_2^2+2F_1F_2\cos\theta}`,
      (v) =>
        Math.sqrt(
          Math.max(
            0,
            v.F_1 ** 2 + v.F_2 ** 2 + 2 * v.F_1 * v.F_2 * cos(v[theta]),
          ),
        ),
    ],
    [
      [theta, "Angle between the forces (°)", 60, [0, 180, 1], "nonnegative"],
      tex`\cos^{-1}\left(\frac{F^2-F_1^2-F_2^2}{2F_1F_2}\right)`,
      (v) =>
        degrees(
          Math.acos((v.F ** 2 - v.F_1 ** 2 - v.F_2 ** 2) / (2 * v.F_1 * v.F_2)),
        ),
    ],
    [["F_1", "First force (N)", 3, [0.1, 10, 0.1]]],
    [["F_2", "Second force (N)", 4, [0.1, 10, 0.1]]],
  ],
);
ratio(
  "field-from-force",
  "7.3",
  "Field from the force on a test charge",
  "Twice the test charge feels twice the force. Their ratio, the field, stays the same.",
  ["E", "Electric field (N/C)", 2000],
  [["F", "Force on the test charge (μN)", 4, [0, 20, 0.1]]],
  [["q_0", "Test charge (nC)", 2, [0.1, 10, 0.1]]],
  { scale: 1000, formula: tex`\vec E=\frac{\vec F}{q_0}` },
);

const source: Quantity = ["q", "Source charge (nC)", 5, [0.1, 20, 0.1]];
const distance: Quantity = ["r", "Distance (m)", 0.3, [0.1, 1.5, 0.01]];
const pointField = {
  value: tex`\frac{k\,q}{r^2}`,
  charge: tex`\frac{E\,r^2}{k}`,
  distance: tex`\sqrt{\frac{k\,q}{E}}`,
  E: (v: Record<string, number>) => (K * v.q * NANO) / v.r ** 2,
  q: (v: Record<string, number>) => (v.E * v.r ** 2) / (K * NANO),
  r: (v: Record<string, number>) => Math.sqrt((K * v.q * NANO) / v.E),
};
relation(
  "electric-field",
  "7.4 7.7 10.6",
  "Field of a point charge and distance",
  "Near the charge the curve is steep. Far away it becomes flat, but it never reaches zero.",
  [
    [["E", "Electric field (N/C)", 500], pointField.value, pointField.E],
    [distance, pointField.distance, pointField.r],
    [source, pointField.charge, pointField.q],
  ],
  { formula: tex`E=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}` },
);
relation(
  "field-and-charge",
  "7.7",
  "Field of a point charge and charge",
  "At a fixed distance the graph is a straight line through the origin.",
  [
    [["E", "Electric field (N/C)", 500], pointField.value, pointField.E],
    [source, pointField.charge, pointField.q],
    [distance, pointField.distance, pointField.r],
  ],
  { graph: "Electric field vs source charge" },
);
ratio(
  "linear-charge-density",
  "7.6",
  "Linear charge density",
  "The same charge on a longer wire is spread more thinly.",
  [lambda, "Linear charge density (nC/m)", 4],
  [["q", "Charge (nC)", 8, [0, 40, 0.1]]],
  [["l", "Length of the wire (m)", 2, [0.1, 10, 0.1]]],
);
relation(
  "surface-charge-density",
  "7.6 10.10",
  "Surface charge density of a sphere",
  "The area of a sphere is 4πR². At twice the radius the charge density is four times smaller.",
  [
    [
      [sigma, "Surface charge density (nC/m²)", 63.7],
      tex`\frac{q}{4\pi R^2}`,
      (v) => v.q / (4 * Math.PI * v.R ** 2),
    ],
    [
      ["R", "Radius of the sphere (m)", 0.1, [0.05, 0.5, 0.01]],
      tex`\sqrt{\frac{q}{4\pi\sigma}}`,
      (v) => Math.sqrt(v.q / (4 * Math.PI * v[sigma])),
    ],
    [
      ["q", "Charge (nC)", 8, [0.1, 40, 0.1]],
      tex`4\pi R^2\sigma`,
      (v) => 4 * Math.PI * v.R ** 2 * v[sigma],
    ],
  ],
);
ratio(
  "dipole-moment",
  "9.2",
  "Dipole moment",
  "More charge or a larger distance makes a stronger dipole.",
  ["p", "Dipole moment (nC m)", 50],
  [
    ["2a", "Distance of the charges (mm)", 5, [0, 20, 0.1]],
    ["q", "Charge (μC)", 10, [0.1, 20, 0.1]],
  ],
  [],
  { formula: tex`\vec p=q\times2\vec a` },
);

const moment: Quantity = ["p", "Dipole moment (nC m)", 50, [1, 200, 1]];
const half: Quantity = [
  "a",
  "Half the distance of the charges (cm)",
  1,
  [0.1, 4, 0.1],
];
const place: Quantity = [
  "r",
  "Distance from the centre (cm)",
  15,
  [6, 40, 0.5],
];
const axial = (r: number, p: number, a: number) =>
  (2 * K * p * NANO * (r / 100)) /
  ((r / 100) ** 2 - (a / 100) ** 2) ** 2 /
  1000;
const equatorial = (r: number, p: number, a: number) =>
  (K * p * NANO) / ((r / 100) ** 2 + (a / 100) ** 2) ** 1.5 / 1000;
relation(
  "axial-dipole-field",
  "9.4 9.6",
  "Field on the axis of a dipole",
  "The dashed line is the field on the equatorial line at the same distance. Far away it is exactly half as large.",
  [
    [
      ["E", "Electric field (kN/C)", 270],
      tex`\frac{2kp\,r}{(r^2-a^2)^2}`,
      (v) => axial(v.r, v.p, v.a),
    ],
    [place],
    [
      moment,
      tex`\frac{E\,(r^2-a^2)^2}{2k\,r}`,
      (v) => v.E / axial(v.r, 1, v.a),
    ],
    [half],
  ],
  {
    formula: tex`E_{axial}=\frac{2kp\,r}{(r^2-a^2)^2}`,
    other: (r, p, a) => equatorial(r, p, a),
    legend: "equatorial line",
    graph: "Dipole field vs distance",
  },
);
relation(
  "equatorial-dipole-field",
  "9.5",
  "Field on the equatorial line of a dipole",
  "At twice the distance the field is nearly eight times weaker.",
  [
    [
      ["E", "Electric field (kN/C)", 132],
      tex`\frac{kp}{(r^2+a^2)^{3/2}}`,
      (v) => equatorial(v.r, v.p, v.a),
    ],
    [
      place,
      tex`\sqrt{\left(\frac{kp}{E}\right)^{2/3}-a^2}`,
      (v) =>
        100 *
        Math.sqrt(
          ((K * v.p * NANO) / (v.E * 1000)) ** (2 / 3) - (v.a / 100) ** 2,
        ),
    ],
    [
      moment,
      tex`\frac{E\,(r^2+a^2)^{3/2}}{k}`,
      (v) => v.E / equatorial(v.r, 1, v.a),
    ],
    [half],
  ],
  { formula: tex`E_{eq}=\frac{kp}{(r^2+a^2)^{3/2}}` },
);
relation(
  "dipole-torque",
  "9.7 9.8",
  "Torque on a dipole",
  "The torque is zero at 0° and at 180°. It is largest when the dipole is perpendicular to the field.",
  [
    [
      [tex`\tau`, "Torque (mN m)", 0.5, undefined, "nonnegative"],
      tex`pE\sin\theta`,
      (v) => v.p * v.E * sin(v[theta]) * 1e-3,
    ],
    [
      [theta, "Angle between p and E (°)", 30, [0, 180, 1], "nonnegative"],
      tex`\sin^{-1}\left(\frac{\tau}{pE}\right)`,
      (v) => degrees(Math.asin(v[tex`\tau`] / (v.p * v.E * 1e-3))),
    ],
    [
      moment,
      tex`\frac{\tau}{E\sin\theta}`,
      (v) => v[tex`\tau`] / (v.E * sin(v[theta]) * 1e-3),
    ],
    [
      ["E", "Electric field (kN/C)", 20, [1, 100, 1]],
      tex`\frac{\tau}{p\sin\theta}`,
      (v) => v[tex`\tau`] / (v.p * sin(v[theta]) * 1e-3),
    ],
  ],
);

relation(
  "electric-flux",
  "10.2",
  "Electric flux",
  "The flux is largest when the field is parallel to the area vector. At 90° no line passes through. Above 90° the lines come in from the other side.",
  [
    [
      [flux, "Electric flux (N m²/C)", 100, undefined, "real"],
      tex`EA\cos\theta`,
      (v) => v.E * v.A * cos(v[theta]),
    ],
    [
      [
        theta,
        "Angle between field and area vector (°)",
        60,
        [0, 180, 1],
        "nonnegative",
      ],
      tex`\cos^{-1}\left(\frac{\phi_E}{EA}\right)`,
      (v) => degrees(Math.acos(v[flux] / (v.E * v.A))),
    ],
    [
      ["E", "Electric field (N/C)", 400, [10, 1000, 10]],
      tex`\frac{\phi_E}{A\cos\theta}`,
      (v) => v[flux] / (v.A * cos(v[theta])),
    ],
    [
      ["A", "Area (m²)", 0.5, [0.1, 3, 0.1]],
      tex`\frac{\phi_E}{E\cos\theta}`,
      (v) => v[flux] / (v.E * cos(v[theta])),
    ],
  ],
  { formula: tex`\phi_E=\vec E\cdot\vec A=EA\cos\theta` },
);
relation(
  "gauss-law",
  "10.3 10.4",
  "Gauss's theorem",
  "Only the enclosed charge counts. A negative charge gives a negative flux: the lines go inwards.",
  [
    [
      [flux, "Total flux (N m²/C)", 113, undefined, "real"],
      tex`\frac{q}{\varepsilon_0}`,
      (v) => (v.q * NANO) / EPS,
    ],
    [
      ["q", "Enclosed charge (nC)", 1, [-5, 5, 0.1], "real"],
      tex`\varepsilon_0\,\phi_E`,
      (v) => (v[flux] * EPS) / NANO,
    ],
  ],
  { formula: tex`\phi_E=\oint_S \vec E\cdot d\vec S=\frac{q}{\varepsilon_0}` },
);
ratio(
  "line-charge-field",
  "10.7",
  "Field of a long charged wire",
  "The field falls as 1/r. At twice the distance it is half as strong.",
  ["E", "Electric field (N/C)", 720],
  [[lambda, "Linear charge density (nC/m)", 4, [0.1, 20, 0.1]]],
  [["r", "Distance from the wire (m)", 0.1, [0.05, 1, 0.01]]],
  {
    scale: NANO / (2 * Math.PI * EPS),
    constant: ["", tex`2\pi\varepsilon_0\,`],
    formula: tex`E=\frac{\lambda}{2\pi\varepsilon_0\,r}`,
  },
);
relation(
  "line-charge-graph",
  "10.7",
  "Field of a wire and distance",
  "The dashed line is the field of a point charge which has the same value at 0.2 m. It falls faster, as 1/r².",
  [
    [
      ["E", "Electric field (N/C)", 360],
      tex`\frac{\lambda}{2\pi\varepsilon_0\,r}`,
      (v) => (v[lambda] * NANO) / (2 * Math.PI * EPS * v.r),
    ],
    [
      ["r", "Distance from the wire (m)", 0.2, [0.05, 1, 0.01]],
      tex`\frac{\lambda}{2\pi\varepsilon_0\,E}`,
      (v) => (v[lambda] * NANO) / (2 * Math.PI * EPS * v.E),
    ],
    [[lambda, "Linear charge density (nC/m)", 4, [0.1, 20, 0.1]]],
  ],
  {
    sketch: true,
    other: (r, line) => (line * NANO * 0.2) / (2 * Math.PI * EPS * r * r),
    legend: "point charge, 1/r²",
  },
);
ratio(
  "plane-sheet-field",
  "10.8",
  "Field of a charged sheet",
  "There is no distance in this formula. The field is the same near the sheet and farther away.",
  ["E", "Electric field (N/C)", 565],
  [[sigma, "Surface charge density (nC/m²)", 10, [0, 50, 0.5]]],
  [],
  {
    scale: NANO / (2 * EPS),
    constant: ["", tex`2\varepsilon_0`],
    formula: tex`E=\frac{\sigma}{2\varepsilon_0}`,
  },
);
relation(
  "parallel-sheets",
  "10.9",
  "Field between two charged sheets",
  "Equal densities of the same sign give zero field between the sheets. Set σ₂ to a negative value: the two fields add up.",
  [
    [
      ["E", "Field between the sheets (N/C)", 565, undefined, "real"],
      tex`\frac{\sigma_1-\sigma_2}{2\varepsilon_0}`,
      (v) => ((v[tex`\sigma_1`] - v[tex`\sigma_2`]) * NANO) / (2 * EPS),
    ],
    [
      [tex`\sigma_2`, "Density of sheet 2 (nC/m²)", -5, [-20, 20, 0.5], "real"],
      tex`\sigma_1-2\varepsilon_0E`,
      (v) => v[tex`\sigma_1`] - (2 * EPS * v.E) / NANO,
    ],
    [
      [tex`\sigma_1`, "Density of sheet 1 (nC/m²)", 5, [-20, 20, 0.5], "real"],
      tex`\sigma_2+2\varepsilon_0E`,
      (v) => v[tex`\sigma_2`] + (2 * EPS * v.E) / NANO,
    ],
  ],
);

const ball: Quantity = ["R", "Radius R (cm)", 10, [5, 20, 0.5]];
const load: Quantity = ["q", "Charge (nC)", 8, [1, 20, 0.5]];
const outside = (r: number, q: number) => (K * q * NANO) / (r / 100) ** 2;
relation(
  "shell-field",
  "10.10",
  "Field of a charged shell",
  "Inside the shell there is no field at all. At the surface it jumps to its largest value and then falls as 1/r².",
  [
    [
      ["E", "Electric field (N/C)", 3200, undefined, "nonnegative"],
      tex`\frac{kq}{r^2}\ (r\geq R)`,
      (v) => (v.r < v.R ? 0 : outside(v.r, v.q)),
    ],
    [["r", "Distance from the centre (cm)", 15, [0, 40, 0.2], "nonnegative"]],
    [ball],
    [load],
  ],
  { sketch: true, graph: "Field of a shell vs distance" },
);
relation(
  "solid-sphere-field",
  "10.11",
  "Field of a charged insulating sphere",
  "Inside the sphere the field grows evenly from the centre. Outside it is the same as for a point charge.",
  [
    [
      ["E", "Electric field (N/C)", 3200, undefined, "nonnegative"],
      tex`\frac{kq\,r}{R^3}\ (r\leq R)`,
      (v) => (v.r < v.R ? (outside(v.R, v.q) * v.r) / v.R : outside(v.r, v.q)),
    ],
    [["r", "Distance from the centre (cm)", 15, [0, 40, 0.2], "nonnegative"]],
    [ball],
    [load],
  ],
  { sketch: true, graph: "Field of a solid sphere vs distance" },
);
ratio(
  "field-inside-sphere",
  "10.11",
  "Field inside an insulating sphere",
  "At the centre the field is zero, because the pushes from all sides cancel.",
  ["E", "Electric field (N/C)", 377],
  [
    ["r", "Distance from the centre (cm)", 5, [0, 10, 0.1]],
    [rho, "Volume charge density (nC/m³)", 200, [10, 1000, 10]],
  ],
  [],
  {
    scale: (NANO * 0.01) / (3 * EPS),
    constant: ["", tex`3\varepsilon_0`],
    formula: tex`E=\frac{\rho r}{3\varepsilon_0}`,
  },
);

export { experiments, modes };
export const chargesFormulas = widgets();
