import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const LIGHT = 0.299792458; // µm per femtosecond
const lambda = tex`\lambda`;
const theta = tex`\theta`;
const phi = tex`\phi`;
const mu = tex`\mu`;
const beta = tex`\beta`;
const omega = tex`\omega`;

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const sin = (degrees: number) => Math.sin(rad(degrees));
const cos = (degrees: number) => Math.cos(rad(degrees));
const asin = (value: number) => (Math.asin(value) * 180) / Math.PI;
const acos = (value: number) =>
  (Math.acos(Math.min(1, Math.max(-1, value))) * 180) / Math.PI;

const wavelength: Quantity = [
  lambda,
  "Wavelength of the light (nm)",
  600,
  [400, 700, 5],
];
const screen: Quantity = ["D", "Distance of the screen (m)", 2, [0.5, 4, 0.05]];
const slits: Quantity = [
  "d",
  "Distance between the slits (mm)",
  0.5,
  [0.1, 2, 0.05],
];
const phase: Quantity = [
  phi,
  "Phase difference (°)",
  60,
  [0, 720, 5],
  "nonnegative",
];

ratio(
  "wavelet-radius",
  "3.3",
  "Radius of a secondary wavelet",
  "The wavelet grows evenly with time. In a denser medium it stays smaller, because light is slower there.",
  ["r", "Radius of the wavelet (µm)", 2],
  [["t", "Time (fs, 10⁻¹⁵ s)", 10, [0, 40, 0.5]]],
  [[mu, "Refractive index of the medium", 1.5, [1, 2.42, 0.01]]],
  { scale: LIGHT, constant: ["c\\,"], formula: tex`r=vt=\frac{ct}{\mu}` },
);
relation(
  "wavefront-delay",
  "4.2",
  "Way of the late end of the wavefront",
  "One end of the wavefront touches the mirror first. The other end still has to travel BC. At i = 0 both ends arrive together.",
  [
    [
      ["BC", "Way of the late end BC (cm)", 5, undefined, "nonnegative"],
      tex`AC\sin i`,
      (v) => v.AC * sin(v.i),
    ],
    [
      ["i", "Angle of incidence (°)", 30, [0, 85, 1], "nonnegative"],
      tex`\sin^{-1}\left(\frac{BC}{AC}\right)`,
      (v) => asin(v.BC / v.AC),
    ],
    [
      ["AC", "Distance AC on the mirror (cm)", 10, [1, 30, 0.5]],
      tex`\frac{BC}{\sin i}`,
      (v) => v.BC / sin(v.i),
    ],
  ],
);

relation(
  "snells-law-speeds",
  "5.2",
  "Snell's law from the speeds",
  "Slower light in medium 2 gives a smaller angle r. The dashed line is a wave which does not change its speed.",
  [
    [
      ["r", "Angle of refraction (°)", 28, undefined, "nonnegative"],
      tex`\sin^{-1}\left(\frac{v_2\sin i}{v_1}\right)`,
      (v) => asin((v.v_2 * sin(v.i)) / v.v_1),
    ],
    [
      ["i", "Angle of incidence (°)", 45, [0, 89, 1], "nonnegative"],
      tex`\sin^{-1}\left(\frac{v_1\sin r}{v_2}\right)`,
      (v) => asin((v.v_1 * sin(v.r)) / v.v_2),
    ],
    [
      ["v_1", "Speed in medium 1 (10⁸ m/s)", 3, [2.25, 3, 0.01]],
      tex`\frac{v_2\sin i}{\sin r}`,
      (v) => (v.v_2 * sin(v.i)) / sin(v.r),
    ],
    [
      ["v_2", "Speed in medium 2 (10⁸ m/s)", 2, [1.24, 2.25, 0.01]],
      tex`\frac{v_1\sin r}{\sin i}`,
      (v) => (v.v_1 * sin(v.r)) / sin(v.i),
    ],
  ],
  {
    formula: tex`\frac{\sin i}{\sin r}=\frac{v_1}{v_2}`,
    graph: "Angle of refraction vs angle of incidence",
    other: (i) => i,
    legend: "same speed, r = i",
  },
);
ratio(
  "wavelength-and-speed",
  "5.2",
  "Wavelength in the second medium",
  "Speed and wavelength change together. The frequency stays the same.",
  [tex`\lambda_2`, "Wavelength in medium 2 (nm)", 400],
  [
    ["v_2", "Speed in medium 2 (10⁸ m/s)", 2, [1.2, 3, 0.01]],
    [tex`\lambda_1`, "Wavelength in medium 1 (nm)", 600, [400, 700, 5]],
  ],
  [["v_1", "Speed in medium 1 (10⁸ m/s)", 3, [2, 3, 0.01]]],
  { formula: tex`\frac{v_1}{\lambda_1}=\frac{v_2}{\lambda_2}` },
);

