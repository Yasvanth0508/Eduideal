import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
/** Energy of one atomic mass unit in MeV. */
const U = 931.5;
const UNIT = 1.660539e-27;
const LIGHT = 3e8;
const rho = tex`\rho`;
const defect = tex`\Delta m`;

relation(
  "neutron-number",
  "1.1 2.1 2.2 2.4",
  "Number of neutrons",
  "Set the atomic number of an element. Every step of the mass number adds one neutron and gives another isotope.",
  [
    [
      ["N", "Number of neutrons", 118, undefined, "nonnegative"],
      "A-Z",
      (v) => v.A - v.Z,
    ],
    [
      ["A", "Mass number", 197, [92, 240, 1], "nonnegative"],
      "Z+N",
      (v) => v.Z + v.N,
    ],
    [
      ["Z", "Atomic number", 79, [1, 92, 1], "nonnegative"],
      "A-N",
      (v) => v.A - v.N,
    ],
  ],
);
relation(
  "average-atomic-mass",
  "2.1",
  "Average atomic mass",
  "The average lies nearer to the isotope that is more common. The values are those of chlorine.",
  [
    [
      ["M", "Average atomic mass (u)", 35.472],
      tex`\frac{p\,m_1+(100-p)\,m_2}{100}`,
      (v) => (v.p * v.m_1 + (100 - v.p) * v.m_2) / 100,
    ],
    [
      ["p", "Share of the first isotope (%)", 75.4, [0, 100, 0.1], "percent"],
      tex`100\,\frac{m_2-M}{m_2-m_1}`,
      (v) => (100 * (v.m_2 - v.M)) / (v.m_2 - v.m_1),
    ],
    [["m_1", "Mass of the first isotope (u)", 34.98, [30, 40, 0.01]]],
    [["m_2", "Mass of the second isotope (u)", 36.98, [30, 40, 0.01]]],
  ],
  { zoom: true },
);
ratio(
  "mass-in-kilograms",
  "3.1",
  "From u to kilograms",
  "Even the heaviest atoms have a mass of less than one trillion-trillionth of a kilogram.",
  ["m", "Mass (kg)", 1.992647e-26],
  [["M", "Mass (u)", 12, [1, 240, 0.01]]],
  [],
  { scale: UNIT, constant: [tex`1.6605\times10^{-27}\,`] },
);

