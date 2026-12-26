import { studio, type Quantity } from "../shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const LIGHT = 3e8;
const mu = tex`\mu`;
const mu1 = tex`\mu_1`;
const mu2 = tex`\mu_2`;
const lambda = tex`\lambda`;
const theta = tex`\theta`;
const delta = tex`\delta`;
const deltaM = tex`\delta_m`;
const muV = tex`\mu_V`;
const muR = tex`\mu_R`;

const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
const asin = (value: number) => (Math.asin(value) * 180) / Math.PI;

const incidence: Quantity = [
  "i",
  "Angle of incidence (°)",
  45,
  [0, 85, 1],
  "nonnegative",
];
const nearPoint: Quantity = [
  "D",
  "Least distance of distinct vision (cm)",
  25,
  [20, 40, 1],
];

ratio(
  "wavelength-in-medium",
  "1.1 5.5",
  "Wavelength in a medium",
  "The wavelength becomes shorter in a denser medium. The frequency, and so the colour, stays the same.",
  [tex`\lambda_m`, "Wavelength in the medium (nm)", 400],
  [[lambda, "Wavelength in vacuum (nm)", 600, [400, 700, 5]]],
  [[mu, "Refractive index of the medium", 1.5, [1, 2.5, 0.01]]],
);
relation(
  "inclined-mirrors",
  "2.5",
  "Images in two inclined mirrors",
  "A smaller angle gives more images. The rule holds when 360°/θ is an even number.",
  [
    [
      ["n", "Number of images", 5, undefined, "nonnegative"],
      tex`\frac{360^\circ}{\theta}-1`,
      (v) => 360 / v[theta] - 1,
    ],
    [
      [theta, "Angle between the mirrors (°)", 60, [15, 180, 1]],
      tex`\frac{360^\circ}{n+1}`,
      (v) => 360 / (v.n + 1),
    ],
  ],
);
ratio(
  "focal-length-radius",
  "3.3 3.5 3.6",
  "Focal length and radius of curvature",
  "The focus lies half-way between the pole and the centre of curvature. Use a minus sign for a concave mirror.",
  ["f", "Focal length (cm)", -15, undefined, "real"],
  [["R", "Radius of curvature (cm)", -30, [-60, 60, 1], "real"]],
  [],
  { scale: 0.5, constant: ["", "2"] },
);

relation(
  "mirror-formula",
  "4.1 4.2 4.3 4.4",
  "Mirror formula",
  "Distances in front of the mirror are negative. A negative v means a real image, a positive v a virtual image.",
  [
    [
      ["v", "Image distance (cm)", -30, undefined, "real"],
      tex`\frac{uf}{u-f}`,
      (v) => (v.u * v.f) / (v.u - v.f),
    ],
    [
      ["u", "Object distance (cm)", -30, [-80, -6, 0.5], "real"],
      tex`\frac{vf}{v-f}`,
      (v) => (v.v * v.f) / (v.v - v.f),
    ],
    [
      ["f", "Focal length (cm)", -15, [-40, -5, 0.5], "real"],
      tex`\frac{uv}{u+v}`,
      (v) => (v.u * v.v) / (v.u + v.v),
    ],
  ],
  {
    formula: tex`\frac{1}{f}=\frac{1}{v}+\frac{1}{u}`,
    graph: "Image distance vs object distance, object beyond the focus",
    limit: (f) => 1.2 * f,
    other: (u, f) => (-u * f) / (u + f),
    legend: "convex mirror of the same focal length",
  },
);
relation(
  "mirror-magnification",
  "4.5",
  "Magnification of a mirror",
  "A negative m means a real and inverted image. A positive m means a virtual and erect image.",
  [
    [
      ["m", "Magnification", -2, undefined, "real"],
      tex`-\frac{v}{u}`,
      (v) => -v.v / v.u,
    ],
    [
      ["v", "Image distance (cm)", -40, [-100, 60, 1], "real"],
      "-mu",
      (v) => -v.m * v.u,
    ],
    [
      ["u", "Object distance (cm)", -20, [-80, -5, 1], "real"],
      tex`-\frac{v}{m}`,
      (v) => -v.v / v.m,
    ],
  ],
  { formula: tex`m=\frac{h'}{h}=-\frac{v}{u}` },
);
ratio(
  "image-size",
  "4.5 8.5",
  "Size of the image",
  "The rule is the same for mirrors and lenses. An inverted image has a negative height.",
  ["m", "Magnification", -2, undefined, "real"],
  [["h'", "Height of the image (cm)", -4, [-20, 20, 0.5], "real"]],
  [["h", "Height of the object (cm)", 2, [0.5, 10, 0.5]]],
);
relation(
  "image-speed",
  "4.5",
  "Speed of the image in a mirror",
  "The image always moves opposite to the object. An enlarged image moves faster than the object.",
  [
    [
      ["v_i", "Speed of the image (cm/s)", -8, undefined, "real"],
      "-m^{2}v_o",
      (v) => -(v.m ** 2) * v.v_o,
    ],
    [
      ["m", "Size of the magnification", 2, [0, 4, 0.05], "nonnegative"],
      tex`\sqrt{\frac{-v_i}{v_o}}`,
      (v) => Math.sqrt(-v.v_i / v.v_o),
    ],
    [
      ["v_o", "Speed of the object (cm/s)", 2, [0.5, 10, 0.5], "real"],
      tex`-\frac{v_i}{m^{2}}`,
      (v) => -v.v_i / v.m ** 2,
    ],
  ],
);