ratio(
  "path-and-phase",
  "6.6 9.7",
  "Path difference and phase difference",
  "A phase difference of 2π = 6.28 rad belongs to one whole wavelength.",
  [tex`\Delta`, "Path difference (nm)", 300],
  [[phi, "Phase difference (rad)", 3.14159, [0, 12.5, 0.1]], wavelength],
  [],
  {
    scale: 1 / (2 * Math.PI),
    constant: ["", tex`2\pi\,`],
    formula: tex`\Delta=\frac{\lambda}{2\pi}\times\phi`,
  },
);
ratio(
  "time-and-phase",
  "6.7",
  "Time difference and phase difference",
  "A phase difference of 2π = 6.28 rad belongs to one whole time period.",
  [tex`\Delta t`, "Time difference (fs, 10⁻¹⁵ s)", 1],
  [
    [phi, "Phase difference (rad)", 3.14159, [0, 12.5, 0.1]],
    ["T", "Time period of the wave (fs)", 2, [1.3, 2.4, 0.05]],
  ],
  [],
  {
    scale: 1 / (2 * Math.PI),
    constant: ["", tex`2\pi\,`],
    formula: tex`\text{T.D.}=\frac{T}{2\pi}\times\phi`,
  },
);

relation(
  "resultant-amplitude",
  "7.3 7.4",
  "Resultant amplitude of two waves",
  "The largest value is a + b at 0° and 360°. The smallest value is the difference of a and b at 180°.",
  [
    [
      ["R", "Resultant amplitude", 6, undefined, "nonnegative"],
      tex`\sqrt{a^2+b^2+2ab\cos\phi}`,
      (v) =>
        Math.sqrt(
          Math.max(0, v.a ** 2 + v.b ** 2 + 2 * v.a * v.b * cos(v[phi])),
        ),
    ],
    [
      phase,
      tex`\cos^{-1}\left(\frac{R^2-a^2-b^2}{2ab}\right)`,
      (v) => acos((v.R ** 2 - v.a ** 2 - v.b ** 2) / (2 * v.a * v.b)),
    ],
    [["a", "Amplitude of the first wave", 4, [0.5, 6, 0.1]]],
    [["b", "Amplitude of the second wave", 3, [0.5, 6, 0.1]]],
  ],
);
relation(
  "resultant-direction",
  "7.2",
  "Phase of the resultant wave",
  "The resultant lies between the two waves. It is nearer to the wave with the larger amplitude.",
  [
    [
      [theta, "Angle of the resultant from a (°)", 25, undefined, "real"],
      tex`\tan^{-1}\left(\frac{b\sin\phi}{a+b\cos\phi}\right)`,
      (v) =>
        (Math.atan2(v.b * sin(v[phi]), v.a + v.b * cos(v[phi])) * 180) /
        Math.PI,
    ],
    [[phi, "Phase difference (°)", 60, [0, 175, 1], "nonnegative"]],
    [["a", "Amplitude of the first wave", 4, [0.5, 6, 0.1]]],
    [
      ["b", "Amplitude of the second wave", 3, [0.5, 6, 0.1]],
      tex`\frac{a\sin\theta}{\sin(\phi-\theta)}`,
      (v) => (v.a * sin(v[theta])) / sin(v[phi] - v[theta]),
    ],
  ],
  { formula: tex`\tan\theta=\frac{b\sin\phi}{a+b\cos\phi}` },
);
relation(
  "resultant-intensity",
  "7.5 8.3 9.13",
  "Resultant intensity of two coherent waves",
  "Between the peaks the light becomes weak, but it is fully dark only if both intensities are equal. The dashed line shows incoherent sources.",
  [
    [
      ["I_R", "Resultant intensity", 7, undefined, "nonnegative"],
      tex`I_1+I_2+2\sqrt{I_1I_2}\cos\phi`,
      (v) => v.I_1 + v.I_2 + 2 * Math.sqrt(v.I_1 * v.I_2) * cos(v[phi]),
    ],
    [
      phase,
      tex`\cos^{-1}\left(\frac{I_R-I_1-I_2}{2\sqrt{I_1I_2}}\right)`,
      (v) => acos((v.I_R - v.I_1 - v.I_2) / (2 * Math.sqrt(v.I_1 * v.I_2))),
    ],
    [["I_1", "Intensity of the first wave", 4, [0.5, 6, 0.1]]],
    [["I_2", "Intensity of the second wave", 1, [0.5, 6, 0.1]]],
  ],
  {
    formula: tex`I_R=I_1+I_2+2\sqrt{I_1I_2}\,\cos\phi`,
    other: (_, one, two) => one + two,
    legend: "incoherent sources, I₁ + I₂",
  },
);
relation(
  "identical-waves",
  "7.6 9.13 9.16",
  "Intensity of two identical waves",
  "Equal peaks of the height 4I₀, with complete darkness at 180°, 540° and so on.",
  [
    [
      ["I", "Resultant intensity", 3, undefined, "nonnegative"],
      tex`4I_0\cos^2\frac{\phi}{2}`,
      (v) => 4 * v.I_0 * cos(v[phi] / 2) ** 2,
    ],
    [
      phase,
      tex`2\cos^{-1}\sqrt{\frac{I}{4I_0}}`,
      (v) => 2 * acos(Math.sqrt(v.I / (4 * v.I_0))),
    ],
    [
      ["I_0", "Intensity of one wave", 1, [0.2, 4, 0.1]],
      tex`\frac{I}{4\cos^2\frac{\phi}{2}}`,
      (v) => v.I / (4 * cos(v[phi] / 2) ** 2),
    ],
  ],
);

