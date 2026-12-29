import { deck } from "../shared/deck";

export const flashCards = deck("electrostatic-potential-and-capacitance", [
  [
    [
      "Electric potential",
      "Work to bring **unit positive charge from infinity**.",
      [
        String.raw`$V=\frac{W}{q}$`,
        "Unit: volt (V), 1 V = 1 J C⁻¹. It is a **scalar**.",
      ],
      ["Potential difference: $V_{AB}=V_A-V_B$"],
    ],
    [
      "Point charge",
      "Potential falls with **distance**.",
      [
        String.raw`$V=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r}$`,
        "Positive charge: V is positive. Negative charge: V is negative.",
      ],
      [String.raw`$V\propto\frac{1}{r}$ but $E\propto\frac{1}{r^{2}}$`],
    ],
  ],
  [
    [
      "Dipole: axis and equator",
      "Two special directions.",
      [String.raw`Axis: $V=\frac{kp}{x^{2}}$`, "Equator: **V = 0**"],
      ["At the equator V is zero, but the field is not zero."],
    ],
    [
      "Dipole: any direction",
      "Use the component of **p** towards the point.",
      [String.raw`$V=\frac{kp\cos\theta}{r^{2}}$`],
      [
        String.raw`Dipole $V\propto\frac{1}{r^{2}}$, point charge $V\propto\frac{1}{r}$`,
      ],
    ],
  ],
  [
    [
      "Many charges",
      "Add potentials as **numbers with signs**.",
      [String.raw`$V=k\sum\frac{q_i}{r_i}$`],
      ["No directions are needed, because potential is a scalar."],
    ],
    [
      "Field from potential",
      "E is the **slope** of V.",
      [
        String.raw`$E=-\frac{dV}{dr}$`,
        String.raw`$\Delta V=-\int\vec E\cdot d\vec r$`,
      ],
      ["E points where the potential decreases fastest. Unit: V m⁻¹ or N C⁻¹."],
    ],
  ],
  [
    [
      "Charged spheres",
      "What happens **inside**?",
      [
        String.raw`Conducting: $V=\frac{kQ}{R}$, constant inside`,
        String.raw`Solid insulator: $V=\frac{kQ}{2R}\left(3-\frac{r^{2}}{R^{2}}\right)$`,
      ],
      [
        String.raw`Outside both: $V=\frac{kQ}{r}$. Centre of the insulator: $1.5\,V_S$`,
      ],
    ],
    [
      "Equipotential surfaces",
      "Same **potential** at every point.",
      [
        "No work is done along the surface.",
        "E is always **perpendicular** to it.",
        "Two surfaces never cross.",
      ],
      ["Close surfaces mean a strong field."],
    ],
  ],
  [
    [
      "Energy of charges",
      "Work done to **bring the charges together**.",
      [
        String.raw`Two charges: $U=\frac{kq_1q_2}{r_{12}}$`,
        String.raw`In a field: $U=q_1V_1+q_2V_2+\frac{kq_1q_2}{r_{12}}$`,
      ],
      ["For many charges count each pair only once."],
    ],
    [
      "Dipole in a field",
      "It turns until it points along **E**.",
      [String.raw`$\tau=pE\sin\theta$`, String.raw`$U=-pE\cos\theta$`],
      ["0°: stable, lowest U. 90°: U = 0. 180°: unstable, highest U."],
    ],
  ],
  [
    [
      "Capacitance",
      "**Charge for each volt**.",
      [
        String.raw`$C=\frac{Q}{V}$, unit farad (F)`,
        String.raw`Sphere: $C=4\pi\varepsilon_0R$`,
      ],
      ["C depends on size, shape and medium, not on Q or V."],
    ],
    [
      "Parallel plates",
      "The **simplest** capacitor.",
      [
        String.raw`$E=\frac{\sigma}{\varepsilon_0}$ between the plates, 0 outside`,
        String.raw`$C=\frac{\varepsilon_0A}{d}$`,
      ],
      ["Bigger plates or a smaller gap give a larger C."],
    ],
  ],
  [
    [
      "Dielectric slab",
      "A slab **raises** the capacitance.",
      [String.raw`$C=\frac{\varepsilon_0A}{(d-t)+\frac{t}{K}}$`],
      [String.raw`Gap completely filled: $C=\frac{K\varepsilon_0A}{d}$`],
    ],
    [
      "Series and parallel",
      "Opposite to resistors.",
      [
        String.raw`Series: $\frac{1}{C_s}=\frac{1}{C_1}+\frac{1}{C_2}+\frac{1}{C_3}$, same **charge**`,
        "Parallel: $C=C_1+C_2+C_3$, same **voltage**",
      ],
      ["In series the smallest capacitor gets the largest voltage."],
    ],
  ],
  [
    [
      "Energy of a capacitor",
      "Stored in the **electric field**.",
      [
        String.raw`$U=\frac{1}{2}CV^{2}=\frac{1}{2}QV=\frac{Q^{2}}{2C}$`,
        String.raw`Energy density $u=\frac{1}{2}\varepsilon_0E^{2}$`,
      ],
      ["Double V and the energy becomes four times."],
    ],
    [
      "Conductors and sharing",
      "Inside a conductor **E = 0**.",
      [
        "Extra charge sits on the surface. V is the same everywhere.",
        String.raw`$V_{common}=\frac{C_1V_1+C_2V_2}{C_1+C_2}$`,
      ],
      [
        "Charge is conserved when it is shared, but some energy is lost as heat.",
      ],
    ],
  ],
  [
    [
      "Polar or non-polar?",
      "Where are the **centres of + and − charge**?",
      [
        "Polar: apart, e.g. HCl, NH₃, H₂O",
        "Non-polar: together, e.g. N₂, O₂, CO₂, CH₄",
      ],
      ["In a field both kinds become polarised."],
    ],
    [
      "K, χ and strength",
      "A dielectric **weakens** the field inside it.",
      [
        String.raw`$K=\frac{E_0}{E}=1+\chi$`,
        String.raw`$P=\varepsilon_0\chi E$`,
      ],
      [
        "**Dielectric strength** is the largest field before breakdown. Air: 3 × 10⁶ V m⁻¹.",
      ],
    ],
  ],
  [
    [
      "Zero potential",
      "Unlike charges have **two** zero points on their line.",
      [
        String.raw`Between: $\frac{q_1}{x}=\frac{|q_2|}{d-x}$`,
        String.raw`Outside: $\frac{q_1}{x}=\frac{|q_2|}{x-d}$`,
      ],
      ["The outside point lies beyond the smaller charge."],
    ],
    [
      "Battery on or off?",
      "What stays the same when a slab goes in?",
      [
        "Battery connected: **V** stays, Q grows K times",
        "Battery removed: **Q** stays, V falls K times",
      ],
      ["In both cases C becomes K times larger."],
    ],
  ],
]);
