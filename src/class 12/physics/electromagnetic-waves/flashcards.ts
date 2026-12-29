import { deck } from "../shared/deck";

export const flashCards = deck("electromagnetic-waves", [
  [
    [
      "Displacement current",
      "The current of a **changing electric flux**.",
      [
        String.raw`$I_D=\varepsilon_0\frac{d\phi}{dt}$`,
        "It exists between the plates of a charging capacitor.",
      ],
      ["Steady field: no displacement current."],
    ],
    [
      "Ampere-Maxwell law",
      "Maxwell added one term.",
      [
        String.raw`$\oint\vec{B}\cdot\vec{dl}=\mu_0(I+I_D)$`,
        "In the wire: conduction current.",
        "In the gap: displacement current.",
      ],
      ["Both currents have the **same value**."],
    ],
  ],
  [
    [
      "Two laws of Gauss",
      "Field lines through a closed surface.",
      [
        String.raw`$\oint\vec{E}\cdot\vec{dS}=\frac{q}{\varepsilon_0}$`,
        String.raw`$\oint\vec{B}\cdot\vec{dS}=0$`,
      ],
      ["There are no single magnetic poles."],
    ],
    [
      "Two laws of change",
      "The fields produce **each other**.",
      [
        String.raw`Faraday: $\oint\vec{E}\cdot\vec{dl}=-\frac{d\phi_B}{dt}$`,
        String.raw`Ampere-Maxwell: $\oint\vec{B}\cdot\vec{dl}=\mu_0\left(I+\varepsilon_0\frac{d\phi_E}{dt}\right)$`,
      ],
      ["Changing B gives E. Changing E gives B."],
    ],
  ],
  [
    [
      "Electromagnetic wave",
      "E and B swing **at right angles**.",
      [
        "E along x, B along y, wave along z.",
        "Both are perpendicular to the direction of travel.",
      ],
      ["It is a transverse wave."],
    ],
    [
      "Equations of the wave",
      "Both fields are in the same phase.",
      [
        String.raw`$E=E_0\sin(kz-\omega t)$`,
        String.raw`$B=B_0\sin(kz-\omega t)$`,
      ],
      [String.raw`$k=\frac{2\pi}{\lambda}$, $\omega=2\pi\nu$, $c=\nu\lambda$`],
    ],
  ],
  [
    [
      "Speed in vacuum",
      "It follows from two constants.",
      [String.raw`$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=3\times10^{8}$ m/s`],
      ["The same for **all** wavelengths."],
    ],
    [
      "Speed in a medium",
      "Always smaller than c.",
      [String.raw`$v=\frac{c}{\sqrt{\mu_r\varepsilon_r}}$`],
      [
        String.raw`$\varepsilon_0=8.85\times10^{-12}$, $\mu_0=4\pi\times10^{-7}$ (SI)`,
      ],
    ],
  ],
  [
    [
      "Where do they come from?",
      "From an **accelerated charge**.",
      [
        "Charge at rest: no wave.",
        "Uniform motion: no wave.",
        "Oscillating charge: wave of the same frequency.",
      ],
      ["They need **no medium**."],
    ],
    [
      "Fields of the wave",
      "Three facts to remember.",
      [
        String.raw`$c=\frac{E_0}{B_0}$`,
        String.raw`Direction of travel: $\vec{E}\times\vec{B}$`,
        "E and B are in the same phase.",
      ],
      ["They exert **radiation pressure**."],
    ],
  ],
  [
    [
      "Energy density",
      "Energy in each cubic metre.",
      [
        String.raw`$u_E=\frac{1}{2}\varepsilon_0E^{2}$`,
        String.raw`$u_m=\frac{B^{2}}{2\mu_0}$`,
        String.raw`Average: $u_{av}=\frac{1}{2}\varepsilon_0E_0^{2}$`,
      ],
      ["Electric and magnetic part are **equal**."],
    ],
    [
      "Intensity",
      "Energy per area and time, in W/m².",
      [
        String.raw`$I=\frac{1}{2}\varepsilon_0cE_0^{2}$`,
        String.raw`Small source: $I=\frac{P}{4\pi r^{2}}$`,
      ],
      ["Twice as far: one fourth of the intensity."],
    ],
  ],
  [
    [
      "Momentum of light",
      "Light pushes.",
      [
        String.raw`Black surface: $p=\frac{U}{c}$`,
        String.raw`Mirror: $p=\frac{2U}{c}$`,
      ],
      ["A mirror gets **twice** the push."],
    ],
    [
      "E and B amplitude",
      "They are linked by c.",
      [String.raw`$c=\frac{E_0}{B_0}$`],
      [String.raw`$E_0=60$ V/m goes with $B_0=2\times10^{-7}$ T.`],
    ],
  ],
  [
    [
      "Order of the spectrum",
      "From long waves to short waves.",
      ["Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays."],
      ["Short wave = **high frequency**."],
    ],
    [
      "Visible light",
      "The small part our eyes can see.",
      ["Wavelength about 400 nm to 800 nm.", "Violet is short, red is long."],
      ["There is no sharp boundary between the kinds."],
    ],
  ],
  [
    [
      "Long waves at work",
      "Radio, microwave, infrared.",
      [
        "Radio: AM, FM, TV, cell phones.",
        "Microwave: radar, speed gun, oven.",
        "Infrared: remote control, physiotherapy, thermal camera.",
      ],
      ["Infrared rays are also called **heat waves**."],
    ],
    [
      "Short waves at work",
      "UV, X-rays, gamma rays.",
      [
        "UV: kills germs, water purifier, eye surgery.",
        "X-rays: broken bones, cracks in bridges.",
        "Gamma rays: treatment of cancer.",
      ],
      ["Too much of them **harms** living tissue."],
    ],
  ],
  [
    [
      "Microwave oven",
      "It heats the **water** in the food.",
      [
        "Frequency about 2.45 GHz.",
        "Water molecules turn to and fro and share their energy.",
      ],
      ["Use porcelain, **not metal**."],
    ],
    [
      "Poynting vector",
      "Energy per area and second.",
      [String.raw`$\vec{S}=\frac{\vec{E}\times\vec{B}}{\mu_0}$`],
      ["It points along the direction of travel. Unit: W/m²."],
    ],
  ],
]);
