import { deck } from "../shared/deck";

export const flashCards = deck("wave-optics", [
  [
    [
      "What is a wavefront?",
      "All points of a wave which vibrate in the **same phase**.",
      [
        "Points on one wavefront are equally far from the source.",
        "Energy travels **perpendicular** to the wavefront.",
      ],
      [String.raw`Distance between two successive wavefronts: $\lambda$`],
    ],
    [
      "Three types of wavefront",
      "The **source** decides the shape.",
      [
        "Point source: **spherical**",
        "Line source or slit: **cylindrical**",
        "Source very far away: **plane**",
      ],
      ["Starlight reaches the Earth with a plane wavefront."],
    ],
  ],
  [
    [
      "Ray and wavefront",
      "A ray is the **normal** to the wavefront.",
      [
        "It points in the direction in which the light travels.",
        "It is also called the **wave normal**.",
        "Phase difference on one wavefront: **zero**",
      ],
      ["Ray and wavefront always meet at 90°."],
    ],
    [
      "Lenses and wavefronts",
      "Glass **delays** the wavefront where it is thick.",
      [
        "**Convex lens:** the middle is late, the wavefront converges",
        "**Concave lens:** the edge is late, the wavefront diverges",
      ],
      ["Plane wavefront in, **spherical** wavefront out."],
    ],
  ],
  [
    [
      "Huygens principle",
      "Every point of a wavefront is a **new source**.",
      [
        "The small waves are called **secondary wavelets**.",
        String.raw`Radius of a wavelet after the time $t$: $r=ct$`,
        "The common tangent in **forward** direction is the new wavefront.",
      ],
      ["It is a **geometrical construction**."],
    ],
    [
      "Where is the backwave?",
      "It does **not exist**.",
      [
        "Wavelets are strongest in the forward direction.",
        "Their amplitude is zero in the backward direction.",
      ],
      ["Only the forward envelope counts."],
    ],
  ],
  [
    [
      "Proof of the law of reflection",
      "While B travels to C, the wavelet from A grows to D.",
      [
        String.raw`Same medium, same time: $BC=AD=vt$`,
        String.raw`$\sin i=\frac{BC}{AC}$ and $\sin r=\frac{AD}{AC}$`,
      ],
      [String.raw`So $i=r$.`],
    ],
    [
      "Reflected wavefronts",
      "A **plane** wavefront falls on a mirror.",
      [
        "Plane mirror: stays **plane**",
        "Concave mirror: **spherical**, converging",
        "Convex mirror: **spherical**, diverging",
      ],
      ["The concave mirror collects the wavefront at its focus."],
    ],
  ],
  [
    [
      "Proof of Snell's law",
      "The speed changes at the surface.",
      [
        String.raw`$BC=v_1t$ and $AD=v_2t$`,
        String.raw`$\frac{\sin i}{\sin r}=\frac{v_1}{v_2}=\frac{\mu_2}{\mu_1}$`,
      ],
      ["The wavefront turns because one end slows down first."],
    ],
    [
      "What changes in glass?",
      "Light enters a **denser** medium.",
      [
        "Speed: becomes smaller",
        "Wavelength: becomes shorter",
        "Frequency: stays the **same**",
      ],
      [String.raw`$\frac{v_1}{\lambda_1}=\frac{v_2}{\lambda_2}$`],
    ],
  ],
  [
    [
      "Coherent sources",
      "Same frequency and a **constant phase difference**.",
      [
        "Make both from **one single source**.",
        "The light should be monochromatic.",
        "Two separate lamps are never coherent.",
      ],
      [String.raw`Incoherent sources only add up: $I=2I_0$`],
    ],
    [
      "Phase, path and time",
      "Three ways to say how late a wave is.",
      [
        String.raw`$\Delta=\frac{\lambda}{2\pi}\,\phi$`,
        String.raw`$\text{T.D.}=\frac{T}{2\pi}\,\phi$`,
      ],
      [String.raw`$2\pi$ belongs to one $\lambda$ and to one $T$.`],
    ],
  ],
  [
    [
      "Superposition",
      "The displacements **add up**.",
      [
        String.raw`$\vec{y}=\vec{y_1}+\vec{y_2}$`,
        String.raw`$R=\sqrt{a^2+b^2+2ab\cos\phi}$`,
        String.raw`$R_{max}=a+b$ and $R_{min}=a-b$`,
      ],
      ["After crossing, each wave goes on unchanged."],
    ],
    [
      "Resultant intensity",
      "Intensity is proportional to the **square** of the amplitude.",
      [
        String.raw`$I_R=I_1+I_2+2\sqrt{I_1I_2}\cos\phi$`,
        String.raw`Identical waves: $I=4I_0\cos^2\frac{\phi}{2}$`,
      ],
      ["Twice the amplitude means four times the intensity."],
    ],
  ],
  [
    [
      "Constructive or destructive?",
      "Do the crests meet **crests** or **troughs**?",
      [
        String.raw`Bright: $\phi=2n\pi$, path difference $n\lambda$`,
        String.raw`Dark: $\phi=(2n-1)\pi$, path difference $(2n-1)\frac{\lambda}{2}$`,
      ],
      [String.raw`Equal waves: $I_{max}=4I_0$ and $I_{min}=0$`],
    ],
    [
      "Where does the light go?",
      "Interference only **redistributes** the energy.",
      ["Dark fringes lose light.", "Bright fringes gain exactly this light."],
      [String.raw`The average stays $2I_0$.`],
    ],
  ],
  [
    [
      "Young's experiment",
      "One slit S lights two slits A and B.",
      [
        String.raw`Path difference: $\frac{xd}{D}$`,
        String.raw`Bright: $x_n=\frac{n\lambda D}{d}$`,
        String.raw`Dark: $x_n=(2n-1)\frac{\lambda D}{2d}$`,
      ],
      ["The centre is always **bright**."],
    ],
    [
      "Fringe width",
      "Distance between two neighbouring bright or dark fringes.",
      [
        String.raw`$\beta=\frac{\lambda D}{d}$`,
        "Red light: wider than blue light",
        "Slits closer together: wider fringes",
      ],
      ["All fringes are equally wide."],
    ],
    [
      "Unequal slits",
      "The dark fringes are no longer fully dark.",
      [
        String.raw`$\frac{I_{max}}{I_{min}}=\left(\frac{a+b}{a-b}\right)^2$`,
        String.raw`$\frac{\omega_1}{\omega_2}=\frac{I_1}{I_2}=\frac{a^2}{b^2}$`,
      ],
      ["Best contrast: equal amplitudes."],
    ],
  ],
  [
    [
      "Diffraction at a single slit",
      "Light **bends** round sharp corners.",
      [
        String.raw`Dark: $a\sin\theta=n\lambda$`,
        String.raw`Bright: $a\sin\theta=(2n+1)\frac{\lambda}{2}$`,
      ],
      [String.raw`It is strong when $a$ is about as small as $\lambda$.`],
    ],
    [
      "Central maximum",
      "The widest and brightest band.",
      [
        String.raw`Width: $\omega=\frac{2\lambda D}{a}$`,
        String.raw`Angular width: $\frac{2\lambda}{a}$`,
      ],
      ["Narrower slit, **wider** band."],
    ],
    [
      "Interference or diffraction?",
      "Look at the brightness of the fringes.",
      [
        "**Interference:** two sources, all bright fringes equal",
        "**Diffraction:** one wavefront, fringes become weaker",
      ],
      ["In diffraction the central band is twice as wide."],
    ],
  ],
]);