relation(
  "snells-law",
  "5.1 5.2 5.3 6.2",
  "Snell's law",
  "Into a denser medium the ray bends towards the normal, so r is smaller than i. The dashed line is a ray that does not bend.",
  [
    [
      ["r", "Angle of refraction (°)", 28.126, undefined, "nonnegative"],
      tex`\sin^{-1}\left(\frac{\mu_1\sin i}{\mu_2}\right)`,
      (v) => asin((v[mu1] * sin(v.i)) / v[mu2]),
    ],
    [
      incidence,
      tex`\sin^{-1}\left(\frac{\mu_2\sin r}{\mu_1}\right)`,
      (v) => asin((v[mu2] * sin(v.r)) / v[mu1]),
    ],
    [
      [mu1, "Refractive index of medium 1", 1, [1, 1.33, 0.01]],
      tex`\frac{\mu_2\sin r}{\sin i}`,
      (v) => (v[mu2] * sin(v.r)) / sin(v.i),
    ],
    [
      [mu2, "Refractive index of medium 2", 1.5, [1.33, 2.5, 0.01]],
      tex`\frac{\mu_1\sin i}{\sin r}`,
      (v) => (v[mu1] * sin(v.i)) / sin(v.r),
    ],
  ],
  {
    formula: tex`\mu_1\sin i=\mu_2\sin r`,
    graph: "Angle of refraction vs angle of incidence",
    other: (i) => i,
    legend: "no bending, r = i",
  },
);
ratio(
  "refractive-index",
  "5.4 5.6",
  "Refractive index",
  "Slower light means a larger refractive index. Vacuum has the value 1.",
  [mu, "Refractive index", 1.5],
  [],
  [["v", "Speed of light in the medium (m/s)", 2e8, [1.2e8, 3e8, 1e6]]],
  { scale: LIGHT, constant: ["c"], formula: tex`\mu=\frac{c}{v}` },
);
ratio(
  "relative-index",
  "5.3 5.5",
  "Relative refractive index",
  "Above 1 the second medium is optically denser than the first. Below 1 it is rarer.",
  [
    tex`{}_1\mu_2`,
    "Refractive index of medium 2 with respect to medium 1",
    1.125,
  ],
  [[mu2, "Refractive index of medium 2", 1.5, [1, 2.5, 0.01]]],
  [[mu1, "Refractive index of medium 1", 1.3333, [1, 2.5, 0.01]]],
);
ratio(
  "relative-index-speeds",
  "5.5",
  "Relative index from the speeds",
  "The medium in which light is slower has the larger refractive index.",
  [
    tex`{}_1\mu_2`,
    "Refractive index of medium 2 with respect to medium 1",
    1.5,
  ],
  [["v_1", "Speed of light in medium 1 (m/s)", 3e8, [1.2e8, 3e8, 1e6]]],
  [["v_2", "Speed of light in medium 2 (m/s)", 2e8, [1.2e8, 3e8, 1e6]]],
);