ratio(
  "path-difference-screen",
  "9.9",
  "Path difference at a point of the screen",
  "The higher the point P lies on the screen, the larger is the path difference.",
  [tex`\Delta`, "Path difference BP − AP (nm)", 600],
  [["x", "Height of P above the centre (mm)", 2.4, [0, 12, 0.1]], slits],
  [screen],
  { scale: 1000, formula: tex`\text{Path difference}=\frac{xd}{D}` },
);
ratio(
  "bright-fringes",
  "9.10",
  "Position of a bright fringe",
  "n = 0 is the central bright fringe. The next ones follow at equal distances.",
  ["x_n", "Distance from the centre (mm)", 2.4],
  [["n", "Number of the bright fringe", 1, [0, 10, 1]], wavelength, screen],
  [slits],
  { scale: 0.001, formula: tex`x_n=\frac{n\lambda D}{d}` },
);
relation(
  "dark-fringes",
  "9.11",
  "Position of a dark fringe",
  "The first dark fringe lies only half a fringe width from the centre.",
  [
    [
      ["x_n", "Distance from the centre (mm)", 1.2],
      tex`(2n-1)\frac{\lambda D}{2d}`,
      (v) => ((2 * v.n - 1) * v[lambda] * v.D) / (2 * v.d) / 1000,
    ],
    [
      ["n", "Number of the dark fringe", 1, [1, 10, 1]],
      tex`\frac{x_nd}{\lambda D}+\frac{1}{2}`,
      (v) => (1000 * v.x_n * v.d) / (v[lambda] * v.D) + 0.5,
    ],
    [
      wavelength,
      tex`\frac{2x_nd}{(2n-1)D}`,
      (v) => (2000 * v.x_n * v.d) / ((2 * v.n - 1) * v.D),
    ],
    [
      screen,
      tex`\frac{2x_nd}{(2n-1)\lambda}`,
      (v) => (2000 * v.x_n * v.d) / ((2 * v.n - 1) * v[lambda]),
    ],
    [
      slits,
      tex`(2n-1)\frac{\lambda D}{2x_n}`,
      (v) => ((2 * v.n - 1) * v[lambda] * v.D) / (2 * v.x_n) / 1000,
    ],
  ],
);
ratio(
  "fringe-width",
  "9.12 9.17",
  "Fringe width",
  "Red light, a far screen and close slits give wide fringes.",
  [beta, "Fringe width (mm)", 2.4],
  [wavelength, screen],
  [slits],
  { scale: 0.001, formula: tex`\beta=\frac{\lambda D}{d}` },
);
relation(
  "fringe-pattern",
  "9.6 9.16",
  "Brightness along the screen",
  "Every bright fringe has the same height and the same width. Move the slits closer and the fringes spread out.",
  [
    [
      ["I", "Intensity (in units of 4I₀)", 1, undefined, "nonnegative"],
      tex`\cos^2\frac{\pi xd}{\lambda D}`,
      (v) => Math.cos((1000 * Math.PI * v.x * v.d) / (v[lambda] * v.D)) ** 2,
    ],
    [["x", "Distance from the centre (mm)", 1, [-5, 5, 0.02], "real"]],
    [wavelength],
    [["D", "Distance of the screen (m)", 2, [1, 4, 0.05]]],
    [["d", "Distance between the slits (mm)", 0.5, [0.2, 1, 0.01]]],
  ],
  { sketch: true, graph: "Intensity vs place on the screen" },
);
relation(
  "intensity-and-path",
  "9.14",
  "Intensity from the path difference",
  "A path difference of λ/4 gives half of the maximum intensity, λ/2 gives darkness.",
  [
    [
      ["I", "Intensity", 2, undefined, "nonnegative"],
      tex`I_{max}\cos^2\frac{\pi x}{\lambda}`,
      (v) => v["I_{max}"] * Math.cos((Math.PI * v.x) / v[lambda]) ** 2,
    ],
    [
      ["x", "Path difference (nm)", 150, [0, 1400, 5], "nonnegative"],
      tex`\frac{\lambda}{\pi}\cos^{-1}\sqrt{\frac{I}{I_{max}}}`,
      (v) => (v[lambda] / Math.PI) * Math.acos(Math.sqrt(v.I / v["I_{max}"])),
    ],
    [
      ["I_{max}", "Intensity of a bright fringe", 4, [0.5, 8, 0.1]],
      tex`\frac{I}{\cos^2\frac{\pi x}{\lambda}}`,
      (v) => v.I / Math.cos((Math.PI * v.x) / v[lambda]) ** 2,
    ],
    [wavelength],
  ],
);
relation(
  "maxima-minima-ratio",
  "9.15",
  "Ratio of maximum and minimum intensity",
  "The nearer the two amplitudes, the better is the contrast. For equal amplitudes the dark fringes are fully dark and the ratio becomes infinite.",
  [
    [
      ["K", "Ratio of the intensities", 9],
      tex`\left(\frac{r+1}{r-1}\right)^2`,
      (v) => ((v.r + 1) / (v.r - 1)) ** 2,
    ],
    [
      ["r", "Ratio of the amplitudes a/b", 2, [1.2, 6, 0.05]],
      tex`\frac{\sqrt{K}+1}{\sqrt{K}-1}`,
      (v) => (Math.sqrt(v.K) + 1) / (Math.sqrt(v.K) - 1),
    ],
  ],
  { formula: tex`K=\frac{I_{max}}{I_{min}}=\left(\frac{r+1}{r-1}\right)^2` },
);
relation(
  "slit-widths",
  "9.15",
  "Slit widths and amplitudes",
  "A slit which is four times as wide sends light of twice the amplitude.",
  [
    [
      ["r", "Ratio of the amplitudes a/b", 2],
      tex`\sqrt{\frac{\omega_1}{\omega_2}}`,
      (v) => Math.sqrt(v[tex`\omega_1`] / v[tex`\omega_2`]),
    ],
    [
      [tex`\omega_1`, "Width of the first slit (mm)", 0.4, [0.05, 1, 0.01]],
      tex`r^2\omega_2`,
      (v) => v.r ** 2 * v[tex`\omega_2`],
    ],
    [
      [tex`\omega_2`, "Width of the second slit (mm)", 0.1, [0.05, 1, 0.01]],
      tex`\frac{\omega_1}{r^2}`,
      (v) => v[tex`\omega_1`] / v.r ** 2,
    ],
  ],
  { formula: tex`\frac{\omega_1}{\omega_2}=\frac{a^2}{b^2}=r^2` },
);

