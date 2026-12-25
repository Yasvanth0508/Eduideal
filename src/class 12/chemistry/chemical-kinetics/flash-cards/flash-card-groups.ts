import type { FlashCardGroup } from "@/components/flash-cards";

export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "introduction-and-rate-of-reaction",
    title: "Introduction and Rate of Reaction",
    description: "Reaction speed, signs and units",
    tone: "sky",
    cards: [
      {
        id: "ck-1-1",
        title: "Chemical kinetics",
        intro:
          "Kinetics studies **how fast** a reaction proceeds and how it happens.",
        points: [
          "Reaction rate measures concentration change per unit time.",
          "A common unit is $\\mathrm{mol\\,L^{-1}\\,s^{-1}}$.",
        ],
        remember: ["Spontaneity does not tell you the speed."],
      },
      {
        id: "ck-1-2",
        title: "Why the minus sign?",
        intro:
          "For $R\\rightarrow P$, reactant concentration falls as product concentration rises.",
        points: [
          "Reactant rate: $-\\Delta[R]/\\Delta t$.",
          "Product rate: $+\\Delta[P]/\\Delta t$.",
        ],
        remember: [
          "These magnitudes match for **one-to-one** stoichiometry at constant volume.",
        ],
      },
    ],
  },
  {
    slug: "average-and-instantaneous-rate",
    title: "Average and Instantaneous Rate",
    description: "Secants, tangents and coefficients",
    tone: "emerald",
    cards: [
      {
        id: "ck-2-1",
        title: "Average vs instantaneous",
        intro: "Read the slope of a **concentration–time curve**.",
        points: [
          "A **secant** joins two points and gives the average slope.",
          "A **tangent** gives the slope at one instant.",
        ],
        remember: [
          "Negate the reactant slope to obtain the disappearance rate.",
        ],
      },
      {
        id: "ck-2-2",
        title: "Stoichiometric rate",
        intro:
          "Divide each concentration change by its **balanced coefficient**.",
        points: [
          "For $2A\\rightarrow B$, $r=-\\frac12\\frac{d[A]}{dt}$.",
          "The same rate is $r=\\frac{d[B]}{dt}$.",
        ],
        remember: ["A disappears twice as fast as B appears."],
      },
    ],
  },
  {
    slug: "factors-influencing-rate-of-reaction",
    title: "Factors Influencing Rate of Reaction",
    description: "Concentration, surface area, heat and light",
    tone: "violet",
    cards: [
      {
        id: "ck-3-1",
        title: "Contact between reactants",
        intro:
          "Reaction speed depends on the **nature of the reactants** and their contact.",
        points: [
          "More exposed solid surface often speeds a heterogeneous reaction.",
          "Increasing concentration increases rate for a positive partial order.",
        ],
        remember: ["A powder exposes more surface than a lump of equal mass."],
      },
      {
        id: "ck-3-2",
        title: "Energy and rate",
        intro:
          "Only suitably oriented collisions with **enough energy** can produce products.",
        points: [
          "Heating usually increases the fraction able to react.",
          "Light intensity can affect photochemical reactions.",
        ],
        remember: [
          "A catalyst changes the pathway, not the equilibrium constant.",
        ],
      },
    ],
  },
  {
    slug: "rate-law-rate-constant-and-order",
    title: "Rate Law, Rate Constant and Order of Reaction",
    description: "Rate law, exponents and units of k",
    tone: "amber",
    cards: [
      {
        id: "ck-4-1",
        title: "Read the rate law",
        intro:
          "For $r=k[A]^x[B]^y$, the exponents are **experimental orders**.",
        points: [
          "Partial orders are $x$ and $y$; overall order is $n=x+y$.",
          "Doubling only A multiplies the rate by $2^x$.",
        ],
        remember: [
          "Do not copy coefficients from an overall equation into the rate law.",
        ],
      },
      {
        id: "ck-4-2",
        title: "Rate vs rate constant",
        intro:
          "At fixed temperature and reaction conditions, $k$ is independent of reactant concentrations for a given rate law.",
        points: [
          "Rate can change as concentrations change.",
          "For overall order $n$, units of $k$ are $\\mathrm{M}^{1-n}\\,\\mathrm{s}^{-1}$.",
        ],
        remember: [
          "First order gives inverse seconds; second order gives $\\mathrm{M}^{-1}\\mathrm{s}^{-1}$.",
        ],
      },
    ],
  },
  {
    slug: "molecularity-of-reaction",
    title: "Molecularity of Reaction",
    description: "Elementary steps and reaction mechanisms",
    tone: "rose",
    cards: [
      {
        id: "ck-5-1",
        title: "Order vs molecularity",
        intro:
          "**Molecularity** counts reacting species in one elementary step.",
        points: [
          "One, two or three species give unimolecular, bimolecular or termolecular steps.",
          "Order is experimental and may be zero, fractional or negative.",
        ],
        remember: [
          "Molecularity is a positive integer, not a label for an overall multistep reaction.",
        ],
      },
      {
        id: "ck-5-2",
        title: "The slow step",
        intro: "A **rate-determining step** limits the overall reaction speed.",
        points: [
          "In iodide-catalysed peroxide decomposition, iodide is consumed then regenerated.",
          "Hypoiodite is formed and then consumed.",
        ],
        remember: [
          "Iodide is the **catalyst**; hypoiodite is the **intermediate**.",
        ],
      },
    ],
  },
  {
    slug: "zero-order-reaction",
    title: "Zero Order Reaction",
    description: "Constant rate, linear decay and half-life",
    tone: "orange",
    cards: [
      {
        id: "ck-6-1",
        title: "Zero-order law",
        intro:
          "The rate is **independent of reactant concentration** over the zero-order range.",
        points: [
          "$r=k$ and $[R]=[R]_0-kt$.",
          "A plot of concentration against time has slope $-k$.",
        ],
        remember: [
          "Rate versus concentration is horizontal, not downward sloping.",
        ],
      },
      {
        id: "ck-6-2",
        title: "Zero-order half-life",
        intro:
          "Set the remaining concentration equal to half its initial value.",
        points: [
          "$t_{1/2}=[R]_0/(2k)$",
          "Doubling the initial concentration doubles the half-life.",
        ],
        remember: ["Do not extend the straight line below zero concentration."],
      },
    ],
  },
  {
    slug: "first-order-reaction",
    title: "First Order Reaction",
    description: "Exponential decay and logarithmic plots",
    tone: "violet",
    cards: [
      {
        id: "ck-7-1",
        title: "First-order law",
        intro: "For a single reactant, $r=k[R]$.",
        points: [
          "$[R]=[R]_0e^{-kt}$",
          "$k=\\frac{2.303}{t}\\log_{10}\\frac{[R]_0}{[R]}$",
        ],
        remember: ["The concentration falls exponentially, not linearly."],
      },
      {
        id: "ck-7-2",
        title: "Which straight line?",
        intro: "Check the **vertical axis** before reading a slope.",
        points: [
          "$\\ln[R]$ versus time has slope $-k$.",
          "$\\log_{10}([R]_0/[R])$ versus time has slope $k/2.303$.",
        ],
        remember: ["The log-ratio line passes through the origin."],
      },
      {
        id: "ck-7-3",
        title: "First-order half-life",
        intro: "Half-life is **independent of initial concentration**.",
        points: [
          "$t_{1/2}=\\ln 2/k\\approx0.693/k$",
          "After two half-lives, one quarter remains.",
        ],
        remember: [
          "Equal time intervals remove equal fractions, not equal amounts.",
        ],
      },
    ],
  },
  {
    slug: "pseudo-first-order-and-temperature",
    title: "Pseudo First Order Reaction and Temperature Dependence of Rate",
    description: "Excess reactant and temperature changes",
    tone: "orange",
    cards: [
      {
        id: "ck-8-1",
        title: "Pseudo-first-order kinetics",
        intro:
          "An excess reactant can stay at **nearly constant concentration**.",
        points: [
          "If $r=k[A][B]$ and B is in excess, $k_{\\rm obs}=k[B]$.",
          "Then $r=k_{\\rm obs}[A]$.",
        ],
        remember: ["Ester hydrolysis in excess water is a common example."],
      },
      {
        id: "ck-8-2",
        title: "Does heating double the rate?",
        intro:
          "A 10 K rise often speeds a reaction, but **doubling is not a law**.",
        points: [
          "The change depends on activation energy and starting temperature.",
          "Temperature changes the rate constant itself.",
        ],
        remember: ["Use the Arrhenius relation for a quantitative prediction."],
      },
    ],
  },
  {
    slug: "arrhenius-and-collision-theory",
    title:
      "Arrhenius Equation, Activation Energy, Threshold Energy and Collision Theory",
    description: "Energy barriers, temperature and effective collisions",
    tone: "teal",
    cards: [
      {
        id: "ck-9-1",
        title: "Arrhenius equation",
        intro: "$k=Ae^{-E_a/(RT)}$",
        points: [
          "$A$ is the **pre-exponential factor**; $E_a$ is activation energy.",
          "Plotting $\\ln k$ against $1/T$ gives slope $-E_a/R$.",
        ],
        remember: ["Use kelvin and match the energy units of $E_a$ and $R$."],
      },
      {
        id: "ck-9-2",
        title: "Two temperatures",
        intro:
          "Compare rate constants for the same mechanism with constant Arrhenius parameters.",
        points: [
          "$\\ln\\frac{k_2}{k_1}=\\frac{E_a}{R}(\\frac1{T_1}-\\frac1{T_2})$",
          "For positive activation energy, higher temperature gives larger $k$.",
        ],
        remember: ["For base-ten logs, divide the right side by 2.303."],
      },
      {
        id: "ck-9-3",
        title: "Energy profile",
        intro:
          "The **transition state** lies at the peak of a single-step pathway.",
        points: [
          "Forward activation energy is the peak energy minus reactant energy.",
          "The product level minus the reactant level gives the reaction energy change.",
        ],
        remember: ["Measure the forward barrier from reactants, not products."],
      },
      {
        id: "ck-9-4",
        title: "Energy distribution",
        intro: "Heating broadens the **kinetic energy distribution**.",
        points: [
          "The peak moves toward higher energy and becomes lower.",
          "The area above a fixed activation threshold increases.",
        ],
        remember: [
          "Read the **area** beyond the threshold, not the height at the threshold.",
        ],
      },
      {
        id: "ck-9-5",
        title: "Effective collisions",
        intro:
          "Energy alone is not enough. Molecules also need the **right orientation**.",
        points: [
          "The collision model gives $r=PZ_{AB}e^{-E_a/(RT)}$.",
          "$P$ is the steric factor; $Z_{AB}$ is collision frequency per unit volume.",
        ],
        remember: ["Not every collision forms products."],
      },
    ],
  },
  {
    slug: "effect-of-catalyst",
    title: "Effect of Catalyst on Rate of Reaction",
    description: "Catalysis, equilibrium and spontaneity",
    tone: "pink",
    cards: [
      {
        id: "ck-10-1",
        title: "What a catalyst changes",
        intro:
          "A catalyst provides an alternative route with a **lower activation barrier**.",
        points: [
          "It participates in the mechanism and is regenerated overall.",
          "It speeds both forward and reverse reactions.",
        ],
        remember: [
          "Equilibrium is reached sooner, but its position does not change.",
        ],
      },
      {
        id: "ck-10-2",
        title: "Free energy vs speed",
        intro:
          "At constant temperature and pressure, $\\Delta G=\\Delta H-T\\Delta S$.",
        points: [
          "Negative reaction Gibbs energy favours the forward direction; positive favours the reverse.",
          "At equilibrium, $\\Delta_r G=0$.",
        ],
        remember: [
          "A catalyst changes neither the reaction Gibbs energy nor the equilibrium constant.",
        ],
      },
      {
        id: "ck-10-3",
        title: "Inhibition",
        intro: "An **inhibitor** slows a reaction.",
        points: [
          "It may block active sites or remove reactive intermediates.",
          "A higher apparent barrier is one possible explanation, not a universal mechanism.",
        ],
        remember: ["Distinguish a slower rate from a change in equilibrium."],
      },
    ],
  },
];
