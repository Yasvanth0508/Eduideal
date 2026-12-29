import { deck } from "../shared/deck";

export const flashCards = deck("current-electricity", [
  [
    [
      "Electric current",
      "The **rate of flow of charge**.",
      [
        String.raw`$I=\frac{Q}{t}$`,
        "Unit: ampere (A). One ampere is one coulomb each second.",
      ],
      ["Current has a direction in a wire, but it is a **scalar**."],
    ],
    [
      "Counting electrons",
      "Charge comes in packets of **e**.",
      [
        String.raw`$Q=ne$ and $I=\frac{ne}{t}$`,
        String.raw`$e=1.6\times10^{-19}\ \text{C}$`,
      ],
      ["Change minutes to seconds and μC to C first."],
    ],
  ],
  [
    [
      "Ohm's law",
      "At constant temperature, **V is proportional to I**.",
      ["$V=IR$", "The V–I graph is a straight line through the origin."],
      ["The law holds only while physical conditions stay the same."],
    ],
    [
      "Resistance",
      "The **opposition** to the flow of current.",
      [String.raw`$R=\frac{V}{I}$`, "Unit: ohm (Ω)"],
      [String.raw`Dimension: $[ML^{2}T^{-3}A^{-2}]$`],
    ],
  ],
  [
    [
      "Resistance and shape",
      "Long, thin wires resist more.",
      [
        String.raw`$R=\frac{\rho l}{A}$`,
        "**Resistivity ρ** depends on the material and temperature only. Unit: Ω m",
      ],
      ["Double the length and R doubles. Double the area and R becomes half."],
    ],
    [
      "J, G and σ",
      "Three partners of I, R and ρ.",
      [
        String.raw`Current density $J=\frac{I}{A}$ (vector, A m⁻²)`,
        String.raw`Conductance $G=\frac{1}{R}$ (S)`,
        String.raw`Conductivity $\sigma=\frac{1}{\rho}$ (S m⁻¹)`,
      ],
      ["Good conductor: small ρ, large σ."],
    ],
  ],
  [
    [
      "Vector form of Ohm's law",
      "**J** points along **E**.",
      [String.raw`$\vec J=\sigma\vec E$`, String.raw`$\vec E=\rho\vec J$`],
      [
        "Wire-wound resistors use manganin, constantan or nichrome because they hardly change with temperature.",
      ],
    ],
    [
      "Colour code",
      "**B B R O Y G B V G W** stands for 0 to 9.",
      ["Bands 1 and 2: digits", "Band 3: power of ten", "Band 4: tolerance"],
      ["Gold ±5 %, silver ±10 %, no band ±20 %."],
    ],
  ],
  [
    [
      "Drift velocity",
      "The small **average velocity** electrons gain against the field.",
      [String.raw`$V_d=\frac{eE\tau}{m}$`, "$I=enAV_d$"],
      [
        "Drift is about 10⁻⁴ m/s. Thermal speed is about 10⁵ m/s, but its average velocity is zero.",
      ],
    ],
    [
      "Mobility",
      "Drift velocity for **unit electric field**.",
      [String.raw`$\mu=\frac{V_d}{E}=\frac{e\tau}{m}$`, "Unit: m² V⁻¹ s⁻¹"],
      [
        "Carriers: electrons in metals, ions in electrolytes, electrons and holes in semiconductors.",
      ],
    ],
  ],
  [
    [
      "Resistivity and temperature",
      "Two things decide ρ: **n** and **τ**.",
      [
        String.raw`$\rho=\frac{m}{ne^{2}\tau}$`,
        String.raw`$R_t=R_0(1+\alpha\Delta t)$`,
      ],
      [
        "Metals: α is positive. Semiconductors: α is negative. Alloys: α is almost zero.",
      ],
    ],
    [
      "Ohmic or not?",
      "Look at the **V–I graph**.",
      [
        "Ohmic: straight line through the origin",
        "Non-ohmic: curved, depends on the sign of V, or not unique (GaAs)",
      ],
      ["A p–n junction, a thyristor and a water voltameter are non-ohmic."],
    ],
  ],
  [
    [
      "emf and terminal voltage",
      "**emf** is the voltage of a cell when no current flows.",
      [
        String.raw`Supplying current: $V=\mathcal{E}-Ir$`,
        String.raw`Being charged: $V=\mathcal{E}+Ir$`,
      ],
      [
        String.raw`$I=\frac{\mathcal{E}}{R+r}$ and $r=R\left(\frac{\mathcal{E}}{V}-1\right)$`,
      ],
    ],
    [
      "Series and parallel",
      "Same **current** or same **voltage**?",
      [
        "Series: same current, $R_s=R_1+R_2+R_3$",
        String.raw`Parallel: same voltage, $\frac{1}{R_p}=\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3}$`,
      ],
      [
        "Series total is more than the largest. Parallel total is less than the smallest.",
      ],
    ],
  ],
  [
    [
      "Kirchhoff's laws",
      "Two **conservation laws** for circuits.",
      [
        String.raw`Junction rule: $\sum I=0$ (charge)`,
        String.raw`Loop rule: $\sum\Delta V=0$ (energy)`,
      ],
      [
        "Along the current, a resistor gives **−IR**. From − to + a cell gives **+ε**.",
      ],
    ],
    [
      "Groups of cells",
      "Match the group to the external resistance.",
      [
        String.raw`Series: $I=\frac{n\mathcal{E}}{R+nr}$`,
        String.raw`Parallel: $I=\frac{m\mathcal{E}}{mR+r}$`,
        String.raw`Mixed: $I=\frac{mn\mathcal{E}}{mR+nr}$`,
      ],
      [
        String.raw`Mixed grouping gives the most current when $R=\frac{nr}{m}$.`,
      ],
    ],
  ],
  [
    [
      "Heat and power",
      "Electrons lose energy to the ions, so the wire gets **hot**.",
      ["$H=I^{2}Rt$", String.raw`$P=VI=I^{2}R=\frac{V^{2}}{R}$`],
      [String.raw`$1\ \text{kWh}=3.6\times10^{6}\ \text{J}$`],
    ],
    [
      "Bulbs and maximum power",
      "Which bulb is brightest?",
      [
        "Series: the **lowest** wattage bulb glows most",
        "Parallel: the **highest** wattage bulb glows most",
      ],
      [
        String.raw`Output is highest when $R=r$: $P_{max}=\frac{\mathcal{E}^{2}}{4r}$, at 50 % efficiency.`,
      ],
    ],
  ],
  [
    [
      "Balanced bridge",
      "**No current** in the galvanometer.",
      [
        String.raw`$\frac{P}{Q}=\frac{R}{S}$`,
        "B and D are then at the same potential.",
      ],
      ["Three known resistances give the fourth."],
    ],
    [
      "Problem checklist",
      "Pick the right relation first.",
      [
        String.raw`Hot wire: $\alpha=\frac{R_2-R_1}{R_1(t_2-t_1)}$`,
        String.raw`Largest current of a cell: $I_{max}=\frac{\mathcal{E}}{r}$`,
      ],
      [
        "While charging, the net emf is the supply voltage minus the battery emf.",
      ],
    ],
  ],
]);