const shift = (i: number, t: number, index: number) =>
  t * sin(i) * (1 - cos(i) / Math.sqrt(index ** 2 - sin(i) ** 2));
relation(
  "lateral-shift",
  "6.1 6.3",
  "Lateral shift of a glass slab",
  "Along the normal there is no shift. The shift grows with the angle and never becomes larger than the thickness.",
  [
    [
      ["d", "Lateral shift (cm)", 1.6457, undefined, "nonnegative"],
      tex`t\sin i\left(1-\frac{\cos i}{\sqrt{\mu^{2}-\sin^{2}i}}\right)`,
      (v) => shift(v.i, v.t, v[mu]),
    ],
    [incidence],
    [
      ["t", "Thickness of the slab (cm)", 5, [0.5, 15, 0.5]],
      tex`\frac{d}{\sin i\left(1-\frac{\cos i}{\sqrt{\mu^{2}-\sin^{2}i}}\right)}`,
      (v) => v.d / shift(v.i, 1, v[mu]),
    ],
    [[mu, "Refractive index of the slab", 1.5, [1, 2.5, 0.01]]],
  ],
  {
    formula: tex`d=\frac{t\,\sin(i-r)}{\cos r},\quad \sin r=\frac{\sin i}{\mu}`,
  },
);
ratio(
  "compound-slab",
  "6.4",
  "Compound glass slab",
  "The layer between has no effect on the final result. Only the first and the last medium count.",
  [tex`{}^{a}\mu_c`, "Refractive index of layer c with respect to air", 1.62],
  [
    [
      tex`{}^{a}\mu_b`,
      "Refractive index of layer b with respect to air",
      1.35,
      [1, 2.5, 0.01],
    ],
    [
      tex`{}^{b}\mu_c`,
      "Refractive index of layer c with respect to layer b",
      1.2,
      [0.5, 2, 0.01],
    ],
  ],
);

ratio(
  "apparent-depth",
  "7.1",
  "Real and apparent depth",
  "Water looks only three quarters as deep as it really is.",
  ["y", "Apparent depth (m)", 1.5],
  [["x", "Real depth (m)", 2, [0.1, 10, 0.1]]],
  [[mu, "Refractive index of the liquid", 1.3333, [1, 2.5, 0.01]]],
);
relation(
  "normal-shift",
  "7.2",
  "Normal shift",
  "Without a denser medium (μ = 1) the object is not raised at all.",
  [
    [
      ["d", "Normal shift (m)", 0.5, undefined, "nonnegative"],
      tex`x\left(1-\frac{1}{\mu}\right)`,
      (v) => v.x * (1 - 1 / v[mu]),
    ],
    [
      [mu, "Refractive index", 1.3333, [1, 2.5, 0.01]],
      tex`\frac{x}{x-d}`,
      (v) => v.x / (v.x - v.d),
    ],
    [
      ["x", "Real depth (m)", 2, [0.1, 10, 0.1]],
      tex`\frac{d}{1-\frac{1}{\mu}}`,
      (v) => v.d / (1 - 1 / v[mu]),
    ],
  ],
);
relation(
  "critical-angle",
  "7.3 7.4 7.5 7.6",
  "Critical angle",
  "A larger refractive index gives a smaller critical angle. This is why a diamond sparkles more than glass.",
  [
    [
      ["i_c", "Critical angle (°)", 41.81],
      tex`\sin^{-1}\left(\frac{\mu_r}{\mu_d}\right)`,
      (v) => asin(v[tex`\mu_r`] / v[tex`\mu_d`]),
    ],
    [
      [
        tex`\mu_d`,
        "Refractive index of the denser medium",
        1.5,
        [1.3, 2.5, 0.01],
      ],
      tex`\frac{\mu_r}{\sin i_c}`,
      (v) => v[tex`\mu_r`] / sin(v.i_c),
    ],
    [
      [tex`\mu_r`, "Refractive index of the rarer medium", 1, [1, 1.3, 0.01]],
      tex`\mu_d\sin i_c`,
      (v) => v[tex`\mu_d`] * sin(v.i_c),
    ],
  ],
);

