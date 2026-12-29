import { deck } from "../shared/deck";

export const flashCards = deck("moving-charges-and-magnetism", [
  [
    [
      "Oersted's experiment",
      "A **current** turns a magnetic needle.",
      [
        "Reverse the current and the needle turns the other way.",
        "Larger current or smaller distance: larger deflection.",
      ],
      ["Moving charges are a source of magnetic field."],
    ],
    [
      "SNOW rule",
      "Which way does the needle turn?",
      [
        "Current from **S**outh to **N**orth",
        "Wire **O**ver the needle",
        "North pole turns to the **W**est",
      ],
      ["Swimming rule: the north pole goes to the left hand of the swimmer."],
    ],
  ],
  [
    [
      "Magnetic field",
      "A **vector** field around magnets and currents.",
      [String.raw`$B=\frac{F}{m}$`, "Unit: tesla (T). 1 T = 10⁴ G"],
      ["Dimension: $[MT^{-2}A^{-1}]$"],
    ],
    [
      "Right hand rules",
      "Let your **right hand** show the way.",
      [
        "Straight wire: thumb along the current, fingers show the field.",
        "Loop: fingers along the current, thumb shows the field.",
      ],
      ["At the centre of a loop the field is perpendicular to its plane."],
    ],
  ],
  [
    [
      "Biot–Savart law",
      "The field of a **small piece** of current.",
      [
        String.raw`$dB=\frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^{2}}$`,
        String.raw`$\frac{\mu_0}{4\pi}=10^{-7}\ \text{T m A}^{-1}$`,
      ],
      ["Largest at 90° to the element, zero along the element."],
    ],
    [
      "Vector form",
      "The cross product gives the **direction**.",
      [
        String.raw`$d\vec B=\frac{\mu_0}{4\pi}\frac{I(d\vec l\times\vec r)}{r^{3}}$`,
      ],
      ["dB is perpendicular to both dl and r."],
    ],
  ],
  [
    [
      "Straight wire",
      "Add up all the elements.",
      [
        String.raw`$B=\frac{\mu_0I}{4\pi a}(\sin\phi_1+\sin\phi_2)$`,
        String.raw`Very long wire: $B=\frac{\mu_0I}{2\pi a}$`,
      ],
      ["The field falls as 1/a."],
    ],
    [
      "Shape of the field",
      "**Circles** around the wire.",
      [
        "The circles lie in planes perpendicular to the wire.",
        "Current towards you: anticlockwise. Away from you: clockwise.",
      ],
      ["Magnetic field lines are always closed."],
    ],
  ],
  [
    [
      "Centre of a loop",
      "Every element is at the **same distance**.",
      [
        String.raw`$B=\frac{\mu_0I}{2r}$`,
        String.raw`N turns: $B=\frac{\mu_0NI}{2r}$`,
      ],
      ["Anticlockwise current: field towards you."],
    ],
    [
      "Axis of a loop",
      "Sideways parts **cancel**.",
      [String.raw`$B=\frac{\mu_0Ia^{2}}{2(a^{2}+r^{2})^{3/2}}$`],
      ["The field is largest at the centre, r = 0."],
    ],
  ],
  [
    [
      "Ampère's circuital law",
      "Go once round a **closed loop**.",
      [String.raw`$\oint\vec B\cdot d\vec l=\mu_0I$`],
      ["Only the current through the loop counts."],
    ],
    [
      "Cylinders with current",
      "Compare **hollow** and **solid**.",
      [
        "Hollow: B = 0 inside",
        String.raw`Solid: $B=\frac{\mu_0Ir}{2\pi R^{2}}$ inside`,
      ],
      [
        String.raw`Outside both: $B=\frac{\mu_0I}{2\pi r}$. Largest at the surface.`,
      ],
    ],
  ],
  [
    [
      "Solenoid",
      "A long coil with a **uniform field** inside.",
      [
        String.raw`$B=\mu_0ni$`,
        String.raw`Near an end: $B=\frac{1}{2}\mu_0ni$`,
      ],
      ["n is the number of turns per metre."],
    ],
    [
      "Toroid",
      "A solenoid bent into a **ring**.",
      [String.raw`$B=\mu_0ni=\frac{\mu_0Ni}{2\pi r}$`],
      ["No field outside and none in the empty middle."],
    ],
  ],
  [
    [
      "Force on a moving charge",
      "The force is **sideways**.",
      [
        String.raw`$\vec F=q(\vec v\times\vec B)$`,
        String.raw`$F=qvB\sin\theta$`,
      ],
      ["It does no work, so the speed stays the same."],
    ],
    [
      "Circle and helix",
      "v at right angles gives a **circle**.",
      [
        String.raw`$r=\frac{mv}{qB}$`,
        String.raw`$T=\frac{2\pi m}{qB}$`,
        String.raw`Pitch $=\frac{2\pi mv\cos\theta}{qB}$`,
      ],
      [
        String.raw`T does not depend on the speed. Velocity filter: $v=\frac{E}{B}$`,
      ],
    ],
  ],
  [
    [
      "Force on a wire",
      "The field pushes the **drifting electrons**.",
      [String.raw`$F=iBL\sin\theta$`],
      ["Largest at 90°. Zero when the wire lies along the field."],
    ],
    [
      "Two parallel wires",
      "Same direction: **attract**. Opposite: **repel**.",
      [String.raw`$\frac{F}{L}=\frac{\mu_0i_1i_2}{2\pi r}$`],
      ["1 A in each wire, 1 m apart: 2 × 10⁻⁷ N on each metre."],
    ],
  ],
  [
    [
      "Coil in a field",
      "No net force, but a **torque**.",
      [String.raw`$\tau=NiAB\sin\theta=mB\sin\theta$`, "$m=NiA$"],
      [
        "θ is the angle between m and B. Largest torque when the plane of the coil is parallel to B.",
      ],
    ],
    [
      "Galvanometer and meters",
      "A radial field gives a **uniform scale**.",
      [
        String.raw`$\frac{\phi}{i}=\frac{NAB}{K}$`,
        String.raw`Ammeter: shunt $S=\frac{i_gG}{i-i_g}$ in parallel`,
        String.raw`Voltmeter: $R=\frac{V}{i_g}-G$ in series`,
      ],
      ["Ammeter: very small resistance. Voltmeter: very large resistance."],
    ],
  ],
]);
