import { deck } from "../shared/deck";

export const flashCards = deck("magnetism-and-matter", [
  [
    [
      "Bar magnet",
      "Two poles that **cannot be separated**.",
      [
        "Like poles repel, unlike poles attract.",
        "A free magnet points north–south.",
      ],
      ["A single pole (monopole) does not exist."],
    ],
    [
      "Cut and test",
      "What happens when you **cut** it?",
      [
        "Across the length: same pole strength, half the moment.",
        "Along the length: half the pole strength, half the moment.",
      ],
      ["**Repulsion** is the surer test of magnetism."],
    ],
  ],
  [
    [
      "Dipole moment",
      "Pole strength times **magnetic length**.",
      [String.raw`$M=m\times2l$`, "Direction: from S to N. Unit: A m²"],
      ["Current loop: $M=IA$"],
    ],
    [
      "Force between poles",
      "Coulomb's law for magnets.",
      [String.raw`$F=\frac{\mu_0}{4\pi}\frac{m\,m_0}{r^{2}}$`],
      [
        String.raw`Magnetic length $\approx\frac{5}{6}$ of the length of the bar.`,
      ],
    ],
  ],
  [
    [
      "Field lines",
      "They always form **closed loops**.",
      [
        "Outside: N to S. Inside: S to N.",
        "The tangent shows the direction of B.",
        "Crowded lines mean a strong field.",
      ],
      ["Two field lines never cross."],
    ],
    [
      "Field intensity",
      "Force on a **unit north pole**.",
      [String.raw`$B=\frac{\mu_0m}{4\pi r^{2}}$`],
      ["Unit: tesla (T)"],
    ],
  ],
  [
    [
      "On the axis",
      "Along the magnet, **same direction** as M.",
      [
        String.raw`$B=\frac{\mu_0}{4\pi}\frac{2Mr}{(r^{2}-l^{2})^{2}}$`,
        String.raw`Short magnet: $B=\frac{\mu_0}{4\pi}\frac{2M}{r^{3}}$`,
      ],
      ["Axial field = 2 × equatorial field."],
    ],
    [
      "On the equator",
      "Across the magnet, **opposite** to M.",
      [
        String.raw`$B=\frac{\mu_0}{4\pi}\frac{M}{(r^{2}+l^{2})^{3/2}}$`,
        String.raw`Short magnet: $B=\frac{\mu_0}{4\pi}\frac{M}{r^{3}}$`,
      ],
      ["Both fields fall as 1/r³."],
    ],
  ],
  [
    [
      "Torque",
      "No net force, only a **turn**.",
      [
        String.raw`$\tau=MB\sin\theta$`,
        String.raw`$\vec\tau=\vec M\times\vec B$`,
      ],
      ["Largest at 90°, zero at 0° and 180°."],
    ],
    [
      "Energy",
      "Zero when M is **perpendicular** to B.",
      [String.raw`$U=-MB\cos\theta=-\vec M\cdot\vec B$`],
      ["0°: lowest, stable. 180°: highest, unstable."],
    ],
  ],
  [
    [
      "Gauss's law",
      "Count the lines through a **closed surface**.",
      [
        String.raw`$\oint\vec B\cdot d\vec S=0$`,
        "As many lines leave as enter.",
      ],
      ["The net magnetic flux is always zero."],
    ],
    [
      "Why zero?",
      "There are no **monopoles**.",
      ["Poles always come in pairs of equal strength."],
      ["Electric flux can be non-zero, because single charges exist."],
    ],
  ],
  [
    [
      "Three elements",
      "They describe the field of the earth at a **place**.",
      [
        "**Declination**: angle between the geographic and magnetic meridians",
        "**Dip δ**: angle of the field with the horizontal",
        "**Horizontal component** H",
      ],
      ["Dip is 0° at the magnetic equator and 90° at the magnetic poles."],
    ],
    [
      "Parts of the field",
      "A right **triangle**.",
      [
        String.raw`$H=R\cos\delta$, $V=R\sin\delta$`,
        String.raw`$\tan\delta=\frac{V}{H}$, $R=\sqrt{H^{2}+V^{2}}$`,
      ],
      ["At δ = 45° the two parts are equal."],
    ],
  ],
  [
    [
      "B, H and I",
      "The coil gives **H**, the material adds **I**.",
      [
        "$H=nI_{coil}$ (A m⁻¹)",
        String.raw`$I=\frac{M}{V}=\frac{m}{A}$`,
        String.raw`$B=\mu_0(H+I)$`,
      ],
      ["H does not depend on the core."],
    ],
    [
      "μ and χ",
      "How a material **responds**.",
      [String.raw`$\mu=\frac{B}{H}$`, String.raw`$\chi_m=\frac{I}{H}$`],
      [String.raw`$\mu_r=\frac{\mu}{\mu_0}=1+\chi_m$`],
    ],
  ],
  [
    [
      "Dia and para",
      "Weak effects in **opposite** directions.",
      [
        "Dia: repelled, χ small and negative, relative μ < 1. Water, Cu, Si",
        "Para: attracted, χ small and positive, relative μ > 1. Al, Na",
      ],
      [
        String.raw`Curie's law for para: $\chi_m\propto\frac{1}{T}$. Dia does not depend on T.`,
      ],
    ],
    [
      "Ferromagnetic",
      "**Domains** line up.",
      [
        "Strongly attracted. χ very large, relative μ often above 1000.",
        "Iron, cobalt, nickel",
      ],
      ["Above the Curie temperature it becomes paramagnetic."],
    ],
  ],
  [
    [
      "Reading the loop",
      "**B lags behind H**.",
      [
        "**Retentivity**: B left at H = 0",
        "**Coercivity**: reverse H that makes B = 0",
      ],
      ["The area of the loop is the energy lost in one cycle."],
    ],
    [
      "Soft iron or steel?",
      "Tall and narrow, or **short and wide**.",
      [
        "Soft iron: small coercivity, for electromagnets and transformer cores",
        "Steel: large coercivity, for permanent magnets",
      ],
      ["Small loop area means small loss."],
    ],
  ],
]);