relation(
  "spherical-surface",
  "8.1",
  "Refraction at a spherical surface",
  "The example of the lesson: u = −100 cm gives v = +100 cm. Nearer to the surface the image runs far away.",
  [
    [
      ["v", "Image distance (cm)", 100, undefined, "real"],
      tex`\frac{\mu_2}{\frac{\mu_2-\mu_1}{R}+\frac{\mu_1}{u}}`,
      (v) => v[mu2] / ((v[mu2] - v[mu1]) / v.R + v[mu1] / v.u),
    ],
    [
      ["u", "Object distance (cm)", -100, [-250, -5, 1], "real"],
      tex`\frac{\mu_1}{\frac{\mu_2}{v}-\frac{\mu_2-\mu_1}{R}}`,
      (v) => v[mu1] / (v[mu2] / v.v - (v[mu2] - v[mu1]) / v.R),
    ],
    [
      ["R", "Radius of curvature (cm)", 20, [5, 40, 1], "real"],
      tex`\frac{\mu_2-\mu_1}{\frac{\mu_2}{v}-\frac{\mu_1}{u}}`,
      (v) => (v[mu2] - v[mu1]) / (v[mu2] / v.v - v[mu1] / v.u),
    ],
    [[mu1, "Refractive index of medium 1", 1, [1, 1.1, 0.01]]],
    [[mu2, "Refractive index of medium 2", 1.5, [1.4, 2.5, 0.01]]],
  ],
  {
    formula: tex`\frac{\mu_2}{v}-\frac{\mu_1}{u}=\frac{\mu_2-\mu_1}{R}`,
    graph: "Image distance vs object distance, real image",
    limit: (radius, first, second) =>
      (-1.3 * first * radius) / (second - first),
  },
);
relation(
  "lens-maker",
  "8.2 8.3",
  "Lens maker's formula",
  "A stronger curve (smaller radius) or a larger index makes the focal length shorter.",
  [
    [
      ["f", "Focal length (cm)", 20, undefined, "real"],
      tex`\frac{1}{(\mu-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)}`,
      (v) => 1 / ((v[mu] - 1) * (1 / v.R_1 - 1 / v.R_2)),
    ],
    [
      [mu, "Refractive index of the lens in its medium", 1.5, [1.1, 2.5, 0.01]],
      tex`1+\frac{1}{f\left(\frac{1}{R_1}-\frac{1}{R_2}\right)}`,
      (v) => 1 + 1 / (v.f * (1 / v.R_1 - 1 / v.R_2)),
    ],
    [
      ["R_1", "Radius of the first surface (cm)", 20, [5, 60, 1], "real"],
      tex`\frac{1}{\frac{1}{f(\mu-1)}+\frac{1}{R_2}}`,
      (v) => 1 / (1 / (v.f * (v[mu] - 1)) + 1 / v.R_2),
    ],
    [
      ["R_2", "Radius of the second surface (cm)", -20, [-60, -5, 1], "real"],
      tex`\frac{1}{\frac{1}{R_1}-\frac{1}{f(\mu-1)}}`,
      (v) => 1 / (1 / v.R_1 - 1 / (v.f * (v[mu] - 1))),
    ],
  ],
  {
    formula: tex`\frac{1}{f}=(\mu-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)`,
  },
);
relation(
  "lens-formula",
  "8.4",
  "Lens formula",
  "At u = −2f the image is as far away as the object. A positive v means a real image, a negative v a virtual image.",
  [
    [
      ["v", "Image distance (cm)", 30, undefined, "real"],
      tex`\frac{uf}{u+f}`,
      (v) => (v.u * v.f) / (v.u + v.f),
    ],
    [
      ["u", "Object distance (cm)", -30, [-80, -6, 0.5], "real"],
      tex`\frac{vf}{f-v}`,
      (v) => (v.v * v.f) / (v.f - v.v),
    ],
    [
      ["f", "Focal length (cm)", 15, [5, 40, 0.5], "real"],
      tex`\frac{uv}{u-v}`,
      (v) => (v.u * v.v) / (v.u - v.v),
    ],
  ],
  {
    formula: tex`\frac{1}{f}=\frac{1}{v}-\frac{1}{u}`,
    graph: "Image distance vs object distance, object beyond the focus",
    limit: (f) => -1.2 * f,
    other: (u, f) => (-u * f) / (u - f),
    legend: "concave lens of the same focal length",
  },
);
ratio(
  "lens-magnification",
  "8.5",
  "Magnification of a lens",
  "Here there is no minus sign in the formula. A negative m still means a real and inverted image.",
  ["m", "Magnification", -2, undefined, "real"],
  [["v", "Image distance (cm)", 60, [-60, 100, 1], "real"]],
  [["u", "Object distance (cm)", -30, [-80, -5, 1], "real"]],
  { formula: tex`m=\frac{h'}{h}=\frac{v}{u}` },
);
ratio(
  "lens-power",
  "8.6",
  "Power of a lens",
  "A short focal length gives a strong lens. Enter the focal length in metre, with a minus sign for a concave lens.",
  ["P", "Power (D)", 4, undefined, "real"],
  [],
  [["f", "Focal length (m)", 0.25, [0.1, 2, 0.01], "real"]],
);
relation(
  "lenses-in-contact",
  "8.7",
  "Focal length of two lenses in contact",
  "Two convex lenses together have a shorter focal length than each of them.",
  [
    [
      ["f", "Focal length together (cm)", 12, undefined, "real"],
      tex`\frac{f_1f_2}{f_1+f_2}`,
      (v) => (v.f_1 * v.f_2) / (v.f_1 + v.f_2),
    ],
    [
      ["f_1", "Focal length of lens 1 (cm)", 20, [5, 80, 1], "real"],
      tex`\frac{ff_2}{f_2-f}`,
      (v) => (v.f * v.f_2) / (v.f_2 - v.f),
    ],
    [
      ["f_2", "Focal length of lens 2 (cm)", 30, [5, 80, 1], "real"],
      tex`\frac{ff_1}{f_1-f}`,
      (v) => (v.f * v.f_1) / (v.f_1 - v.f),
    ],
  ],
  { formula: tex`\frac{1}{f}=\frac{1}{f_1}+\frac{1}{f_2}` },
);
relation(
  "powers-in-contact",
  "8.7",
  "Power of two lenses in contact",
  "Powers are simply added. A concave lens has a negative power and weakens a convex lens.",
  [
    [
      ["P", "Power together (D)", 3, undefined, "real"],
      "P_1+P_2",
      (v) => v.P_1 + v.P_2,
    ],
    [
      ["P_1", "Power of lens 1 (D)", 5, [-10, 10, 0.5], "real"],
      "P-P_2",
      (v) => v.P - v.P_2,
    ],
    [
      ["P_2", "Power of lens 2 (D)", -2, [-10, 10, 0.5], "real"],
      "P-P_1",
      (v) => v.P - v.P_1,
    ],
  ],
);