const constant: Quantity = ["R_0", "Constant R₀ (fm)", 1.2, [1, 1.4, 0.01]];
const nucleons: Quantity = ["A", "Mass number", 197, [1, 240, 1]];
relation(
  "nuclear-radius",
  "3.2",
  "Radius of a nucleus",
  "The curve gets flatter and flatter. A nucleus with 8 times more nucleons is only 2 times larger.",
  [
    [["R", "Radius (fm)", 6.98], "R_0A^{1/3}", (v) => v.R_0 * Math.cbrt(v.A)],
    [nucleons, tex`\left(\frac{R}{R_0}\right)^{3}`, (v) => (v.R / v.R_0) ** 3],
    [constant, tex`\frac{R}{A^{1/3}}`, (v) => v.R / Math.cbrt(v.A)],
  ],
  { formula: tex`R=R_0\,A^{1/3}` },
);
relation(
  "nuclear-volume",
  "3.2",
  "Volume of a nucleus",
  "The volume is a straight line through zero. Every nucleon adds the same volume, like a drop of water that grows.",
  [
    [
      ["V", "Volume (fm³)", 1426],
      tex`\frac{4}{3}\pi R_0^{3}A`,
      (v) => (4 / 3) * Math.PI * v.R_0 ** 3 * v.A,
    ],
    [
      nucleons,
      tex`\frac{3V}{4\pi R_0^{3}}`,
      (v) => (3 * v.V) / (4 * Math.PI * v.R_0 ** 3),
    ],
    [
      constant,
      tex`\left(\frac{3V}{4\pi A}\right)^{1/3}`,
      (v) => Math.cbrt((3 * v.V) / (4 * Math.PI * v.A)),
    ],
  ],
);
relation(
  "radius-ratio",
  "3.2",
  "Compare two nuclei",
  "Gold (197) and silver (107) differ a lot in mass, but their radii are nearly equal.",
  [
    [
      ["R_1/R_2", "Ratio of the radii", 1.226],
      tex`\left(\frac{A_1}{A_2}\right)^{1/3}`,
      (v) => Math.cbrt(v.A_1 / v.A_2),
    ],
    [
      ["A_1", "Mass number of the first nucleus", 197, [1, 240, 1]],
      tex`A_2\left(\frac{R_1}{R_2}\right)^{3}`,
      (v) => v.A_2 * v["R_1/R_2"] ** 3,
    ],
    [
      ["A_2", "Mass number of the second nucleus", 107, [1, 240, 1]],
      tex`A_1\left(\frac{R_2}{R_1}\right)^{3}`,
      (v) => v.A_1 / v["R_1/R_2"] ** 3,
    ],
  ],
  { graph: "Ratio of the radii vs first mass number" },
);
relation(
  "nuclear-density",
  "4.1",
  "Nuclear density",
  "Change the mass number: the line stays flat. All nuclei have the same density, and only R₀ and the nucleon mass count.",
  [
    [
      [rho, "Nuclear density (kg/m³)", 2.3e17],
      tex`\frac{3m}{4\pi R_0^{3}}`,
      (v) => (3 * v.m) / (4 * Math.PI * (v.R_0 * 1e-15) ** 3),
    ],
    [["A", "Mass number", 56, [1, 240, 1]]],
    [
      [
        "m",
        "Average mass of a nucleon (kg)",
        1.67e-27,
        [1.5e-27, 1.8e-27, 1e-29],
      ],
      tex`\frac{4}{3}\pi R_0^{3}\rho`,
      (v) => (4 / 3) * Math.PI * (v.R_0 * 1e-15) ** 3 * v[rho],
    ],
    [
      constant,
      tex`\left(\frac{3m}{4\pi\rho}\right)^{1/3}`,
      (v) => 1e15 * Math.cbrt((3 * v.m) / (4 * Math.PI * v[rho])),
    ],
  ],
  {
    graph: "Nuclear density vs mass number",
    formula: tex`\rho=\frac{3m}{4\pi R_0^{3}}`,
  },
);
relation(
  "stability-line",
  "4.2 5.1",
  "Valley of stability",
  "The curve is the middle of the valley of stability. The dashed line is N = Z. Beyond calcium (Z = 20) the two lines separate, because heavy nuclei need extra neutrons.",
  [
    [
      ["N", "Number of neutrons (N)", 126],
      "Z+0.0064Z^{2}",
      (v) => v.Z + 0.0064 * v.Z ** 2,
    ],
    [
      ["Z", "Number of protons (Z)", 82, [0, 92, 1]],
      tex`\frac{\sqrt{1+0.0256N}-1}{0.0128}`,
      (v) => (Math.sqrt(1 + 0.0256 * v.N) - 1) / 0.0128,
    ],
  ],
  {
    graph: "Neutrons vs protons of stable nuclei",
    sketch: true,
    other: (z) => z,
    legend: "N = Z",
  },
);
relation(
  "mass-energy",
  "5.2 5.3",
  "Mass and energy",
  "The speed of light is so large that even one gram gives an enormous energy.",
  [
    [["E", "Energy (J)", 9e13], "mc^{2}", (v) => v.m * v.c ** 2],
    [
      ["m", "Mass (kg)", 1e-3, [1e-4, 1e-2, 1e-4]],
      tex`\frac{E}{c^{2}}`,
      (v) => v.E / v.c ** 2,
    ],
    [
      ["c", "Speed of light (m/s)", LIGHT, [2.9e8, 3e8, 1e6]],
      tex`\sqrt{\frac{E}{m}}`,
      (v) => Math.sqrt(v.E / v.m),
    ],
  ],
  { graph: "Energy vs mass" },
);
ratio(
  "binding-per-nucleon",
  "6.1",
  "Binding energy per nucleon",
  "Share the binding energy among all nucleons. The more each one gets, the more stable the nucleus.",
  ["E_{bn}", "Binding energy per nucleon (MeV)", 7.97],
  [["E_b", "Binding energy (MeV)", 127.5, [10, 1900, 0.5]]],
  [["A", "Mass number", 16, [2, 240, 1]]],
);

