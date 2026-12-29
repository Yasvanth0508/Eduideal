import { deck } from "../shared/deck";

export const flashCards = deck("nuclei", [
  [
    [
      "Symbol of a nucleus",
      String.raw`Written as $^{A}_{Z}\text{X}$.`,
      [
        "**Z**, atomic number: protons",
        "**A**, mass number: protons + neutrons",
        String.raw`Neutrons: $N=A-Z$`,
      ],
      [String.raw`$^{197}_{79}\text{Au}$: 79 protons, 118 neutrons`],
    ],
    [
      "Nucleon",
      "A **proton** or a **neutron**.",
      [
        "Proton: charge +e, 1.00727 u",
        "Neutron: no charge, 1.00866 u",
        "Neutron found by **Chadwick**, 1932",
      ],
      ["The nucleus holds more than **99.9 %** of the mass."],
    ],
  ],
  [
    [
      "Isotopes",
      "Same **protons**, different neutrons.",
      [String.raw`$^{12}_{6}\text{C},\ ^{13}_{6}\text{C},\ ^{14}_{6}\text{C}$`],
      ["Same element, **same chemistry**."],
    ],
    [
      "Isobars and isotones",
      "What is equal?",
      [
        String.raw`**Isobars:** same A, like $^{14}_{6}\text{C}$ and $^{14}_{7}\text{N}$`,
        String.raw`**Isotones:** same N, like $^{12}_{5}\text{B}$ and $^{13}_{6}\text{C}$`,
      ],
      ["A **nuclide** is one kind of nucleus with fixed Z and N."],
    ],
  ],
  [
    [
      "Atomic mass unit",
      String.raw`$\frac{1}{12}$ of the mass of a **carbon-12** atom.`,
      [
        String.raw`$1\ \text{u}=1.6605\times10^{-27}$ kg`,
        String.raw`$1\ \text{u}=931.5\ \text{MeV}/c^{2}$`,
      ],
      ["A mass spectrometer measures atomic masses."],
    ],
    [
      "Nuclear radius",
      "The volume grows with the number of nucleons.",
      [
        String.raw`$R=R_0A^{1/3}$`,
        String.raw`$R_0=1.2$ fm $=1.2\times10^{-15}$ m`,
      ],
      ["8 times the nucleons = only **2 times** the radius."],
    ],
  ],
  [
    [
      "Nuclear density",
      "The **same** for all nuclei.",
      [
        String.raw`$\rho=\frac{3m}{4\pi R_0^{3}}$`,
        String.raw`$\rho\approx2.3\times10^{17}$ kg/m³`,
      ],
      ["It does not depend on A. A **neutron star** is similar."],
    ],
    [
      "Stability and decay",
      "Look at the ratio of neutrons to protons.",
      [
        "Light nuclei: about 1 : 1",
        "Heavy nuclei: about 3 : 2",
        String.raw`Unstable nuclei give out $\alpha$, $\beta$ or $\gamma$`,
      ],
      ["Radioactivity: discovered by **Becquerel**, 1896."],
    ],
  ],
  [
    [
      "Valley of stability",
      "The narrow band of stable nuclei in the N-Z graph.",
      [
        String.raw`Light nuclei: on the line $N=Z$`,
        String.raw`Heavy nuclei: above the line, $N>Z$`,
      ],
      ["Unstable nuclei decay **towards** the valley."],
    ],
    [
      "Binding energy",
      "Energy to pull a nucleus **completely apart**.",
      [
        "The same energy is released when it forms.",
        String.raw`$E=mc^{2}$: 1 g gives $9\times10^{13}$ J`,
      ],
      ["The nucleus is **lighter** than its parts."],
    ],
  ],
  [
    [
      "Per nucleon",
      "The best measure of stability.",
      [String.raw`$E_{bn}=\frac{E_b}{A}$`],
      ["Larger value = **more stable** nucleus."],
    ],
    [
      "The curve",
      "It climbs, reaches a peak and falls slowly.",
      [
        "Peak: **iron**, A = 56, about 8.75 MeV",
        "Flat, about 8 MeV, for A from 30 to 170",
        "Uranium-238: about 7.6 MeV",
      ],
      ["Fusion from the left, fission from the right: **both go up**."],
    ],
  ],
  [
    [
      "Mass defect",
      "Mass of the parts minus mass of the nucleus.",
      [
        String.raw`$\Delta m=[Zm_p+(A-Z)m_n]-M$`,
        String.raw`$E_b=\Delta m\times931.5$ MeV`,
      ],
      [String.raw`$^{16}\text{O}$: 0.13691 u gives 127.5 MeV`],
    ],
    [
      "Nuclear force",
      "The **strongest** force in nature.",
      [
        "Short range: a few femtometres",
        "Charge independent: pp = pn = nn",
        "No inverse square law",
        "Below 0.8 fm it repels",
      ],
      ["Saturation: only near neighbours attract each other."],
    ],
  ],
  [
    [
      "Fission",
      "A **heavy** nucleus splits.",
      [
        String.raw`$^{235}\text{U}+n\rightarrow{}^{141}\text{Ba}+{}^{92}\text{Kr}+3n$`,
        "About **200 MeV** for each nucleus",
      ],
      ["Used in reactors and atom bombs."],
    ],
    [
      "Fusion",
      "**Light** nuclei join.",
      [
        String.raw`$^{2}\text{H}+{}^{3}\text{H}\rightarrow{}^{4}\text{He}+n$, 17.6 MeV`,
        String.raw`Sun: $4\ ^{1}\text{H}\rightarrow{}^{4}\text{He}$, 26.7 MeV`,
      ],
      ["It needs a **very high temperature**."],
    ],
  ],
  [
    [
      "Fission or fusion?",
      "Which one gives more energy?",
      [
        "One reaction: fission, 200 MeV against 17.6 MeV",
        "**One kilogram:** fusion, about 4 times more",
      ],
      ["Per nucleon: 0.85 MeV against 3.5 MeV"],
    ],
    [
      "Chain reaction",
      "Neutrons split more and more nuclei.",
      [
        "**Uncontrolled:** neutrons multiply, atom bomb",
        "**Controlled:** one neutron goes on, reactor",
      ],
      ["Control rods **absorb** neutrons."],
    ],
  ],
  [
    [
      "How a reactor makes electricity",
      "Principle: **controlled fission**.",
      [
        "Fission makes heat",
        "Heat makes steam",
        "Steam turns the turbine and the generator",
      ],
      ["Rods in = slower. Rods out = faster."],
    ],
    [
      "More uses",
      "A reactor is also a source of **neutrons**.",
      [
        "Research in physics and materials",
        "Radioisotopes for medicine, agriculture and industry",
      ],
      [String.raw`Fusion reactors need a plasma of about $10^{8}$ K.`],
    ],
  ],
]);
