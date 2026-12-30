import type { FlashCardGroup } from "@/components/flash-cards";

/**
 * One or two cards to read for each topic of the chapter, in the same order.
 * Keep every line short: all the cards are read in the last ten minutes before
 * the exam.
 */
export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "introduction-and-rate-of-reaction",
    title: "Introduction and Rate of Reaction",
    description: "How fast a reaction goes",
    tone: "sky",
    cards: [
      {
        id: "ck-rate",
        title: "Rate of Reaction",
        intro: "Chemical kinetics studies **how fast** a reaction goes.",
        points: [
          "**Rate**: change in concentration per unit time.",
          {
            text: "**For R → P**",
            formula: String.raw`r=-\dfrac{\Delta[R]}{\Delta t}=+\dfrac{\Delta[P]}{\Delta t}`,
          },
          "**Minus**: reactant decreases. **Plus**: product increases.",
          "**Unit**: mol L⁻¹ s⁻¹.",
        ],
        remember: ["Rate is **always positive**."],
      },
    ],
  },
  {
    slug: "average-and-instantaneous-rate",
    title: "Average and Instantaneous Rate",
    description: "Interval or moment",
    tone: "emerald",
    cards: [
      {
        id: "ck-average",
        title: "Average and Instantaneous Rate",
        intro: "Average: over a **time interval**. Instantaneous: at **one moment**.",
        points: [
          {
            text: "**Average rate**",
            formula: String.raw`r_{avg}=-\dfrac{\Delta[R]}{\Delta t}=\dfrac{\Delta[P]}{\Delta t}`,
          },
          {
            text: "**Instantaneous rate** = slope of the tangent",
            formula: String.raw`r=-\dfrac{d[R]}{dt}=\dfrac{d[P]}{dt}`,
          },
          {
            text: "**For αA + βB → γC + δD**, divide by the coefficient",
            formula: String.raw`r=-\dfrac1\alpha\dfrac{d[A]}{dt}=\dfrac1\gamma\dfrac{d[C]}{dt}`,
          },
        ],
        remember: ["**Balance** the equation first."],
      },
    ],
  },
  {
    slug: "factors-influencing-rate-of-reaction",
    title: "Factors Influencing Rate of Reaction",
    description: "Six things that change the rate",
    tone: "violet",
    cards: [
      {
        id: "ck-factors",
        title: "What Changes the Rate",
        intro: "**Six factors** change the rate of a reaction.",
        points: [
          "**Concentration ↑**, rate ↑.",
          "**Temperature ↑**, rate ↑.",
          "**Surface area ↑**, rate ↑. Powder reacts faster than a lump.",
          "**Catalyst**: faster, but not used up.",
          "**Light** and the **nature of the reactant** also matter.",
        ],
        remember: ["In a zero order reaction, concentration has **no effect**."],
      },
    ],
  },
  {
    slug: "rate-law-rate-constant-and-order",
    title: "Rate Law, Rate Constant and Order of Reaction",
    description: "Rate law, order and k",
    tone: "amber",
    cards: [
      {
        id: "ck-rate-law",
        title: "Rate Law and Order",
        intro: "The rate law comes from **experiment**, not from the balanced equation.",
        points: [
          {
            text: "**Rate law**",
            formula: String.raw`r=k[A]^x[B]^y`,
          },
          "**x** = order in A. **y** = order in B.",
          "**Overall order** = x + y.",
          "**Order** can be zero, a fraction or negative.",
        ],
        remember: ["Double [A]: the rate becomes **$2^x$ times**."],
      },
      {
        id: "ck-rate-constant",
        title: "Rate Constant (k)",
        intro: "k = the rate when every concentration is **1 M**.",
        points: [
          "**Changes** with temperature.",
          "**Does not change** with concentration.",
          {
            text: "**Unit for order n**",
            formula: String.raw`\mathrm{M}^{1-n}\,\mathrm{s}^{-1}`,
          },
          "**Zero order**: M s⁻¹. **First**: s⁻¹. **Second**: M⁻¹ s⁻¹.",
        ],
        remember: ["k is also called the **specific reaction rate**."],
      },
    ],
  },
  {
    slug: "molecularity-of-reaction",
    title: "Molecularity of Reaction",
    description: "Particles in one step",
    tone: "rose",
    cards: [
      {
        id: "ck-molecularity",
        title: "Molecularity",
        intro: "Number of particles that collide in **one elementary step**.",
        points: [
          {
            text: "**Unimolecular** (1)",
            formula: String.raw`\mathrm{NH_4NO_2\to N_2+2H_2O}`,
          },
          {
            text: "**Bimolecular** (2)",
            formula: String.raw`\mathrm{2HI\to H_2+I_2}`,
          },
          {
            text: "**Trimolecular** (3)",
            formula: String.raw`\mathrm{2NO+O_2\to 2NO_2}`,
          },
        ],
        remember: ["Molecularity: always a **whole number**, from theory.", "Order: from **experiment**. Can be 0 or a fraction."],
      },
      {
        id: "ck-slow-step",
        title: "The Slowest Step",
        intro: "The **slowest step** decides the rate of the whole reaction.",
        points: [
          "**Example**: H₂O₂ breaks down with I⁻.",
          {
            text: "**Step 1 (slow)**",
            formula: String.raw`\mathrm{H_2O_2+I^-\to H_2O+IO^-}`,
          },
          {
            text: "**Step 2 (fast)**",
            formula: String.raw`\mathrm{H_2O_2+IO^-\to H_2O+I^-+O_2}`,
          },
          "**Order** = 1 + 1 = 2.",
        ],
        remember: ["I⁻ is the **catalyst**. IO⁻ is the **intermediate**."],
      },
    ],
  },
  {
    slug: "zero-order-reaction",
    title: "Zero Order Reaction",
    description: "Constant rate",
    tone: "orange",
    cards: [
      {
        id: "ck-zero",
        title: "Zero Order Reaction",
        intro: "Rate **does not depend** on concentration: r = k.",
        points: [
          {
            text: "**Equation**",
            formula: String.raw`k=\dfrac{[R]_0-[R]}{t}`,
          },
          {
            text: "**Half-life**",
            formula: String.raw`t_{1/2}=\dfrac{[R]_0}{2k}`,
          },
          "**Graph**: [R] against t is a straight line. Slope = −k.",
          "**Examples**: H₂ + Cl₂ in light, HI on hot gold.",
        ],
        remember: ["Start with double, and the half-life **doubles**."],
      },
    ],
  },
  {
    slug: "first-order-reaction",
    title: "First Order Reaction",
    description: "Log equation and half-life",
    tone: "violet",
    cards: [
      {
        id: "ck-first",
        title: "First Order Reaction",
        intro: "Rate depends on **one concentration**: r = k[R].",
        points: [
          {
            text: "**Equation**",
            formula: String.raw`k=\dfrac{2.303}{t}\log_{10}\dfrac{[R]_0}{[R]}`,
          },
          {
            text: "**Reactant left**",
            formula: String.raw`[R]=[R]_0\,e^{-kt}`,
          },
          "**Graph**: ln [R] against t is a straight line. Slope = −k.",
          "**Examples**: radioactive decay, breakdown of N₂O₅.",
        ],
        remember: ["Unit of k is **s⁻¹**."],
      },
      {
        id: "ck-half-life",
        title: "First Order Half-Life",
        intro: "Half-life: time in which **half** of the reactant is used up.",
        points: [
          {
            text: "**Formula**",
            formula: String.raw`t_{1/2}=\dfrac{0.693}{k}`,
          },
          "**Does not depend** on the starting amount.",
          "**After 1, 2, 3 half-lives**: ½, ¼, ⅛ is left.",
        ],
        remember: ["Zero order half-life depends on [R]₀. **First order does not.**"],
      },
    ],
  },
  {
    slug: "pseudo-first-order-and-temperature",
    title: "Pseudo First Order Reaction and Temperature Dependence of Rate",
    description: "Excess reactant and heat",
    tone: "orange",
    cards: [
      {
        id: "ck-pseudo",
        title: "Pseudo First Order",
        intro: "Two reactants, but it **behaves as first order**.",
        points: [
          "**Why**: one reactant is in large excess, so its amount hardly changes.",
          {
            text: "**Rate** (B in excess)",
            formula: String.raw`r=k'[A][B]=k[A]`,
          },
          "**Example 1**: ester + water (acid).",
          "**Example 2**: sucrose + water (acid).",
        ],
        remember: ["Molecularity = **2**, order = **1**."],
      },
      {
        id: "ck-temperature",
        title: "Temperature and Rate",
        intro: "Hotter means **faster**.",
        points: [
          "**+10 °C**: the rate about doubles.",
          "**Why**: more molecules have enough energy to react.",
          "**N₂O₅**: 10 days at 0 °C, 5 hours at 25 °C, 12 minutes at 50 °C.",
        ],
        remember: ["Temperature **changes k**. Concentration does not."],
      },
    ],
  },
  {
    slug: "arrhenius-and-collision-theory",
    title: "Arrhenius Equation, Activation Energy, Threshold Energy and Collision Theory",
    description: "Energy barrier and collisions",
    tone: "teal",
    cards: [
      {
        id: "ck-arrhenius",
        title: "Arrhenius Equation",
        intro: "Shows how **k changes with temperature**.",
        points: [
          {
            text: "**Equation**",
            formula: String.raw`k=A\,e^{-E_a/RT}`,
          },
          "**A** = Arrhenius constant. **Eₐ** = activation energy.",
          {
            text: "**Two temperatures**",
            formula: String.raw`\log_{10}\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303\,R}\left[\dfrac{T_2-T_1}{T_1T_2}\right]`,
          },
          "**Graph**: ln k against 1/T is a straight line. Slope = −Eₐ/R.",
        ],
        remember: ["Use T in **kelvin** and Eₐ in J with R = 8.314."],
      },
      {
        id: "ck-collision",
        title: "Energy Barrier and Collisions",
        intro: "A collision works only with **enough energy** and the **right direction**.",
        points: [
          "**Activation energy (Eₐ)**: extra energy the reactants need.",
          "**Threshold energy** = Eₐ + energy of the reactants.",
          "**Effective collision**: one that gives product.",
          {
            text: "**Rate**",
            formula: String.raw`r=P\,Z_{AB}\,e^{-E_a/RT}`,
          },
        ],
        remember: ["Z = collision frequency. P = **direction** (steric) factor."],
      },
    ],
  },
  {
    slug: "effect-of-catalyst",
    title: "Effect of Catalyst on Rate of Reaction",
    description: "An easier path",
    tone: "pink",
    cards: [
      {
        id: "ck-catalyst",
        title: "Effect of a Catalyst",
        intro: "A catalyst gives an **easier path** with a lower Eₐ.",
        points: [
          "**Positive catalyst**: Eₐ ↓, rate ↑.",
          "**Negative catalyst** (inhibitor): Eₐ ↑, rate ↓.",
          "**Does not change** ΔG, ΔH or the equilibrium.",
          {
            text: "**Free energy**",
            formula: String.raw`\Delta G=\Delta H-T\Delta S`,
          },
        ],
        remember: ["ΔG −: spontaneous. ΔG +: non-spontaneous.", "ΔG = 0: equilibrium."],
      },
    ],
  },
];