const slit: Quantity = ["a", "Width of the slit (mm)", 0.2, [0.05, 1, 0.01]];
relation(
  "slit-path-difference",
  "10.2",
  "Path difference across a slit",
  "Straight ahead there is no path difference, so the centre is bright.",
  [
    [
      ["BN", "Path difference BN (nm)", 600, undefined, "nonnegative"],
      tex`a\sin\theta`,
      (v) => 1000 * v.a * sin(v[theta]),
    ],
    [
      [theta, "Direction on the screen (°)", 5, [0, 60, 0.5], "nonnegative"],
      tex`\sin^{-1}\left(\frac{BN}{a}\right)`,
      (v) => asin(v.BN / (1000 * v.a)),
    ],
    [
      ["a", "Width of the slit (µm)", 7, [1, 20, 0.5]],
      tex`\frac{BN}{\sin\theta}`,
      (v) => v.BN / (1000 * sin(v[theta])),
    ],
  ],
);
relation(
  "slit-minima",
  "10.4",
  "Dark points of a single slit",
  "A narrow slit throws the dark points far to the side. The light spreads out more.",
  [
    [
      [theta, "Direction of the dark point (°)", 5],
      tex`\sin^{-1}\left(\frac{n\lambda}{a}\right)`,
      (v) => asin((v.n * v[lambda]) / (1000 * v.a)),
    ],
    [
      ["a", "Width of the slit (µm)", 7, [3, 30, 0.5]],
      tex`\frac{n\lambda}{\sin\theta}`,
      (v) => (v.n * v[lambda]) / (1000 * sin(v[theta])),
    ],
    [
      ["n", "Number of the dark point", 1, [1, 4, 1]],
      tex`\frac{a\sin\theta}{\lambda}`,
      (v) => (1000 * v.a * sin(v[theta])) / v[lambda],
    ],
    [
      wavelength,
      tex`\frac{a\sin\theta}{n}`,
      (v) => (1000 * v.a * sin(v[theta])) / v.n,
    ],
  ],
  { formula: tex`a\sin\theta_n=n\lambda` },
);
relation(
  "slit-maxima",
  "10.3",
  "Secondary bright points of a single slit",
  "The secondary maxima lie half-way between two dark points.",
  [
    [
      [theta, "Direction of the bright point (°)", 7],
      tex`\sin^{-1}\left(\frac{(2n+1)\lambda}{2a}\right)`,
      (v) => asin(((2 * v.n + 1) * v[lambda]) / (2000 * v.a)),
    ],
    [
      ["a", "Width of the slit (µm)", 7, [3.5, 30, 0.5]],
      tex`\frac{(2n+1)\lambda}{2\sin\theta}`,
      (v) => ((2 * v.n + 1) * v[lambda]) / (2000 * sin(v[theta])),
    ],
    [
      ["n", "Number of the secondary maximum", 1, [1, 4, 1]],
      tex`\frac{a\sin\theta}{\lambda}-\frac{1}{2}`,
      (v) => (1000 * v.a * sin(v[theta])) / v[lambda] - 0.5,
    ],
    [
      wavelength,
      tex`\frac{2a\sin\theta}{2n+1}`,
      (v) => (2000 * v.a * sin(v[theta])) / (2 * v.n + 1),
    ],
  ],
  { formula: tex`a\sin\theta_n=(2n+1)\frac{\lambda}{2}` },
);
const sinc = (x: number) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(x) / x) ** 2);
relation(
  "single-slit-pattern",
  "10.5 10.8",
  "Diffraction pattern of a single slit",
  "One tall and wide peak in the middle, then small peaks which become weaker. The dashed line shows the equal fringes of a double slit.",
  [
    [
      ["I", "Intensity (centre = 1)", 1, undefined, "nonnegative"],
      tex`\left(\frac{\sin\alpha}{\alpha}\right)^2`,
      (v) => sinc((1000 * Math.PI * v.x * v.a) / (v[lambda] * v.D)),
    ],
    [["x", "Distance from the centre (mm)", 1, [-15, 15, 0.05], "real"]],
    [["a", "Width of the slit (mm)", 0.2, [0.1, 0.4, 0.01]]],
    [wavelength],
    [["D", "Distance of the screen (m)", 2, [1, 4, 0.05]]],
  ],
  {
    sketch: true,
    graph: "Intensity vs place on the screen, single slit",
    other: (x, a, wave, far) =>
      Math.cos((1000 * Math.PI * x * a) / (wave * far)) ** 2,
    legend: "double slit with d = a",
  },
);
ratio(
  "central-maximum",
  "10.6",
  "Width of the central maximum",
  "Make the slit narrower and the bright band in the middle becomes wider.",
  [omega, "Width of the central maximum (mm)", 12],
  [wavelength, screen],
  [slit],
  {
    scale: 0.002,
    constant: ["2"],
    formula: tex`\omega=\frac{2\lambda D}{a}`,
  },
);
ratio(
  "angular-width",
  "10.7",
  "Angular width of the central maximum",
  "The angular width does not depend on the distance of the screen.",
  [tex`2\theta`, "Angular width (10⁻³ rad)", 6],
  [wavelength],
  [slit],
  {
    scale: 0.002,
    constant: ["2"],
    formula: tex`\text{Angular width}=\frac{2\lambda}{a}`,
  },
);

export { experiments, modes };
export const waveOpticsFormulas = widgets();
