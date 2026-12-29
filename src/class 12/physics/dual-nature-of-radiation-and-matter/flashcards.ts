import { deck } from "../shared/deck";

export const flashCards = deck("dual-nature-of-radiation-and-matter", [
  [
    [
      "Electron emission",
      "Electrons **leave a metal** when they get enough energy.",
      [
        "**Thermionic:** heat",
        "**Photoelectric:** light",
        String.raw`**Field:** strong electric field, about $10^{8}$ V/m`,
        "**Secondary:** a beam of fast particles",
      ],
      ["The name only tells where the energy comes from."],
    ],
    [
      "Names of the electrons",
      "All of them are the **same kind** of electron.",
      [
        "By heat: **thermions**",
        "By light: **photoelectrons**",
        "Hit by a beam: **secondary electrons**",
      ],
      ["The electrons of the beam are the **primary** electrons."],
    ],
  ],
  [
    [
      "Work function",
      "The **exit fee** of an electron.",
      [
        String.raw`Minimum energy to escape: $\phi_0$`,
        String.raw`$1\ \text{eV}=1.6\times10^{-19}$ J`,
        "Cs 2.14 eV, Na 2.75 eV, Pt 5.65 eV",
      ],
      ["It depends on the **metal** and its surface."],
    ],
    [
      "Photoelectric effect",
      "Light falls on a metal, **electrons come out**.",
      [
        "Light energy becomes electric energy.",
        "The current is called **photocurrent**.",
      ],
      ["Zinc needs ultraviolet light. Sodium answers to visible light."],
    ],
  ],
  [
    [
      "Hertz, 1887",
      "He **discovered** the effect by chance.",
      [
        "Ultraviolet light fell on the emitter plate.",
        "The sparks in the detector loop became **stronger**.",
      ],
      ["Light helps charged particles to leave the metal."],
    ],
    [
      "Why it matters",
      "One experiment, **two faces** of light.",
      [
        "His waves proved the wave nature.",
        "The stronger sparks were the first hint of photons.",
      ],
      ["The electron was discovered only in **1897**."],
    ],
  ],
  [
    [
      "Hallwachs, 1888",
      "A **zinc plate** on an electroscope, in ultraviolet light.",
      [
        "Negative plate: loses its charge",
        "Neutral plate: becomes positive",
        "Positive plate: becomes more positive",
      ],
      ["So **negative** particles leave the zinc."],
    ],
    [
      "Lenard",
      "He measured the current in an **evacuated tube**.",
      [
        "Light on: current. Light off: no current.",
        "More intensity: **more** electrons",
        "More frequency: **faster** electrons",
      ],
      ["Intensity = how many. Frequency = how fast."],
    ],
  ],
  [
    [
      "The apparatus",
      "What does each part do?",
      [
        "**C** emits, **A** collects the electrons.",
        "**Quartz window:** lets ultraviolet light in",
        "**Commutator:** reverses the polarity",
        "**μA** and **V:** measure current and potential",
      ],
      ["The tube is evacuated, so nothing stops the electrons."],
    ],
    [
      "What it shows",
      "Change one thing at a time.",
      [
        "Intensity: move the lamp",
        "Frequency: change the filter",
        "Potential: move the sliding contact",
      ],
      ["The frequency decides **whether** electrons come out."],
    ],
  ],
  [
    [
      "Laws: intensity",
      "Brighter light, **more** electrons.",
      [
        "Photocurrent ∝ intensity",
        "Saturation current ∝ intensity",
        "Stopping potential: **no change**",
      ],
      ["This holds above the threshold frequency."],
    ],
    [
      "Laws: frequency",
      "Higher frequency, **faster** electrons.",
      [
        "Stopping potential increases linearly.",
        "Saturation current: **no change**",
        String.raw`Below $\nu_0$: no emission at all`,
      ],
      [String.raw`No time lag: less than about $10^{-9}$ s`],
    ],
  ],
  [
    [
      "Einstein's equation",
      "**One photon** gives its energy to **one electron**.",
      [
        String.raw`$h\nu=\phi_0+\frac{1}{2}mv_{max}^{2}$`,
        String.raw`$K_{max}=h(\nu-\nu_0)$`,
        String.raw`$\phi_0=h\nu_0$`,
      ],
      ["Photon energy = exit fee + kinetic energy"],
    ],
    [
      "Three cases",
      "Compare the light with the **threshold**.",
      [
        String.raw`$\nu<\nu_0$: no emission`,
        String.raw`$\nu=\nu_0$: electrons with no kinetic energy`,
        String.raw`$\nu>\nu_0$: electrons with kinetic energy`,
      ],
      ["Below the threshold even very bright light does nothing."],
    ],
  ],
  [
    [
      "Current graphs",
      "Look at the **height** and the **starting point**.",
      [
        String.raw`More intensity: higher curve, same $V_0$`,
        String.raw`More frequency: same height, larger $V_0$`,
        String.raw`$eV_0=K_{max}$`,
      ],
      ["Constant current = **saturation**: all electrons are collected."],
    ],
    [
      "Straight-line graphs",
      "Read the **slope** and the **cut**.",
      [
        String.raw`$V_0$ against $\nu$: slope $\frac{h}{e}$`,
        String.raw`$K_{max}$ against $\nu$: slope $h$, cut at $-\phi_0$`,
        String.raw`$V_0$ and $K_{max}$ against intensity: flat lines`,
      ],
      ["The lines of two metals are **parallel**."],
    ],
  ],
  [
    [
      "Photon",
      "A **packet** of light energy.",
      [
        String.raw`$E=h\nu=\frac{hc}{\lambda}$`,
        String.raw`$p=\frac{h}{\lambda}$`,
        "Rest mass zero, no charge, speed $c$ in vacuum",
      ],
      ["More intensity = **more photons**, not bigger photons."],
    ],
    [
      "Where the wave theory fails",
      "Three things it **cannot explain**.",
      [
        "The energy depends on the frequency.",
        "There is a threshold frequency.",
        "The emission starts at once.",
      ],
      ["Photons explain all three."],
    ],
  ],
  [
    [
      "Matter waves",
      "Moving **particles** also have a **wavelength**.",
      [
        String.raw`$\lambda=\frac{h}{p}=\frac{h}{mv}$`,
        "Heavier or faster: shorter wavelength",
      ],
      ["De Broglie, 1924. The charge does not matter."],
    ],
    [
      "Electron or ball?",
      "Both have a wave. Only **one** can be measured.",
      [
        String.raw`Electron at $5.4\times10^{6}$ m/s: 0.135 nm`,
        String.raw`Ball of 150 g at 30 m/s: $1.47\times10^{-34}$ m`,
      ],
      ["The electron's wavelength is like that of X-rays."],
    ],
  ],
]);
