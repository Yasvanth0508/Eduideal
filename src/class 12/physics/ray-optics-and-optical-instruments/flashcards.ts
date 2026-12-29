import { deck } from "../shared/deck";

export const flashCards = deck("ray-optics-and-optical-instruments", [
  [
    [
      "Light and its beams",
      "An **electromagnetic**, transverse wave.",
      [
        String.raw`Speed in vacuum: $3\times10^{8}$ m/s`,
        "A **ray** shows the direction of light.",
        "A **beam** is parallel, divergent or convergent.",
      ],
      ["In a new medium speed and wavelength change. **Frequency does not.**"],
    ],
    [
      "Real and virtual image",
      "Do the rays really meet?",
      [
        "**Real:** rays meet. It can be caught on a screen.",
        "**Virtual:** rays only appear to meet. No screen can catch it.",
      ],
      ["One mirror or lens: real = inverted, virtual = erect."],
    ],
  ],
  [
    [
      "Laws of reflection",
      "Light returns into the **same medium**.",
      [
        "Incident ray, reflected ray and normal lie in one plane.",
        String.raw`$\angle i=\angle r$, measured from the normal`,
      ],
      ["Only the intensity becomes less."],
    ],
    [
      "Plane and inclined mirrors",
      "The image is virtual, erect and **laterally inverted**.",
      [
        "Image distance = object distance",
        String.raw`$n=\frac{360^\circ}{\theta}-1$, if $\frac{360^\circ}{\theta}$ is even`,
      ],
      [String.raw`Plane mirror: $f=\infty$ and power $=0$`],
    ],
  ],
  [
    [
      "Concave and convex mirror",
      "Parts of a **hollow sphere**.",
      [
        "**Concave:** converging mirror",
        "**Convex:** diverging mirror",
        String.raw`$f=\frac{R}{2}$ for both`,
      ],
      ["A convex mirror gives only virtual images of an object."],
    ],
    [
      "Sign convention",
      "Measure from the **pole**.",
      [
        "Along the incident light: **positive**",
        "Against the incident light: **negative**",
        "Above the axis: positive. Below: negative.",
      ],
      [String.raw`Concave: $f$ negative. Convex: $f$ positive.`],
    ],
  ],
  [
    [
      "Mirror formula",
      "The same for both mirrors.",
      [
        String.raw`$\frac{1}{f}=\frac{1}{v}+\frac{1}{u}$`,
        String.raw`$m=\frac{h'}{h}=-\frac{v}{u}$`,
      ],
      [String.raw`$m$ negative: real, inverted. $m$ positive: virtual, erect.`],
    ],
    [
      "Concave mirror images",
      "The nearer the object, the larger the image.",
      [
        "Beyond C: smaller, between C and F",
        "At C: same size, at C",
        "Between C and F: enlarged, beyond C",
        "Inside F: **virtual**, erect, enlarged",
      ],
      ["Uses: head light, solar cooker, shaving mirror."],
    ],
  ],
  [
    [
      "Refraction",
      "Light bends because its **speed changes**.",
      [
        "Rarer to denser: towards the normal",
        "Denser to rarer: away from the normal",
        String.raw`Snell: $\mu_1\sin i=\mu_2\sin r$`,
      ],
      ["Along the normal: no bending."],
    ],
    [
      "Refractive index",
      "How much slower is light?",
      [
        String.raw`$\mu=\frac{c}{v}$`,
        String.raw`$\hspace{0pt}{}_1\mu_2=\frac{\mu_2}{\mu_1}=\frac{v_1}{v_2}=\frac{\lambda_1}{\lambda_2}$`,
      ],
      ["Water 1.33, glass 1.5. It has no unit."],
    ],
  ],
  [
    [
      "Glass slab",
      "Two parallel faces, two refractions.",
      [
        String.raw`$\angle i=\angle e$`,
        String.raw`$d=\frac{t}{\cos r}\sin(i-r)$`,
      ],
      ["The ray is **shifted sideways**, not turned."],
    ],
    [
      "Compound slab",
      "Several parallel layers.",
      [String.raw`$\hspace{0pt}{}^{a}\mu_b\times{}^{b}\mu_c={}^{a}\mu_c$`],
      ["The emergent ray is still parallel to the incident ray."],
    ],
  ],
  [
    [
      "Real and apparent depth",
      "Objects in water look **raised**.",
      [
        String.raw`$\mu=\frac{\text{real depth}}{\text{apparent depth}}$`,
        String.raw`Normal shift: $d=x\left(1-\frac{1}{\mu}\right)$`,
      ],
      ["Water looks three quarters as deep."],
    ],
    [
      "Total internal reflection",
      "Light cannot leave the denser medium.",
      [
        "From denser to rarer medium",
        String.raw`$i>i_c$, with $\sin i_c=\frac{\mu_r}{\mu_d}$`,
        "Mirage, diamond, prisms, optical fibre",
      ],
      [String.raw`Glass about $42^\circ$, diamond $24.4^\circ$`],
    ],
  ],
  [
    [
      "Surfaces and lens maker",
      "Curved surfaces make images.",
      [
        String.raw`$\frac{\mu_2}{v}-\frac{\mu_1}{u}=\frac{\mu_2-\mu_1}{R}$`,
        String.raw`$\frac{1}{f}=(\mu-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)$`,
      ],
      ["Convex: thick centre. Concave: thin centre."],
    ],
    [
      "Lens formula and power",
      "Look at the signs.",
      [
        String.raw`$\frac{1}{f}=\frac{1}{v}-\frac{1}{u}$, $m=\frac{v}{u}$`,
        String.raw`$P=\frac{1}{f}$ in dioptre ($f$ in metre)`,
        String.raw`In contact: $P=P_1+P_2$`,
      ],
      ["Convex: positive power. Concave: negative power."],
    ],
  ],
  [
    [
      "Prism",
      "The ray turns towards the **base**.",
      [
        String.raw`$A=r_1+r_2$, $\delta=i_1+i_2-A$`,
        String.raw`$\mu=\frac{\sin\frac{A+\delta_m}{2}}{\sin\frac{A}{2}}$`,
        String.raw`Thin prism: $\delta=A(\mu-1)$`,
      ],
      [String.raw`Minimum deviation: $i_1=i_2$ and $r_1=r_2$`],
    ],
    [
      "Dispersion",
      "White light splits into **VIBGYOR**.",
      [
        "Violet bends most, red bends least.",
        String.raw`$\theta=A(\mu_V-\mu_R)$`,
        String.raw`$\omega=\frac{\mu_V-\mu_R}{\mu-1}$`,
      ],
      ["Dispersive power depends only on the material."],
    ],
  ],
  [
    [
      "Microscopes",
      "They make **small, near** things look large.",
      [
        String.raw`Simple: $M=1+\frac{D}{f}$ or $\frac{D}{f}$`,
        String.raw`Compound: $M=\frac{v_o}{u_o}\left(1+\frac{D}{f_e}\right)$ or $\frac{v_o}{u_o}\frac{D}{f_e}$`,
      ],
      [String.raw`First value: image at $D$. Second: image at infinity.`],
    ],
    [
      "Astronomical telescope",
      "It makes **distant** things look near.",
      [
        String.raw`At infinity: $M=\frac{f_o}{f_e}$, $L=f_o+f_e$`,
        String.raw`At $D$: $M=\frac{f_o}{f_e}\left(1+\frac{f_e}{D}\right)$`,
      ],
      [String.raw`Large $f_o$, small $f_e$`],
    ],
  ],
]);
