import { deck } from "../shared/deck";

export const flashCards = deck("electromagnetic-induction", [
  [
    [
      "Magnetic flux",
      "How many field lines cross an area.",
      [
        String.raw`$\phi=\vec{B}\cdot\vec{A}=BA\cos\theta$`,
        "θ is the angle between the area vector and B.",
        "Unit: weber (Wb) = T m²",
      ],
      [
        String.raw`$1\ \text{Wb}=10^{8}\ \text{maxwell}$. Flux is a **scalar**.`,
      ],
    ],
    [
      "Electromagnetic induction",
      "A **changing flux** makes an emf.",
      ["Steady flux: no emf.", "Closed circuit: the emf drives a current."],
      ["Dimension of flux: $[ML^{2}T^{-2}A^{-1}]$"],
    ],
  ],
  [
    [
      "Faraday's first law",
      "When is an emf induced?",
      [
        "Whenever the flux linked with a circuit **changes**.",
        "It lasts only as long as the change goes on.",
      ],
      ["No change, no emf."],
    ],
    [
      "Magnet and coil",
      "What does the galvanometer show?",
      [
        "Magnet moves in: deflection.",
        "Magnet at rest: zero.",
        "Magnet moves out: opposite deflection.",
      ],
      ["Only the **relative motion** matters."],
    ],
  ],
  [
    [
      "Faraday's second law",
      "The emf equals the rate of change of flux.",
      [
        String.raw`$\varepsilon=-\frac{d\phi}{dt}$`,
        "Faster change, larger emf.",
      ],
      ["The minus sign is Lenz's law."],
    ],
    [
      "Coil of N turns",
      "Every turn adds its own emf.",
      [String.raw`$\varepsilon=-N\frac{d\phi}{dt}$`],
      ["More turns, more emf."],
    ],
  ],
  [
    [
      "Three ways to induce an emf",
      String.raw`Change any part of $BA\cos\theta$.`,
      [
        "Change the field B.",
        "Change the area A.",
        "Change the orientation θ.",
      ],
      ["All three change the **flux**."],
    ],
    [
      "Motional emf",
      "A wire that moves across a field.",
      [
        String.raw`$|\varepsilon|=Blv$`,
        "B, l and v at right angles to each other.",
      ],
      [String.raw`It comes from $d\phi=B\,l\,dx$.`],
    ],
  ],
  [
    [
      "Lenz's law",
      "The induced current **opposes the change** of flux.",
      [
        "N-pole comes near: the near face becomes N, anticlockwise.",
        "N-pole goes away: the near face becomes S, clockwise.",
      ],
      ["Look at the coil from the side of the magnet."],
    ],
    [
      "Lenz's law and energy",
      "Where does the electrical energy come from?",
      [
        "You push against repulsion or pull against attraction.",
        "This work becomes electrical energy.",
      ],
      ["It follows from **conservation of energy**."],
    ],
  ],
  [
    [
      "Self induction",
      "A coil opposes a change of **its own** current.",
      [String.raw`$\phi=LI$`, String.raw`$\varepsilon=-L\frac{dI}{dt}$`],
      ["Key on: current is slowed down. Key off: current is kept going."],
    ],
    [
      "Self inductance L",
      "Unit: henry (H).",
      ["1 H: an emf of 1 V for a change of 1 A/s."],
      ["Dimension: $[ML^{2}T^{-2}A^{-2}]$"],
    ],
  ],
  [
    [
      "L of a long solenoid",
      "It depends only on the coil and its core.",
      [
        String.raw`$L=\frac{\mu_0N^{2}A}{l}$`,
        String.raw`With a core: $L=\frac{\mu_0\mu_rN^{2}A}{l}$`,
      ],
      ["L does **not** depend on the current."],
    ],
    [
      "Change the solenoid",
      "What happens to L?",
      [
        "Twice the turns: four times L.",
        "Twice the area: twice L.",
        "Twice the length: half of L.",
      ],
      ["An iron core makes L much larger."],
    ],
  ],
  [
    [
      "Mutual induction",
      "A changing current in one coil makes an emf in **another** coil.",
      [
        String.raw`$\phi_2=MI_1$`,
        String.raw`$\varepsilon_2=-M\frac{dI_1}{dt}$`,
      ],
      ["A steady primary current induces nothing."],
    ],
    [
      "Mutual inductance M",
      "Unit: henry (H).",
      ["1 H: 1 V in the secondary for 1 A/s in the primary."],
      ["Primary coil: with the cell. Secondary coil: with the galvanometer."],
    ],
  ],
  [
    [
      "Two coaxial solenoids",
      "One long coil inside another.",
      [String.raw`$M=\frac{\mu_0N_1N_2A}{l}$`],
      ["A is the area of the **inner** (primary) coil."],
    ],
    [
      "Steps of the derivation",
      "Three lines are enough.",
      [
        String.raw`$B_1=\frac{\mu_0N_1I_1}{l}$`,
        String.raw`$\phi_2=N_2B_1A$`,
        String.raw`$M=\frac{\phi_2}{I_1}$`,
      ],
      ["The current cancels."],
    ],
  ],
  [
    [
      "Rotating rod",
      "A rod turning about one end across B.",
      [String.raw`$\varepsilon=\frac{Blv}{2}=\frac{Bl^{2}\omega}{2}$`],
      ["The average speed is v/2."],
    ],
    [
      "AC generator",
      "Turn a coil in a field.",
      [
        String.raw`$\varepsilon=\varepsilon_0\sin\omega t$`,
        String.raw`$\varepsilon_0=NBA\omega$`,
      ],
      ["The emf is largest when the flux is **zero**."],
    ],
  ],
]);