relation(
  "cauchy",
  "9.1 9.2",
  "Cauchy's formula",
  "Violet light (400 nm) has a larger refractive index than red light (700 nm), so it bends more.",
  [
    [
      [mu, "Refractive index", 1.5167],
      tex`A+\frac{B}{\lambda^{2}}`,
      (v) => v.A + v.B / v[lambda] ** 2,
    ],
    [
      [lambda, "Wavelength (nm)", 589, [400, 700, 1]],
      tex`\sqrt{\frac{B}{\mu-A}}`,
      (v) => Math.sqrt(v.B / (v[mu] - v.A)),
    ],
    [["A", "Constant A of the glass", 1.5046, [1.3, 1.8, 0.001]]],
    [
      ["B", "Constant B of the glass (nm²)", 4200, [0, 15000, 100]],
      tex`(\mu-A)\lambda^{2}`,
      (v) => (v[mu] - v.A) * v[lambda] ** 2,
    ],
  ],
  { zoom: true },
);
relation(
  "prism-angle",
  "9.3",
  "Angle of the prism",
  "The two angles inside the prism always add up to the angle of the prism.",
  [
    [["A", "Angle of the prism (°)", 60], "r_1+r_2", (v) => v.r_1 + v.r_2],
    [
      ["r_1", "Angle at the first face (°)", 25, [0, 45, 1], "nonnegative"],
      "A-r_2",
      (v) => v.A - v.r_2,
    ],
    [
      ["r_2", "Angle at the second face (°)", 35, [0, 45, 1], "nonnegative"],
      "A-r_1",
      (v) => v.A - v.r_1,
    ],
  ],
);
relation(
  "prism-deviation",
  "9.3",
  "Angle of deviation of a prism",
  "The ray is turned towards the base of the prism at both faces.",
  [
    [
      [delta, "Angle of deviation (°)", 40, undefined, "real"],
      "i_1+i_2-A",
      (v) => v.i_1 + v.i_2 - v.A,
    ],
    [
      ["i_1", "Angle of incidence (°)", 45, [0, 90, 1], "nonnegative"],
      tex`\delta+A-i_2`,
      (v) => v[delta] + v.A - v.i_2,
    ],
    [
      ["i_2", "Angle of emergence (°)", 55, [0, 90, 1], "nonnegative"],
      tex`\delta+A-i_1`,
      (v) => v[delta] + v.A - v.i_1,
    ],
    [
      ["A", "Angle of the prism (°)", 60, [10, 75, 1]],
      tex`i_1+i_2-\delta`,
      (v) => v.i_1 + v.i_2 - v[delta],
    ],
  ],
);
ratio(
  "thin-prism",
  "9.2 9.3",
  "Deviation of a thin prism",
  "For a thin prism the deviation does not depend on the angle of incidence.",
  [delta, "Angle of deviation (°)", 5, undefined, "nonnegative"],
  [
    ["A", "Angle of the prism (°)", 10, [1, 15, 0.5]],
    ["(\\mu-1)", "Refractive index minus 1", 0.5, [0.2, 1.5, 0.01]],
  ],
  [],
  { formula: tex`\delta=A(\mu-1)` },
);
relation(
  "prism-formula",
  "9.3",
  "Prism formula",
  "Measure the angle of the prism and the smallest deviation. These two angles give the refractive index.",
  [
    [
      [mu, "Refractive index", 1.5],
      tex`\frac{\sin\left(\frac{A+\delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}`,
      (v) => sin((v.A + v[deltaM]) / 2) / sin(v.A / 2),
    ],
    [
      [deltaM, "Angle of minimum deviation (°)", 37.181, [1, 60, 0.5]],
      tex`2\sin^{-1}\left(\mu\sin\frac{A}{2}\right)-A`,
      (v) => 2 * asin(v[mu] * sin(v.A / 2)) - v.A,
    ],
    [
      ["A", "Angle of the prism (°)", 60, [20, 75, 1]],
      tex`2\tan^{-1}\left(\frac{\sin\frac{\delta_m}{2}}{\mu-\cos\frac{\delta_m}{2}}\right)`,
      (v) =>
        (360 / Math.PI) *
        Math.atan2(sin(v[deltaM] / 2), v[mu] - cos(v[deltaM] / 2)),
    ],
  ],
);
relation(
  "deviation-graph",
  "9.4",
  "Deviation and angle of incidence",
  "The curve falls, reaches the minimum deviation and rises again. At the lowest point the angles i₁ and i₂ are equal.",
  [
    [
      [delta, "Angle of deviation (°)", 38.462, undefined, "nonnegative"],
      tex`i-A+\sin^{-1}\left(\sin A\sqrt{\mu^{2}-\sin^{2}i}-\cos A\sin i\right)`,
      (v) =>
        v.i -
        v.A +
        asin(
          sin(v.A) * Math.sqrt(v[mu] ** 2 - sin(v.i) ** 2) -
            cos(v.A) * sin(v.i),
        ),
    ],
    [["i", "Angle of incidence (°)", 40, [30, 85, 0.5], "nonnegative"]],
    [["A", "Angle of the prism (°)", 60, [30, 60, 1]]],
    [[mu, "Refractive index", 1.5, [1.3, 1.5, 0.01]]],
  ],
  {
    formula: tex`\delta=i_1+i_2-A`,
    graph: "Angle of deviation vs angle of incidence",
    zoom: true,
  },
);
relation(
  "angular-dispersion",
  "9.5",
  "Angular dispersion",
  "The colours spread more in a thicker prism and in a glass with very different indices for violet and red.",
  [
    [
      [theta, "Angular dispersion (°)", 0.18, undefined, "nonnegative"],
      tex`A(\mu_V-\mu_R)`,
      (v) => v.A * (v[muV] - v[muR]),
    ],
    [
      ["A", "Angle of the prism (°)", 10, [1, 15, 0.5]],
      tex`\frac{\theta}{\mu_V-\mu_R}`,
      (v) => v[theta] / (v[muV] - v[muR]),
    ],
    [
      [muV, "Refractive index for violet", 1.533, [1.52, 1.7, 0.001]],
      tex`\mu_R+\frac{\theta}{A}`,
      (v) => v[muR] + v[theta] / v.A,
    ],
    [
      [muR, "Refractive index for red", 1.515, [1.5, 1.52, 0.001]],
      tex`\mu_V-\frac{\theta}{A}`,
      (v) => v[muV] - v[theta] / v.A,
    ],
  ],
  { formula: tex`\theta=\delta_V-\delta_R=A(\mu_V-\mu_R)` },
);
relation(
  "dispersive-power",
  "9.6",
  "Dispersive power",
  "The angle of the prism is not in the formula. Only the material counts.",
  [
    [
      [tex`\omega`, "Dispersive power", 0.0348, undefined, "nonnegative"],
      tex`\frac{\mu_V-\mu_R}{\mu-1}`,
      (v) => (v[muV] - v[muR]) / (v[mu] - 1),
    ],
    [
      [muV, "Refractive index for violet", 1.533, [1.52, 1.7, 0.001]],
      tex`\mu_R+\omega(\mu-1)`,
      (v) => v[muR] + v[tex`\omega`] * (v[mu] - 1),
    ],
    [
      [muR, "Refractive index for red", 1.515, [1.5, 1.52, 0.001]],
      tex`\mu_V-\omega(\mu-1)`,
      (v) => v[muV] - v[tex`\omega`] * (v[mu] - 1),
    ],
    [
      [mu, "Refractive index for yellow", 1.517, [1.5, 1.7, 0.001]],
      tex`1+\frac{\mu_V-\mu_R}{\omega}`,
      (v) => 1 + (v[muV] - v[muR]) / v[tex`\omega`],
    ],
  ],
);
ratio(
  "dispersive-power-angles",
  "9.6",
  "Dispersive power from the angles",
  "It compares the spread of the colours with the bending of the middle ray.",
  [tex`\omega`, "Dispersive power", 0.036, undefined, "nonnegative"],
  [[theta, "Angular dispersion (°)", 0.18, [0, 1, 0.01], "nonnegative"]],
  [[delta, "Deviation of the mean ray (°)", 5, [1, 15, 0.1]]],
);

