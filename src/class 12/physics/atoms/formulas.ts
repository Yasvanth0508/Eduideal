import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const theta = tex`\theta`;
const lambda = tex`\lambda`;
const rad = Math.PI / 180;
/** e² / 4πε₀ in MeV fm, which is the same number in eV nm. */
const COULOMB = 1.44;
/** e² / 4πε₀ in eV Å. */
const PULL = 14.4;
/** 1 / R in nanometres. */
const RYDBERG = 1e9 / 1.097e7;

const protons: Quantity = ["Z", "Atomic number", 79, [1, 92, 1]];
const energy: Quantity = [
  "E",
  "Energy of the α-particle (MeV)",
  7.7,
  [1, 10, 0.1],
];
const small: Quantity = ["Z", "Atomic number (one electron)", 1, [1, 4, 1]];
const shell: Quantity = ["n", "Principal quantum number", 1, [1, 7, 1]];

ratio(
  "atom-and-nucleus",
  "1.1 3.1",
  "Atom and nucleus",
  "The atom is about 10 000 to 100 000 times larger than its nucleus. If the nucleus were a pea, the atom would be as large as a stadium.",
  ["N", "Size of the atom ÷ size of the nucleus", 1e4],
  [["D", "Diameter of the atom (m)", 1e-10, [5e-11, 5e-10, 1e-11]]],
  [["d", "Diameter of the nucleus (m)", 1e-14, [2e-15, 2e-14, 1e-15]]],
);
relation(
  "scattered-particles",
  "2.3",
  "Scattered particles and angle",
  "Every step on the vertical axis means ten times more particles. The number falls steeply with the angle, but it never becomes zero.",
  [
    [
      [
        tex`\log_{10}N`,
        "Scattered particles as a power of ten",
        1.9,
        undefined,
        "real",
      ],
      tex`\log_{10}\frac{N_{180}}{\sin^{4}(\theta/2)}`,
      (v) => Math.log10(v[tex`N_{180}`] / Math.sin((v[theta] * rad) / 2) ** 4),
    ],
    [[theta, "Scattering angle (°)", 90, [10, 180, 1]]],
    [[tex`N_{180}`, "Particles that come straight back", 20, [5, 50, 1]]],
  ],
  { graph: "Number of scattered particles vs scattering angle", sketch: true },
);
relation(
  "falling-electron-frequency",
  "3.2",
  "Light of a falling electron",
  "By classical theory the frequency of the light is the frequency of revolution. It rises without a break while the orbit shrinks, so the spectrum would be continuous.",
  [
    [
      [tex`\nu`, "Frequency of the light (10¹⁵ Hz)", 6.58],
      tex`\frac{e}{2\pi\sqrt{4\pi\varepsilon_0\,m\,r^{3}}}`,
      (v) => 2.533 / v.r ** 1.5,
    ],
    [
      ["r", "Radius of the path (Å)", 0.529, [0.1, 2, 0.01]],
      tex`\left(\frac{e^{2}}{16\pi^{3}\varepsilon_0\,m\,\nu^{2}}\right)^{1/3}`,
      (v) => (2.533 / v[tex`\nu`]) ** (2 / 3),
    ],
  ],
  { sketch: true },
);

