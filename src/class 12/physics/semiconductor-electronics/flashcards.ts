import { deck } from "../shared/deck";

export const flashCards = deck("semiconductor-electronics", [
  [
    [
      "Three kinds of solids",
      "Sorted by their **resistivity**.",
      [
        String.raw`Metals: $10^{-2}$ to $10^{-8}\ \Omega$ m`,
        String.raw`Semiconductors: $10^{-5}$ to $10^{6}\ \Omega$ m`,
        String.raw`Insulators: $10^{11}$ to $10^{19}\ \Omega$ m`,
      ],
      ["Semiconductors lie **in the middle**."],
    ],
    [
      "Conductivity",
      "How well does it conduct?",
      [String.raw`$\sigma=\frac{1}{\rho}$, unit S/m`],
      ["Low resistivity = high conductivity."],
    ],
  ],
  [
    [
      "Energy bands",
      "Many close energy levels form a **band**.",
      [
        "**Valence band:** valence electrons",
        "**Conduction band:** free electrons",
      ],
      ["Only electrons in the conduction band are free."],
    ],
    [
      "Energy gap",
      "The gap **between** the two bands.",
      [String.raw`$E_g=E_C-E_V$`, "No electron can stay inside the gap."],
      ["It is the energy that sets an electron free."],
    ],
  ],
  [
    [
      "The gap decides",
      "Look at the size of the gap.",
      [
        String.raw`Metal: $E_g\approx0$, bands overlap`,
        String.raw`Semiconductor: $E_g<3$ eV`,
        String.raw`Insulator: $E_g>3$ eV`,
      ],
      ["Diamond 5.4 eV, Si 1.1 eV, Ge 0.72 eV"],
    ],
    [
      "Effect of heat",
      "A semiconductor **likes warmth**.",
      [
        "0 K: no free electrons, an insulator",
        "Warmer: more free electrons, less resistance",
      ],
      ["In a metal the resistance **increases** with temperature."],
    ],
  ],
  [
    [
      "Intrinsic semiconductor",
      "A **pure** semiconductor.",
      [
        String.raw`$n_e=n_h=n_i$`,
        String.raw`$I=I_e+I_h$`,
        "Low conductivity at room temperature",
      ],
      ["No majority carriers. Net charge is zero."],
    ],
    [
      "Hole",
      "An **empty place** in a bond.",
      [
        String.raw`It acts like a charge $+e$.`,
        "It moves when a neighbour's electron jumps in.",
      ],
      ["Each broken bond gives one electron and one hole."],
    ],
  ],
  [
    [
      "Doping",
      "Add a few impurity atoms to a pure crystal.",
      [
        "Pentavalent atom: **donor**, gives an electron",
        "Trivalent atom: **acceptor**, makes a hole",
        String.raw`$n_e\,n_h=n_i^{2}$`,
      ],
      ["A few atoms in a million are enough."],
    ],
    [
      "Fermi level",
      "Highest occupied level at **0 K**.",
      [
        "Pure: middle of the gap",
        "n-type: near the conduction band",
        "p-type: near the valence band",
      ],
      ["It moves towards the majority carriers' band."],
    ],
  ],
  [
    [
      "P-type",
      "Doped with a **trivalent** atom: B, Al, In.",
      [
        "Majority carriers: **holes**",
        "Acceptor level just above the valence band",
      ],
      ["The crystal is still **neutral**."],
    ],
    [
      "N-type",
      "Doped with a **pentavalent** atom: P, As, Sb.",
      [
        "Majority carriers: **electrons**",
        "Donor level just below the conduction band",
      ],
      ["It conducts better than an equally doped p-type."],
    ],
  ],
  [
    [
      "Depletion region",
      "No free carriers near the junction.",
      [
        "Holes diffuse p → n, electrons n → p.",
        "Negative ions on the p-side, positive ions on the n-side",
        String.raw`Width about $10^{-7}$ m`,
      ],
      ["Equilibrium: diffusion current = drift current"],
    ],
    [
      "Potential barrier",
      "It **stops** the diffusion.",
      ["Si: about 0.7 V", "Ge: about 0.3 V", String.raw`$E=\frac{V_B}{d}$`],
      ["The field points from the n-side to the p-side."],
    ],
  ],
  [
    [
      "Forward bias",
      "Plus to **p**, minus to **n**.",
      [
        "The depletion region becomes narrow.",
        String.raw`Barrier: $V_B-V$`,
        "Large current, some mA",
      ],
      ["The diode conducts. Its resistance is small."],
    ],
    [
      "Reverse bias",
      "Plus to **n**, minus to **p**.",
      [
        "The depletion region becomes wide.",
        String.raw`Barrier: $V_B+V$`,
        "Tiny current of minority carriers",
      ],
      ["The diode blocks. Its resistance is very large."],
    ],
  ],
  [
    [
      "V-I characteristic",
      "A **one-way** road for current.",
      [
        "**Knee voltage:** the current starts to rise fast.",
        "**Reverse saturation current:** small and constant",
      ],
      ["Knee: Si 0.7 V, Ge 0.3 V"],
    ],
    [
      "Breakdown and resistance",
      "Too much reverse voltage is dangerous.",
      [
        "At the **breakdown voltage** the current rises abruptly.",
        String.raw`Dynamic resistance: $r_d=\frac{\Delta V}{\Delta I}$`,
      ],
      ["Always limit the current through a diode."],
    ],
  ],
  [
    [
      "Rectifier",
      "It changes **AC into DC**.",
      [
        String.raw`Half wave: 1 diode, $V_{dc}=\frac{V_m}{\pi}$, 40.6%`,
        String.raw`Full wave: 2 diodes, $V_{dc}=\frac{2V_m}{\pi}$, 81.2%`,
      ],
      [String.raw`Output frequency: $f$ for half wave, $2f$ for full wave`],
    ],
    [
      "Filter",
      "It makes pulsating DC **steady**.",
      [
        "Capacitor parallel to the load",
        "Inductor in series with the load",
        String.raw`$\tau=R_LC$ should be large.`,
      ],
      ["The capacitor fills the gaps between the pulses."],
    ],
  ],
]);
