import { deck } from "../shared/deck";

export const flashCards = deck("atoms", [
  [
    [
      "The atom",
      "How small is it?",
      [
        "Smallest particle that takes part in reactions",
        "Size: about $10^{-10}$ m",
        "Neutral: equal positive and negative charge",
      ],
      ["An atom contains **equal** amounts of both charges."],
    ],
    [
      "Thomson model",
      "A **plum pudding** or a **watermelon**.",
      [
        "Positive charge is spread through the whole atom.",
        "Electrons sit in it like seeds.",
      ],
      ["No nucleus in this model. It was proved **wrong**."],
    ],
  ],
  [
    [
      "Gold foil experiment",
      String.raw`$\alpha$-particles are shot at a thin gold foil.`,
      [
        "Lead bricks make a narrow beam.",
        "A screen that can be turned shows small flashes.",
        "Done by Geiger and Marsden in 1911",
      ],
      ["The apparatus is in a **vacuum**."],
    ],
    [
      "What was seen?",
      "Three observations, three conclusions.",
      [
        "Most pass straight: the atom is mostly **empty**.",
        String.raw`0.14% turn by more than $1^{\circ}$: a **positive** centre repels them.`,
        String.raw`1 in 8000 turns by more than $90^{\circ}$: the centre is tiny and **dense**.`,
      ],
      ["The experiment discovered the **nucleus**."],
    ],
  ],
  [
    [
      "Rutherford's atom",
      "A tiny sun with planets.",
      [
        "Atom: $10^{-10}$ m",
        "Nucleus: $10^{-15}$ to $10^{-14}$ m",
        "Electrons revolve around the nucleus.",
      ],
      ["Atom : nucleus = stadium : pea"],
    ],
    [
      "Two drawbacks",
      "Why did the model fail?",
      [
        "**Stability:** a revolving electron should radiate and fall into the nucleus.",
        "**Spectrum:** it should give a continuous spectrum, but atoms give lines.",
      ],
      ["Accelerated charge = radiation"],
    ],
  ],
  [
    [
      "Closest approach",
      String.raw`The head-on $\alpha$-particle **stops** for a moment.`,
      [
        "Kinetic energy → potential energy",
        String.raw`$r_0=\frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{E}$`,
      ],
      ["Double the energy = half the distance"],
    ],
    [
      "Impact parameter",
      String.raw`How far from the centre line does the $\alpha$-particle fly?`,
      [
        String.raw`$b=\frac{1}{4\pi\varepsilon_0}\frac{Ze^2\cot(\theta/2)}{\frac{1}{2}mv^2}$`,
        "Small $b$: large angle",
        "Large $b$: almost straight",
      ],
      [String.raw`$b=0$ gives $\theta=180^{\circ}$`],
    ],
  ],
  [
    [
      "Force on the electron",
      "The electric pull **is** the centripetal force.",
      [
        String.raw`$\frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2}=\frac{mv^2}{r}$`,
        String.raw`$r=\frac{e^2}{4\pi\varepsilon_0mv^2}$`,
      ],
      ["Smaller orbit = faster electron"],
    ],
    [
      "Energies in an orbit",
      "One is positive, two are negative.",
      [
        String.raw`$K=\frac{e^2}{8\pi\varepsilon_0r}$`,
        String.raw`$U=-\frac{e^2}{4\pi\varepsilon_0r}$`,
        String.raw`$E=-\frac{e^2}{8\pi\varepsilon_0r}$`,
      ],
      ["Negative total energy = **bound** electron"],
    ],
  ],
  [
    [
      "Bohr's three postulates",
      "Three new rules.",
      [
        "Stationary orbits: **no radiation**",
        String.raw`Allowed orbits: $mvr=\frac{nh}{2\pi}$`,
        String.raw`Jumps: $E_2-E_1=h\nu$`,
      ],
      ["Light appears only when the electron **jumps**."],
    ],
    [
      "Bohr radius",
      "How large are the orbits?",
      [
        String.raw`$r=0.529\times\frac{n^2}{Z}$ Å`,
        "Ratio 1 : 4 : 9 : 16",
        String.raw`De Broglie: $2\pi r=n\lambda$, whole waves only`,
      ],
      [String.raw`$r\propto n^2$ and $r\propto\frac{1}{Z}$`],
    ],
  ],
  [
    [
      "Velocity and energy",
      "Both depend only on $Z$ and $n$.",
      [
        String.raw`$v=2.188\times10^{6}\times\frac{Z}{n}$ m/s`,
        String.raw`$E_n=-13.6\times\frac{Z^2}{n^2}$ eV`,
      ],
      [String.raw`$v\propto\frac{1}{n}$, $E\propto-\frac{1}{n^2}$`],
    ],
    [
      "Energy levels of hydrogen",
      "A staircase whose steps get smaller.",
      [
        "$n=1$: $-13.6$ eV, ground state",
        "$n=2$: $-3.40$ eV",
        "$n=3$: $-1.51$ eV",
        String.raw`$n=\infty$: $0$ eV, free`,
      ],
      ["T.E. = P.E./2 = −K.E.", "Ionisation energy: **13.6 eV**"],
    ],
  ],
  [
    [
      "Two kinds of spectra",
      "Bright lines or dark lines?",
      [
        "**Emission:** bright lines on a dark background",
        "**Absorption:** dark lines on a bright background",
      ],
      ["The lines lie at the **same** wavelengths."],
    ],
    [
      "Rydberg formula",
      "It gives every line of hydrogen.",
      [
        String.raw`$\frac{1}{\lambda}=R\left[\frac{1}{n_1^2}-\frac{1}{n_2^2}\right]$`,
        String.raw`$R=1.097\times10^{7}\ \text{m}^{-1}$`,
      ],
      ["$n_1$ = final shell, $n_2$ = initial shell"],
    ],
  ],
  [
    [
      "Five series",
      "Look at the **final** level.",
      [
        "1 Lyman: ultraviolet",
        "2 Balmer: visible",
        "3 Paschen, 4 Brackett, 5 Pfund: infrared",
      ],
      ["**L**ittle **B**oys **P**lay **B**all **P**roperly"],
    ],
    [
      "Balmer lines",
      "The only series we can see.",
      [
        String.raw`$H_\alpha$: 6563 Å, red, $3\to2$`,
        String.raw`$H_\beta$: 4861 Å, blue-green, $4\to2$`,
        String.raw`$H_\gamma$: 4340 Å, violet, $5\to2$`,
      ],
      ["Series limit: 3646 Å"],
    ],
  ],
  [
    [
      "Where Bohr's model works",
      "Only for **one** electron.",
      ["H, He⁺, Li²⁺: correct", "He and all larger atoms: fails"],
      ["It leaves out the force **between electrons**."],
    ],
    [
      "What it cannot explain",
      "Three open questions.",
      [
        "Fine structure: one line is really several lines",
        "Why circles and not ellipses?",
        "Why are some lines brighter?",
      ],
      ["**Quantum mechanics** gives the answers."],
    ],
  ],
]);