relation(
  "closest-approach",
  "4.1",
  "Distance of closest approach",
  "Twice the energy brings the α-particle twice as close. With 7.7 MeV it stops about 30 fm in front of a gold nucleus.",
  [
    [
      ["r_0", "Distance of closest approach (fm)", 29.5],
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{2Ze^{2}}{E}`,
      (v) => (2 * COULOMB * v.Z) / v.E,
    ],
    [
      energy,
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{2Ze^{2}}{r_0}`,
      (v) => (2 * COULOMB * v.Z) / v.r_0,
    ],
    [
      protons,
      tex`\frac{4\pi\varepsilon_0\,E\,r_0}{2e^{2}}`,
      (v) => (v.E * v.r_0) / (2 * COULOMB),
    ],
  ],
  { graph: "Distance of closest approach vs energy" },
);
relation(
  "impact-parameter",
  "4.2",
  "Impact parameter",
  "A large scattering angle needs a very small impact parameter. For a head-on collision b is zero.",
  [
    [
      ["b", "Impact parameter (fm)", 14.8, undefined, "nonnegative"],
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{Ze^{2}\cot(\theta/2)}{E}`,
      (v) => (COULOMB * v.Z) / (v.E * Math.tan((v[theta] * rad) / 2)),
    ],
    [
      [theta, "Scattering angle (°)", 90, [5, 180, 1]],
      tex`2\cot^{-1}\!\left(\frac{4\pi\varepsilon_0\,bE}{Ze^{2}}\right)`,
      (v) => (2 * Math.atan((COULOMB * v.Z) / (v.b * v.E))) / rad,
    ],
    [
      energy,
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{Ze^{2}\cot(\theta/2)}{b}`,
      (v) => (COULOMB * v.Z) / (v.b * Math.tan((v[theta] * rad) / 2)),
    ],
    [
      protons,
      tex`\frac{4\pi\varepsilon_0\,bE\tan(\theta/2)}{e^{2}}`,
      (v) => (v.b * v.E * Math.tan((v[theta] * rad) / 2)) / COULOMB,
    ],
  ],
  {
    formula: tex`b=\frac{1}{4\pi\varepsilon_0}\,\frac{Ze^{2}\cot(\theta/2)}{\frac{1}{2}mv^{2}}`,
  },
);
relation(
  "scattering-angle",
  "4.3",
  "Scattering angle",
  "Move the particle away from the central line. The angle falls from 180° towards 0°.",
  [
    [
      [theta, "Scattering angle (°)", 111.8, undefined, "nonnegative"],
      tex`2\cot^{-1}\!\left(\frac{4\pi\varepsilon_0\,bE}{Ze^{2}}\right)`,
      (v) => (2 * Math.atan2(COULOMB * v.Z, v.b * v.E)) / rad,
    ],
    [
      ["b", "Impact parameter (fm)", 10, [0, 200, 1], "nonnegative"],
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{Ze^{2}\cot(\theta/2)}{E}`,
      (v) => (COULOMB * v.Z) / (v.E * Math.tan((v[theta] * rad) / 2)),
    ],
    [energy],
    [protons],
  ],
);

const orbit: Quantity = ["r", "Radius of the orbit (Å)", 0.529, [0.2, 5, 0.01]];
relation(
  "orbit-force",
  "5.1 5.2",
  "Force on the electron",
  "The nucleus pulls the electron. This force bends its path into a circle. Twice the distance gives only one quarter of the force.",
  [
    [
      ["F", "Force on the electron (N)", 8.24e-8],
      tex`\frac{1}{4\pi\varepsilon_0}\,\frac{e^{2}}{r^{2}}`,
      (v) => 2.307e-8 / v.r ** 2,
    ],
    [
      orbit,
      tex`\sqrt{\frac{1}{4\pi\varepsilon_0}\,\frac{e^{2}}{F}}`,
      (v) => Math.sqrt(2.307e-8 / v.F),
    ],
  ],
);
relation(
  "orbit-and-velocity",
  "5.3",
  "Orbit radius and velocity",
  "A fast electron needs a stronger pull, so its orbit is smaller.",
  [
    [
      ["r", "Radius of the orbit (Å)", 0.529],
      tex`\frac{e^{2}}{4\pi\varepsilon_0\,mv^{2}}`,
      (v) => 2.533 / v.v ** 2,
    ],
    [
      ["v", "Velocity of the electron (10⁶ m/s)", 2.188, [0.5, 3, 0.01]],
      tex`\frac{e}{\sqrt{4\pi\varepsilon_0\,mr}}`,
      (v) => Math.sqrt(2.533 / v.r),
    ],
  ],
);
relation(
  "orbit-kinetic-energy",
  "5.4",
  "Kinetic energy in an orbit",
  "The electron is fastest near the nucleus. In the smallest orbit of hydrogen K = 13.6 eV.",
  [
    [
      ["K", "Kinetic energy (eV)", 13.6],
      tex`\frac{e^{2}}{8\pi\varepsilon_0\,r}`,
      (v) => PULL / 2 / v.r,
    ],
    [orbit, tex`\frac{e^{2}}{8\pi\varepsilon_0\,K}`, (v) => PULL / 2 / v.K],
  ],
);
relation(
  "orbit-potential-energy",
  "5.5",
  "Potential energy in an orbit",
  "It is zero very far away and becomes more and more negative near the nucleus.",
  [
    [
      ["U", "Potential energy (eV)", -27.2, undefined, "real"],
      tex`-\frac{e^{2}}{4\pi\varepsilon_0\,r}`,
      (v) => -PULL / v.r,
    ],
    [orbit, tex`-\frac{e^{2}}{4\pi\varepsilon_0\,U}`, (v) => -PULL / v.U],
  ],
);
relation(
  "orbit-total-energy",
  "5.6",
  "Total energy in an orbit",
  "The total energy is always negative, so the electron is bound. The dashed line is the kinetic energy.",
  [
    [
      ["E", "Total energy (eV)", -13.6, undefined, "real"],
      tex`-\frac{e^{2}}{8\pi\varepsilon_0\,r}`,
      (v) => -PULL / 2 / v.r,
    ],
    [orbit, tex`-\frac{e^{2}}{8\pi\varepsilon_0\,E}`, (v) => -PULL / 2 / v.E],
  ],
  { other: (r) => PULL / 2 / r, legend: "kinetic energy" },
);

ratio(
  "angular-momentum",
  "6.1",
  "Angular momentum of the electron",
  "Only whole steps are allowed. Every step adds the same amount h/2π.",
  ["L", "Angular momentum (10⁻³⁴ J s)", 1.055],
  [shell],
  [],
  {
    scale: 1.0546,
    constant: ["h", "2\\pi "],
    formula: tex`mvr=\frac{nh}{2\pi}`,
  },
);
relation(
  "photon-energy",
  "6.1 7.4",
  "Photon of a quantum jump",
  "The photon carries exactly the difference of the two energies.",
  [
    [
      [tex`\nu`, "Frequency of the light (10¹⁴ Hz)", 4.57],
      tex`\frac{E_2-E_1}{h}`,
      (v) => (v.E_2 - v.E_1) * 2.418,
    ],
    [
      ["E_2", "Energy of the upper level (eV)", -1.51, [-3.3, 0, 0.01], "real"],
      tex`E_1+h\nu`,
      (v) => v.E_1 + v[tex`\nu`] / 2.418,
    ],
    [
      [
        "E_1",
        "Energy of the lower level (eV)",
        -3.4,
        [-13.6, -3.4, 0.1],
        "real",
      ],
      tex`E_2-h\nu`,
      (v) => v.E_2 - v[tex`\nu`] / 2.418,
    ],
  ],
  { formula: tex`E_2-E_1=h\nu` },
);
relation(
  "bohr-radius",
  "6.2",
  "Radius of the Bohr orbit",
  "The radius grows with the square of n: 1, 4, 9, 16 … A larger nuclear charge pulls all orbits inwards.",
  [
    [
      ["r", "Radius of the orbit (Å)", 0.529],
      tex`0.529\times\frac{n^{2}}{Z}`,
      (v) => (0.529 * v.n ** 2) / v.Z,
    ],
    [
      shell,
      tex`\sqrt{\frac{rZ}{0.529}}`,
      (v) => Math.sqrt((v.r * v.Z) / 0.529),
    ],
    [small, tex`0.529\times\frac{n^{2}}{r}`, (v) => (0.529 * v.n ** 2) / v.r],
  ],
  { formula: tex`r=0.529\times\frac{n^{2}}{Z}\ \text{Å}` },
);
relation(
  "electron-wave",
  "6.3",
  "Electron wave in an orbit",
  "The circumference holds n whole waves. In the first orbit the wavelength is as long as the whole circumference.",
  [
    [
      [lambda, "Wavelength of the electron (Å)", 3.32],
      tex`\frac{2\pi r}{n}`,
      (v) => (2 * Math.PI * v.r) / v.n,
    ],
    [
      ["r", "Radius of the orbit (Å)", 0.529, [0.1, 15, 0.1]],
      tex`\frac{n\lambda}{2\pi}`,
      (v) => (v.n * v[lambda]) / (2 * Math.PI),
    ],
    [
      ["n", "Number of waves in the orbit", 1, [1, 7, 1]],
      tex`\frac{2\pi r}{\lambda}`,
      (v) => (2 * Math.PI * v.r) / v[lambda],
    ],
  ],
  { formula: tex`2\pi r=n\lambda` },
);
relation(
  "bohr-velocity",
  "7.1",
  "Velocity in a Bohr orbit",
  "The electron is fastest in the first orbit of hydrogen: about 2200 km in one second, less than one hundredth of the speed of light.",
  [
    [
      ["v", "Velocity of the electron (10⁶ m/s)", 2.188],
      tex`2.188\times\frac{Z}{n}`,
      (v) => (2.188 * v.Z) / v.n,
    ],
    [shell, tex`2.188\times\frac{Z}{v}`, (v) => (2.188 * v.Z) / v.v],
    [small, tex`\frac{vn}{2.188}`, (v) => (v.v * v.n) / 2.188],
  ],
  { formula: tex`v=2.188\times10^{6}\times\frac{Z}{n}\ \text{m/s}` },
);
relation(
  "bohr-energy",
  "7.2 7.3 10.1",
  "Energy in the nth orbit",
  "The energy rises towards zero as n grows. At zero the electron is free.",
  [
    [
      ["E_n", "Energy of the electron (eV)", -13.6, undefined, "real"],
      tex`-13.6\times\frac{Z^{2}}{n^{2}}`,
      (v) => (-13.6 * v.Z ** 2) / v.n ** 2,
    ],
    [
      shell,
      tex`Z\sqrt{\frac{13.6}{-E_n}}`,
      (v) => v.Z * Math.sqrt(13.6 / -v.E_n),
    ],
    [
      small,
      tex`n\sqrt{\frac{-E_n}{13.6}}`,
      (v) => v.n * Math.sqrt(-v.E_n / 13.6),
    ],
  ],
  { formula: tex`E_n=-13.6\times\frac{Z^{2}}{n^{2}}\ \text{eV/atom}` },
);
relation(
  "excitation-energy",
  "7.4",
  "Excitation energy from the ground state",
  "10.2 eV lifts the electron to n = 2. The curve never passes 13.6 eV, the ionisation energy of hydrogen.",
  [
    [
      [tex`\Delta E`, "Excitation energy (eV)", 10.2, undefined, "nonnegative"],
      tex`13.6\,Z^{2}\left(1-\frac{1}{n^{2}}\right)`,
      (v) => 13.6 * v.Z ** 2 * (1 - 1 / v.n ** 2),
    ],
    [
      ["n", "Upper level", 2, [1, 10, 1]],
      tex`\frac{1}{\sqrt{1-\frac{\Delta E}{13.6\,Z^{2}}}}`,
      (v) => 1 / Math.sqrt(1 - v[tex`\Delta E`] / (13.6 * v.Z ** 2)),
    ],
    [small],
  ],
);
relation(
  "energy-partners",
  "7.5",
  "Total, potential and kinetic energy",
  "The total energy is half the potential energy. With the opposite sign it is the kinetic energy, shown as a dashed line.",
  [
    [
      [tex`\text{T.E.}`, "Total energy (eV)", -13.6, undefined, "real"],
      tex`\frac{\text{P.E.}}{2}`,
      (v) => v[tex`\text{P.E.}`] / 2,
    ],
    [
      [
        tex`\text{P.E.}`,
        "Potential energy (eV)",
        -27.2,
        [-54.4, 0, 0.4],
        "real",
      ],
      tex`2\times\text{T.E.}`,
      (v) => 2 * v[tex`\text{T.E.}`],
    ],
  ],
  {
    formula: tex`\text{T.E.}=\frac{\text{P.E.}}{2}=-\text{K.E.}`,
    other: (potential) => -potential / 2,
    legend: "kinetic energy",
  },
);

relation(
  "wave-number",
  "8.2",
  "Wavelength of a spectral line",
  "A jump from a higher level gives more energy, so the wavelength is shorter. The curve ends at the series limit.",
  [
    [
      [lambda, "Wavelength (nm)", 410.2],
      tex`\frac{1}{R\left[\frac{1}{n_1^{2}}-\frac{1}{n_2^{2}}\right]}`,
      (v) => RYDBERG / (1 / v.n_1 ** 2 - 1 / v.n_2 ** 2),
    ],
    [
      ["n_2", "Initial shell", 6, [6, 20, 1]],
      tex`\frac{1}{\sqrt{\frac{1}{n_1^{2}}-\frac{1}{R\lambda}}}`,
      (v) => 1 / Math.sqrt(1 / v.n_1 ** 2 - RYDBERG / v[lambda]),
    ],
    [
      ["n_1", "Final shell", 2, [1, 5, 1]],
      tex`\frac{1}{\sqrt{\frac{1}{n_2^{2}}+\frac{1}{R\lambda}}}`,
      (v) => 1 / Math.sqrt(1 / v.n_2 ** 2 + RYDBERG / v[lambda]),
    ],
  ],
  {
    zoom: true,
    formula: tex`\bar{\nu}=\frac{1}{\lambda}=R\left[\frac{1}{n_1^{2}}-\frac{1}{n_2^{2}}\right]`,
  },
);

/** The five series differ only in the final level. */
const series: [slug: string, name: string, level: number, observe: string][] = [
  [
    "lyman-series",
    "Lyman",
    1,
    "All lines lie between 122 nm and 91 nm, in the ultraviolet.",
  ],
  [
    "balmer-series",
    "Balmer",
    2,
    "The first line, 656 nm, is red. With larger n the lines become blue-green and violet and crowd together at 365 nm.",
  ],
  [
    "paschen-series",
    "Paschen",
    3,
    "All lines lie between 1875 nm and 820 nm, in the infrared.",
  ],
  [
    "brackett-series",
    "Brackett",
    4,
    "All lines lie between 4051 nm and 1458 nm, in the infrared.",
  ],
  [
    "pfund-series",
    "Pfund",
    5,
    "All lines lie between 7458 nm and 2279 nm, in the infrared.",
  ],
];
for (const [slug, name, level, observe] of series) {
  const end = level === 2 ? tex`\frac{1}{4}` : tex`\frac{1}{${level}^{2}}`;
  relation(
    slug,
    `9.${level} 9.6`,
    `${name} series`,
    observe,
    [
      [
        [
          lambda,
          "Wavelength (nm)",
          RYDBERG / (level ** -2 - (level + 1) ** -2),
        ],
        tex`\frac{1}{R\left[${end}-\frac{1}{n^{2}}\right]}`,
        (v) => RYDBERG / (level ** -2 - v.n ** -2),
      ],
      [
        ["n", "Initial shell", level + 1, [level + 1, level + 12, 1]],
        tex`\frac{1}{\sqrt{${end}-\frac{1}{R\lambda}}}`,
        (v) => 1 / Math.sqrt(level ** -2 - RYDBERG / v[lambda]),
      ],
    ],
    {
      formula: tex`\bar{\nu}=\frac{1}{\lambda}=R\left[${end}-\frac{1}{n^{2}}\right]`,
      graph: `Wavelength vs initial shell, ${name} series`,
      zoom: true,
    },
  );
}

export { experiments, modes };
export const atomsFormulas = widgets();
