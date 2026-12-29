import { deck } from "../shared/deck";

export const flashCards = deck("electric-charges-and-fields", [
  [
    [
      "Electric charge",
      "The property of matter that causes **electric forces**.",
      [
        "It is a **scalar**.",
        String.raw`$Q=It$, SI unit **coulomb** (C)`,
        String.raw`$1\ \text{C}=3\times10^{9}$ stat coulomb`,
      ],
      ["Electrostatics studies charges **at rest**."],
    ],
    [
      "Positive or negative?",
      "Only **electrons** move.",
      [
        "Loses electrons: **positive**",
        "Gains electrons: **negative**",
        "Glass and silk: glass becomes positive",
      ],
      ["Both bodies get **equal and opposite** charges."],
    ],
  ],
  [
    [
      "Conductor, insulator, semiconductor",
      "How easily does charge pass?",
      [
        "**Conductor:** many free electrons, like metals",
        "**Insulator:** almost none, like glass",
        "**Semiconductor:** conducts better when warm, like silicon",
      ],
      ["**Like** charges repel, **unlike** charges attract."],
    ],
    [
      "Three ways to charge",
      "Friction, conduction, induction.",
      [
        "**Friction:** rubbing",
        "**Conduction:** touching, same sign as the rod",
        "**Induction:** no touching, opposite sign to the rod",
      ],
      ["Induction: separate the spheres **before** you remove the rod."],
    ],
  ],
  [
    [
      "Three properties of charge",
      "Add, keep, count.",
      [
        String.raw`**Additivity:** $q=q_1+q_2+\dots+q_n$`,
        "**Conservation:** the total charge of an isolated system is constant",
        String.raw`**Quantisation:** $q=ne$`,
      ],
      [String.raw`$e=1.6\times10^{-19}$ C`],
    ],
    [
      "Charge or mass?",
      "What is different?",
      [
        "Charge can be negative, mass cannot.",
        "Charge does not depend on speed.",
        "Charge cannot exist without mass.",
      ],
      [String.raw`$1$ C is the charge of $6.25\times10^{18}$ protons.`],
    ],
  ],
  [
    [
      "Coulomb's law",
      "The force between two **point charges** at rest.",
      [
        String.raw`$F=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1q_2}{r^2}$`,
        String.raw`$k=9\times10^{9}\ \text{N m}^2\,\text{C}^{-2}$`,
        String.raw`$\varepsilon_0=8.854\times10^{-12}\ \text{C}^2\,\text{N}^{-1}\,\text{m}^{-2}$`,
      ],
      ["Double distance: **one fourth** of the force."],
    ],
    [
      "Vector form",
      "Force **on 2 due to 1**.",
      [
        String.raw`$\vec F_{21}=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1q_2}{r_{21}^2}\,\hat r_{21}$`,
        String.raw`$\vec r_{21}=\vec r_2-\vec r_1$`,
        String.raw`$\vec F_{12}=-\vec F_{21}$, Newton's third law`,
      ],
      ["It is a **central force**."],
    ],
  ],
  [
    [
      "Dielectric constant",
      "How many times does a medium weaken the force?",
      [
        String.raw`$K=\frac{\varepsilon}{\varepsilon_0}=\frac{F_0}{F_m}$`,
        "Air 1.00054, water 80, metal infinite",
      ],
      ["It has **no unit**."],
    ],
    [
      "Electric or gravitational force?",
      "Both are inverse square and central.",
      [
        "Electric: attracts **or** repels, depends on the medium",
        "Gravity: only attracts, does not depend on the medium",
      ],
      [String.raw`Electron and proton: $\frac{F_e}{F_g}=2.4\times10^{39}$`],
    ],
  ],
  [
    [
      "Superposition",
      "The total force is a **vector sum**.",
      [
        String.raw`$\vec F_1=\vec F_{12}+\vec F_{13}+\dots$`,
        "Other charges do **not** change the force of a pair.",
      ],
      ["Never add the forces like numbers. Watch the directions."],
    ],
    [
      "Two forces at an angle",
      "Use the **parallelogram law**.",
      [
        String.raw`$F=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\theta}$`,
        String.raw`$0^\circ$: sum, $180^\circ$: difference`,
      ],
      ["Three equal forces at 120° give **zero**."],
    ],
  ],
  [
    [
      "Electric field",
      "**Force per unit positive test charge.**",
      [
        String.raw`$\vec E=\frac{\vec F}{q_0}$, unit N/C or V/m`,
        String.raw`Point charge: $E=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}$`,
        "Outwards from +, inwards to −",
      ],
      ["The field does **not** depend on the test charge."],
    ],
    [
      "Charge densities",
      "Charge spread over a body.",
      [
        String.raw`Line: $\lambda=\frac{dq}{dl}$`,
        String.raw`Surface: $\sigma=\frac{dq}{dS}$`,
        String.raw`Volume: $\rho=\frac{dq}{dV}$`,
      ],
      ["On a conductor the charge sits on the **surface**."],
    ],
  ],
  [
    [
      "Field lines",
      "The **tangent** shows the direction of the field.",
      [
        "From positive to negative charges",
        "They never cross and form no closed loops.",
        "Close together: strong field",
      ],
      ["They meet a conductor at **right angles**."],
    ],
    [
      "Continuous charge",
      "Cut the body into tiny pieces and add.",
      [
        String.raw`$\vec E=\frac{1}{4\pi\varepsilon_0}\int\frac{dq}{r^2}\,\hat r$`,
        String.raw`$\vec F=q_0\vec E$`,
      ],
      ["Each piece acts like a **point charge**."],
    ],
  ],
  [
    [
      "Dipole and its field",
      String.raw`$+q$ and $-q$ at the distance $2a$.`,
      [
        String.raw`$\vec p=q\times2\vec a$, from $-q$ to $+q$`,
        String.raw`Axis: $\vec E=\frac{2k\vec p}{r^3}$`,
        String.raw`Equator: $\vec E=-\frac{k\vec p}{r^3}$`,
      ],
      ["The field falls as **1/r³**."],
    ],
    [
      "Dipole in a field",
      "The field **turns** the dipole.",
      [
        String.raw`$\tau=pE\sin\theta$, $\vec\tau=\vec p\times\vec E$`,
        String.raw`$0^\circ$: stable, $180^\circ$: unstable`,
        "Uniform field: net force zero",
      ],
      ["In a non-uniform field there is also a **net force**."],
    ],
  ],
  [
    [
      "Flux and Gauss's theorem",
      "Count the field lines through a surface.",
      [
        String.raw`$\phi_E=EA\cos\theta$, unit $\text{N m}^2\,\text{C}^{-1}$`,
        String.raw`Closed surface: $\phi_E=\frac{q}{\varepsilon_0}$`,
      ],
      ["Only the charge **inside** counts, not the shape."],
    ],
    [
      "Fields from Gauss's theorem",
      "Learn these four.",
      [
        String.raw`Wire: $\frac{\lambda}{2\pi\varepsilon_0r}$`,
        String.raw`Sheet: $\frac{\sigma}{2\varepsilon_0}$`,
        String.raw`Shell: outside $\frac{kq}{r^2}$, inside $0$`,
        String.raw`Solid sphere: inside $\frac{\rho r}{3\varepsilon_0}$`,
      ],
      [String.raw`Between two opposite sheets: $\frac{\sigma}{\varepsilon_0}$`],
    ],
  ],
]);
