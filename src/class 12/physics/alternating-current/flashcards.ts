import { deck } from "../shared/deck";

export const flashCards = deck("alternating-current", [
  [
    [
      "Alternating emf",
      "Its size changes and its direction **reverses**.",
      [
        String.raw`$\varepsilon=\varepsilon_0\sin\omega t$`,
        String.raw`$I=I_0\sin\omega t$`,
      ],
      ["India: 220 V, 50 Hz."],
    ],
    [
      "Direct current",
      "Same size and same direction all the time.",
      ["Frequency is **zero**.", "Time period is **infinite**."],
      ["Its graph is a straight line."],
    ],
  ],
  [
    [
      "Mean value of AC",
      "Charge in **half a cycle** divided by T/2.",
      [String.raw`$I_m=\frac{2I_0}{\pi}=0.637\,I_0$`],
      ["Over a **full** cycle the mean is zero."],
    ],
    [
      "Mean emf",
      "The same rule for the emf.",
      [
        String.raw`$\varepsilon_m=\frac{2\varepsilon_0}{\pi}=0.637\,\varepsilon_0$`,
      ],
      [String.raw`Charge in half a cycle: $q=\frac{2I_0}{\omega}$`],
    ],
  ],
  [
    [
      "RMS value",
      "The DC that gives the **same heat**.",
      [String.raw`$I_{RMS}=\frac{I_0}{\sqrt{2}}=0.707\,I_0$`],
      ["Meters show rms values."],
    ],
    [
      "RMS emf",
      "220 V of the mains is an **rms** value.",
      [
        String.raw`$\varepsilon_{RMS}=\frac{\varepsilon_0}{\sqrt{2}}$`,
        String.raw`Peak: $\sqrt{2}\times220=311$ V`,
      ],
      [String.raw`Heat in time T: $H=\frac{I_0^{2}RT}{2}$`],
    ],
  ],
  [
    [
      "R, C and L alone",
      "Who is first: current or emf?",
      [
        "R: **in phase**.",
        "C: current **leads** by 90°.",
        "L: current **lags** by 90°.",
      ],
      ["CIVIL: in **C**, **I** before **V**; **V** before **I** in **L**."],
    ],
    [
      "Peak currents",
      "Ohm's law with the right opposition.",
      [
        String.raw`R: $I_0=\frac{\varepsilon_0}{R}$`,
        String.raw`C: $I_0=\omega C\varepsilon_0$`,
        String.raw`L: $I_0=\frac{\varepsilon_0}{\omega L}$`,
      ],
      ["All three use the peak emf."],
    ],
  ],
  [
    [
      "Reactance",
      "Opposition of L and C, in ohm.",
      [
        String.raw`$X_L=\omega L$ grows with f`,
        String.raw`$X_C=\frac{1}{\omega C}$ falls with f`,
      ],
      ["A capacitor **blocks DC**."],
    ],
    [
      "Impedance",
      "Total opposition of a series circuit.",
      [
        String.raw`$Z=\sqrt{(X_L-X_C)^{2}+R^{2}}$`,
        String.raw`$\tan\phi=\frac{X_L-X_C}{R}$`,
        String.raw`$I=\frac{V}{Z}$`,
      ],
      [String.raw`Power factor: $\cos\phi=\frac{R}{Z}$`],
    ],
  ],
  [
    [
      "Resonance",
      "It happens when $X_L=X_C$.",
      [
        String.raw`$f=\frac{1}{2\pi\sqrt{LC}}$`,
        "Z = R is **smallest**.",
        "The current is **largest**.",
      ],
      ["A radio is tuned by resonance."],
    ],
    [
      "Quality factor",
      "How **sharp** is the resonance?",
      [String.raw`$Q=\frac{1}{R}\sqrt{\frac{L}{C}}$`],
      ["Small R: high and sharp peak."],
    ],
  ],
  [
    [
      "Average power",
      "Only the part in phase counts.",
      [
        String.raw`$P=\varepsilon_{RMS}I_{RMS}\cos\phi$`,
        "R: largest power.",
        "Pure L or C: **zero** power.",
      ],
      ["Current with zero power: **wattless current**."],
    ],
    [
      "Energy in an inductor",
      "Stored in its **magnetic field**.",
      [String.raw`$U=\frac{1}{2}LI^{2}$`],
      ["The resistor alone uses up energy."],
    ],
  ],
  [
    [
      "LC oscillation",
      "Energy swings between **C** and **L**.",
      ["Capacitor full: electric energy.", "Current largest: magnetic energy."],
      [String.raw`$\omega=\frac{1}{\sqrt{LC}}$`],
    ],
    [
      "Two kinds of oscillation",
      "With and without loss.",
      [
        "Undamped: the amplitude stays the same.",
        "Damped: the amplitude gets smaller.",
      ],
      [String.raw`$\frac{d^{2}q}{dt^{2}}+\frac{q}{LC}=0$`],
    ],
  ],
  [
    [
      "Transformer",
      "Changes AC voltage by **mutual induction**.",
      [
        String.raw`$\frac{\varepsilon_S}{\varepsilon_P}=\frac{N_S}{N_P}=\frac{I_P}{I_S}=k$`,
        "k > 1: step up. k < 1: step down.",
      ],
      ["It does **not** work with DC."],
    ],
    [
      "Losses in a transformer",
      "Why is the efficiency below 100 %?",
      [
        "Hysteresis and eddy currents in the core.",
        "$I^{2}R$ loss in the copper.",
        "Flux leakage and humming.",
      ],
      [String.raw`$\eta=\frac{\varepsilon_SI_S}{\varepsilon_PI_P}$`],
    ],
  ],
  [
    [
      "AC generator",
      "Mechanical energy becomes **electrical** energy.",
      [
        "Armature, field magnet, slip rings, brushes.",
        String.raw`$\varepsilon=NBA\omega\sin\omega t$`,
      ],
      [String.raw`$\varepsilon_0=NBA\omega$`],
    ],
    [
      "Choke coil",
      "Controls AC with **little loss**.",
      [
        String.raw`$I=\frac{\varepsilon}{\omega L}$`,
        "Iron core: low (audio) frequency.",
        "Air core: high (radio) frequency.",
      ],
      ["A resistor would waste energy as heat."],
    ],
  ],
]);