/** Protons of the most stable nucleus with mass number A. */
const stable = (a: number) => a / (1.98 + 0.0155 * a ** (2 / 3));
relation(
  "binding-curve",
  "6.2",
  "Binding energy curve",
  "The curve climbs to iron and then falls slowly. Move the repulsion slider to zero: without repulsion of the protons heavy nuclei would be the most stable.",
  [
    [
      ["E_{bn}", "Binding energy per nucleon (MeV)", 8.7, undefined, "real"],
      tex`15.75-\frac{17.8}{A^{1/3}}-\frac{a_CZ^{2}}{A^{4/3}}-\frac{23.7(A-2Z)^{2}}{A^{2}}`,
      (v) => {
        const z = stable(v.A);
        return (
          15.75 -
          17.8 / Math.cbrt(v.A) -
          (v.a_C * z * z) / v.A ** (4 / 3) -
          (23.7 * (v.A - 2 * z) ** 2) / v.A ** 2
        );
      },
    ],
    [["A", "Mass number", 56, [4, 250, 1]]],
    [["a_C", "Repulsion of the protons (MeV)", 0.711, [0, 1.5, 0.001]]],
  ],
  { graph: "Binding energy per nucleon vs mass number", sketch: true },
);
relation(
  "mass-defect",
  "7.1",
  "Mass defect",
  "The lighter the finished nucleus, the more mass has been changed into binding energy. The values are those of oxygen-16.",
  [
    [
      [defect, "Mass defect (u)", 0.13691, undefined, "real"],
      "[Zm_p+(A-Z)m_n]-M",
      (v) => v.Z * 1.00727 + (v.A - v.Z) * 1.00866 - v.M,
    ],
    [
      ["M", "Measured mass of the nucleus (u)", 15.99053, [15.9, 16.12, 0.001]],
      tex`[Zm_p+(A-Z)m_n]-\Delta m`,
      (v) => v.Z * 1.00727 + (v.A - v.Z) * 1.00866 - v[defect],
    ],
    [["Z", "Atomic number", 8, [8, 9, 1]]],
    [["A", "Mass number", 16, [16, 17, 1]]],
  ],
  {
    graph: "Mass defect vs measured mass",
    formula: tex`\Delta m=[Zm_p+(A-Z)m_n]-M`,
  },
);
ratio(
  "binding-energy",
  "7.1",
  "Binding energy",
  "A mass defect of only 0.1 u already gives more than 90 MeV.",
  ["E_b", "Binding energy (MeV)", 127.5],
  [[defect, "Mass defect (u)", 0.13691, [0.001, 2, 0.001]]],
  [],
  {
    scale: U,
    constant: [tex`931.5\,`],
    formula: tex`E_b=\Delta m\times931.5\ \text{MeV}`,
  },
);
relation(
  "nucleon-potential",
  "7.2 7.3",
  "Potential energy of two nucleons",
  "The lowest point is at r₀. To the right of it the nucleons attract each other, to the left they repel each other strongly.",
  [
    [
      ["V", "Potential energy (MeV)", -99, undefined, "real"],
      tex`V_0\left[e^{-4(r-r_0)}-2e^{-2(r-r_0)}\right]`,
      (v) =>
        v.V_0 *
        (Math.exp(-4 * (v.r - v.r_0)) - 2 * Math.exp(-2 * (v.r - v.r_0))),
    ],
    [["r", "Distance of the nucleons (fm)", 0.85, [0.4, 3, 0.01]]],
    [["r_0", "Distance of the lowest point (fm)", 0.8, [0.7, 1, 0.01]]],
    [["V_0", "Depth of the well (MeV)", 100, [50, 120, 1]]],
  ],
  { graph: "Potential energy vs distance", sketch: true },
);
ratio(
  "energy-from-fuel",
  "8.1 9.1",
  "Energy from 1 kg of fuel",
  "Uranium-235 gives about 200 MeV for 235 u. Now set 17.6 MeV and 5 u for the fusion of deuterium and tritium: one kilogram gives four times more.",
  ["E", "Energy from 1 kg (J)", 8.2e13],
  [["Q", "Energy of one reaction (MeV)", 200, [1, 220, 0.1]]],
  [["M", "Mass of the fuel in one reaction (u)", 235, [2, 240, 1]]],
  {
    scale: 6.022e26 * 1.602e-13,
    constant: [tex`9.65\times10^{13}\,`],
    graph: "Energy from 1 kg vs energy of one reaction",
  },
);
relation(
  "q-value",
  "8.2",
  "Q-value from the masses",
  "If the masses after the reaction are smaller, the reaction releases energy. The values are those of the fusion of deuterium and tritium.",
  [
    [
      ["Q", "Energy released (MeV)", 17.59, undefined, "real"],
      "(m_i-m_f)\\times931.5",
      (v) => (v.m_i - v.m_f) * U,
    ],
    [
      ["m_i", "Total mass before (u)", 5.030151, [5, 5.06, 0.0001]],
      tex`m_f+\frac{Q}{931.5}`,
      (v) => v.m_f + v.Q / U,
    ],
    [
      ["m_f", "Total mass after (u)", 5.011268, [5, 5.06, 0.0001]],
      tex`m_i-\frac{Q}{931.5}`,
      (v) => v.m_i - v.Q / U,
    ],
  ],
  { graph: "Energy released vs mass before the reaction" },
);
relation(
  "fission-energy",
  "8.2 6.2",
  "Energy from the binding curve",
  "Every nucleon gains a little less than 1 MeV. But there are about 240 of them.",
  [
    [
      ["Q", "Energy released (MeV)", 216, undefined, "real"],
      "A(E_2-E_1)",
      (v) => v.A * (v.E_2 - v.E_1),
    ],
    [
      ["E_2", "Binding energy per nucleon after (MeV)", 8.5, [7, 8.8, 0.01]],
      tex`E_1+\frac{Q}{A}`,
      (v) => v.E_1 + v.Q / v.A,
    ],
    [
      ["E_1", "Binding energy per nucleon before (MeV)", 7.6, [7, 8.8, 0.01]],
      tex`E_2-\frac{Q}{A}`,
      (v) => v.E_2 - v.Q / v.A,
    ],
    [
      ["A", "Mass number", 240, [2, 250, 1]],
      tex`\frac{Q}{E_2-E_1}`,
      (v) => v.Q / (v.E_2 - v.E_1),
    ],
  ],
  { graph: "Energy released vs binding energy after" },
);
ratio(
  "coulomb-barrier",
  "8.1 8.3",
  "Barrier between two nuclei",
  "Two deuterons that touch each other (4 fm) have a potential energy of 0.36 MeV. Nuclei with more protons repel each other more strongly.",
  ["U", "Height of the barrier (MeV)", 0.36],
  [
    ["Z_1", "Protons of the first nucleus", 1, [1, 10, 1]],
    ["Z_2", "Protons of the second nucleus", 1, [1, 10, 1]],
  ],
  [["d", "Distance of the centres (fm)", 4, [2, 12, 0.1]]],
  {
    scale: 1.44,
    constant: [tex`1.44\,`],
    graph: "Barrier height vs number of protons",
  },
);
ratio(
  "fusion-temperature",
  "8.3 10.3",
  "Temperature for fusion",
  "An average energy of 400 keV would need about 3 × 10⁹ K. In the sun it is cooler, so only the very fastest protons fuse.",
  ["T", "Temperature (K)", 3.09e9],
  [["K", "Average kinetic energy (keV)", 400, [1, 500, 1]]],
  [],
  {
    scale: (2 * 1.602e-16) / (3 * 1.381e-23),
    constant: ["2", "3k\\,"],
    formula: tex`T=\frac{2K}{3k}`,
  },
);
relation(
  "chain-growth",
  "9.2",
  "Growth of a chain reaction",
  "Each fission causes k new ones. With k = 1 the line stays flat: a reactor. With k = 2 it explodes: a bomb. Below 1 the reaction dies out.",
  [
    [["n", "Fissions in this generation", 1024], "k^{g}", (v) => v.k ** v.g],
    [
      ["g", "Generation", 10, [0, 20, 1], "nonnegative"],
      tex`\frac{\ln n}{\ln k}`,
      (v) => Math.log(v.n) / Math.log(v.k),
    ],
    [
      ["k", "New fissions caused by each fission", 2, [0.5, 2.5, 0.05]],
      "n^{1/g}",
      (v) => v.n ** (1 / v.g),
    ],
  ],
  { graph: "Number of fissions vs generation" },
);
ratio(
  "reactor-power",
  "9.3 10.1 10.2",
  "Power of a reactor",
  "A large reactor splits about 100 million million million nuclei in every second. Control rods change this number.",
  ["P", "Heat power (MW)", 3204],
  [
    ["n", "Fissions per second", 1e20, [1e18, 2e20, 1e18]],
    ["Q", "Energy of one fission (MeV)", 200, [150, 220, 1]],
  ],
  [],
  {
    scale: 1.602e-19,
    constant: [tex`1.602\times10^{-19}\,`],
    formula: tex`P=\frac{\text{energy}}{\text{time}}=1.602\times10^{-19}\,n\,Q`,
  },
);

export { experiments, modes };
export const nucleiFormulas = widgets();