relation(
  "magnifier-near",
  "10.1",
  "Simple microscope, image at D",
  "A lens with a short focal length magnifies more. This setting gives one more than the relaxed eye.",
  [
    [["M", "Magnifying power", 6], tex`1+\frac{D}{f}`, (v) => 1 + v.D / v.f],
    [
      ["f", "Focal length of the lens (cm)", 5, [1, 25, 0.5]],
      tex`\frac{D}{M-1}`,
      (v) => v.D / (v.M - 1),
    ],
    [nearPoint],
  ],
);
relation(
  "magnifier-relaxed",
  "10.1",
  "Simple microscope, image at infinity",
  "The object stands at the focus and the eye is relaxed.",
  [
    [["M", "Magnifying power", 5], tex`\frac{D}{f}`, (v) => v.D / v.f],
    [
      ["f", "Focal length of the lens (cm)", 5, [1, 25, 0.5]],
      tex`\frac{D}{M}`,
      (v) => v.D / v.M,
    ],
    [nearPoint],
  ],
);

const imageFar: Quantity = [
  "v_o",
  "Image distance from the objective (cm)",
  15,
  [5, 30, 0.5],
];
const objectNear: Quantity = [
  "u_o",
  "Object distance from the objective (cm)",
  1.5,
  [0.5, 5, 0.1],
];
const eyepiece: Quantity = [
  "f_e",
  "Focal length of the eyepiece (cm)",
  5,
  [1, 12, 0.5],
];
relation(
  "compound-near",
  "10.2",
  "Compound microscope, image at D",
  "The objective magnifies first and the eyepiece magnifies again. The two factors are multiplied.",
  [
    [
      ["M", "Magnifying power", 60],
      tex`\frac{v_o}{u_o}\left(1+\frac{D}{f_e}\right)`,
      (v) => (v.v_o / v.u_o) * (1 + v.D / v.f_e),
    ],
    [
      eyepiece,
      tex`\frac{D}{\frac{Mu_o}{v_o}-1}`,
      (v) => v.D / ((v.M * v.u_o) / v.v_o - 1),
    ],
    [
      imageFar,
      tex`\frac{Mu_o}{1+\frac{D}{f_e}}`,
      (v) => (v.M * v.u_o) / (1 + v.D / v.f_e),
    ],
    [
      objectNear,
      tex`\frac{v_o}{M}\left(1+\frac{D}{f_e}\right)`,
      (v) => (v.v_o / v.M) * (1 + v.D / v.f_e),
    ],
    [nearPoint],
  ],
);
relation(
  "compound-relaxed",
  "10.2",
  "Compound microscope, image at infinity",
  "The image of the objective lies at the focus of the eyepiece. The eye is relaxed.",
  [
    [
      ["M", "Magnifying power", 50],
      tex`\frac{v_o}{u_o}\times\frac{D}{f_e}`,
      (v) => (v.v_o / v.u_o) * (v.D / v.f_e),
    ],
    [eyepiece, tex`\frac{v_oD}{u_oM}`, (v) => (v.v_o * v.D) / (v.u_o * v.M)],
    [imageFar, tex`\frac{Mu_of_e}{D}`, (v) => (v.M * v.u_o * v.f_e) / v.D],
    [objectNear, tex`\frac{v_oD}{Mf_e}`, (v) => (v.v_o * v.D) / (v.M * v.f_e)],
    [nearPoint],
  ],
);

const objective: Quantity = [
  "f_o",
  "Focal length of the objective (cm)",
  100,
  [20, 300, 5],
];
relation(
  "telescope-near",
  "10.3",
  "Telescope, image at D",
  "The magnifying power is a little larger than for the relaxed eye.",
  [
    [
      ["M", "Magnifying power", 24],
      tex`\frac{f_o}{f_e}\left(1+\frac{f_e}{D}\right)`,
      (v) => (v.f_o / v.f_e) * (1 + v.f_e / v.D),
    ],
    [
      eyepiece,
      tex`\frac{f_o}{M-\frac{f_o}{D}}`,
      (v) => v.f_o / (v.M - v.f_o / v.D),
    ],
    [
      objective,
      tex`\frac{Mf_e}{1+\frac{f_e}{D}}`,
      (v) => (v.M * v.f_e) / (1 + v.f_e / v.D),
    ],
    [nearPoint],
  ],
);
ratio(
  "telescope-relaxed",
  "10.3",
  "Telescope, image at infinity",
  "A long objective and a short eyepiece give a large magnifying power.",
  ["M", "Magnifying power", 20],
  [objective],
  [eyepiece],
);
relation(
  "telescope-length",
  "10.3",
  "Length of the telescope",
  "In normal adjustment the two lenses share one focus, so the length is the sum of the focal lengths.",
  [
    [
      ["L", "Length of the telescope (cm)", 105],
      "f_o+f_e",
      (v) => v.f_o + v.f_e,
    ],
    [objective, "L-f_e", (v) => v.L - v.f_e],
    [eyepiece, "L-f_o", (v) => v.L - v.f_o],
  ],
);

export { experiments, modes };
export const rayOpticsFormulas = widgets();
