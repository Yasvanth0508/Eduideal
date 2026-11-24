import type { FlashCardGroup } from "@/components/flash-cards";

const t = String.raw;

export const flashCardGroups: FlashCardGroup[] = [
  /* ───────────── 1. Rate of reaction ───────────── */
  {
    slug: "rate-of-reaction",
    title: "Rate of Reaction",
    description: "What rate means, its sign and units, average and instantaneous rate.",
    tone: "sky",
    cards: [
      {
        id: "rr-1",
        title: "What is Chemical Kinetics?",
        intro: "The branch of chemistry that studies **how fast** reactions go.",
        points: [
          "The **speed (rate)** of chemical reactions.",
          "The **factors** that affect the rate.",
          "The **mechanism**: the steps by which a reaction proceeds.",
          t`**Thermodynamics** tells whether a reaction can occur ($\Delta G < 0$). **Kinetics** tells how fast it occurs.`,
        ],
        remember: [
          "Feasible does **not** mean fast.",
          t`A reaction with $\Delta G < 0$ can still be very slow.`,
        ],
      },
      {
        id: "rr-2",
        title: "Rate of a Reaction",
        intro:
          "Rate = change in concentration of a reactant or product per **unit time**.",
        points: [
          {
            text: t`For $R \to P$:`,
            formula: t`\text{Rate} = -\frac{\Delta[R]}{\Delta t} = +\frac{\Delta[P]}{\Delta t}`,
          },
          t`Reactants decrease, so $\Delta[R]$ is negative. The **minus sign** makes the rate positive.`,
          "Products increase, so the **plus sign** is used.",
          t`Units: $\mathrm{mol\,L^{-1}\,s^{-1}}$. For gases: $\mathrm{atm\,s^{-1}}$.`,
        ],
        remember: [
          "The rate of a reaction is **always positive**.",
          "There is no negative rate. The sign only keeps the value positive.",
        ],
      },
      {
        id: "rr-3",
        title: "Average vs Instantaneous Rate",
        intro: "The rate changes with time, so we measure it in two ways.",
        points: [
          t`**Average rate**: change over a time interval, $-\dfrac{C_2-C_1}{t_2-t_1}$. On the graph it is the slope of the **chord**.`,
          t`**Instantaneous rate**: rate at one instant, $-\dfrac{d[R]}{dt}$ as $\Delta t \to 0$. On the graph it is the slope of the **tangent**.`,
          "A reactant curve **falls** with time. A product curve **rises**.",
          "The rate falls with time because reactant concentration falls. The curve flattens.",
        ],
        remember: [
          "Chord → average rate. Tangent → instantaneous rate.",
          t`Shrink $\Delta t$ and the chord becomes the tangent.`,
        ],
      },
      {
        id: "rr-4",
        title: "Rate and Stoichiometry",
        intro: t`For $\alpha A + \beta B \to \gamma C + \delta D$, divide each rate by its **coefficient**.`,
        points: [
          {
            text: "The equation must be **balanced** first.",
            formula: t`\text{Rate} = -\frac{1}{\alpha}\frac{d[A]}{dt} = -\frac{1}{\beta}\frac{d[B]}{dt} = +\frac{1}{\gamma}\frac{d[C]}{dt} = +\frac{1}{\delta}\frac{d[D]}{dt}`,
          },
          t`Rate of **disappearance or appearance** of one species is just $d[X]/dt$, with no coefficient.`,
          "**Rate of reaction** divides by the coefficient. It is one value for the whole reaction.",
          {
            text: t`Example: $\mathrm{N_2 + 3H_2 \to 2NH_3}$`,
            formula: t`\text{Rate} = -\frac{d[N_2]}{dt} = -\frac{1}{3}\frac{d[H_2]}{dt} = +\frac{1}{2}\frac{d[NH_3]}{dt}`,
          },
        ],
        remember: [
          t`$H_2$ disappears 3 times as fast as $N_2$.`,
          t`$NH_3$ forms 2 times as fast as $N_2$ disappears.`,
        ],
      },
      {
        id: "rr-5",
        title: "Factors Affecting Rate",
        intro: "Six things change how fast a reaction goes.",
        points: [
          "**Nature of reactants**: ionic reactions are fast. Covalent reactions are slower because bonds must break.",
          "**Concentration**: more reactant means more collisions, so a faster reaction.",
          "**Temperature**: rate rises, roughly 2 to 3 times for every 10 °C.",
          "**Catalyst**: speeds up the reaction by lowering the activation energy. It is not consumed overall.",
          "**Surface area**: a finer solid reacts faster.",
          t`**Light**: photochemical reactions speed up with light intensity, e.g. $\mathrm{H_2 + Cl_2 \xrightarrow{h\nu} 2HCl}$.`,
        ],
        remember: ["Light matters only for **photochemical** reactions."],
      },
    ],
  },

  /* ───────────── 2. Rate law, order, molecularity ───────────── */
  {
    slug: "rate-law-order-molecularity-rate-constant",
    title: "Rate Law, Order & Molecularity",
    description: "Rate law, rate constant, units of k, order and molecularity.",
    tone: "emerald",
    cards: [
      {
        id: "rl-1",
        title: "Rate Law and Rate Constant",
        intro:
          "The rate law gives the rate in terms of reactant **concentrations**, each raised to a power.",
        points: [
          {
            text: t`For $\alpha A + \beta B \to$ products:`,
            formula: t`\text{Rate} = k[A]^{x}[B]^{y}`,
          },
          t`$x$ and $y$ **may or may not** equal the coefficients.`,
          "The rate law is found by **experiment**, not from the balanced equation.",
          t`$k$ is the rate when every concentration is 1 mol L$^{-1}$, so it is the **specific reaction rate**.`,
          t`$k$ depends on **temperature**, not on concentration.`,
          t`A larger $k$ means a faster reaction.`,
        ],
        remember: [
          t`Rate changes with concentration. $k$ does not.`,
        ],
      },
      {
        id: "rl-2",
        title: "Units of k",
        intro: t`For order $n$, $k = \dfrac{\text{Rate}}{[\text{conc}]^{n}}$, so its unit is $\mathrm{(mol\,L^{-1})^{1-n}\,s^{-1}}$.`,
        points: [
          t`**Zero order**: $\mathrm{mol\,L^{-1}\,s^{-1}}$`,
          t`**First order**: $\mathrm{s^{-1}}$`,
          t`**Second order**: $\mathrm{L\,mol^{-1}\,s^{-1}}$`,
          t`**Third order**: $\mathrm{L^{2}\,mol^{-2}\,s^{-1}}$`,
          t`The unit of **rate** is always $\mathrm{mol\,L^{-1}\,s^{-1}}$.`,
        ],
        remember: [
          t`Read the unit to find the order: $\mathrm{s^{-1}}$ → first, $\mathrm{L\,mol^{-1}\,s^{-1}}$ → second.`,
          "Only the power of the concentration unit matters, not the time unit.",
        ],
      },
      {
        id: "rl-3",
        title: "Order of Reaction",
        intro:
          "Order = the sum of the **powers** of the concentration terms in the rate law.",
        points: [
          {
            text: t`For $\text{Rate} = k[A]^{x}[B]^{y}$:`,
            formula: t`n = x + y`,
          },
          t`$x$ is the order with respect to $A$. $y$ is the order with respect to $B$.`,
          "Order can be **zero, a fraction or a whole number**.",
          "Order is found by **experiment**.",
          "Order applies to **elementary and complex** reactions.",
          t`Example: $\text{Rate} = k[A]^{1/2}[B]^{2}$ has order $2.5$.`,
        ],
        remember: ["Order does **not** have to match the coefficients."],
      },
      {
        id: "rl-4",
        title: "Molecularity",
        intro:
          "The number of species that **collide simultaneously** in an elementary step.",
        points: [
          t`**Unimolecular** (1 species): $\mathrm{NH_4NO_2 \to N_2 + 2H_2O}$`,
          t`**Bimolecular** (2 species): $\mathrm{2HI \to H_2 + I_2}$`,
          t`**Termolecular** (3 species): $\mathrm{2NO + O_2 \to 2NO_2}$`,
          "Always a **whole number** (1, 2 or 3). Never zero, negative or fractional.",
          "Above 3 is **very rare**: four or more molecules almost never collide at the same instant.",
          "Molecularity is a theoretical idea and applies to **elementary** reactions only.",
        ],
        remember: ["Molecularity comes from the mechanism. Order comes from experiment."],
      },
      {
        id: "rl-5",
        title: "Rate-Determining Step",
        intro: "In a complex reaction, the **slowest step** controls the overall rate.",
        points: [
          "An **elementary** reaction has one step, so order = molecularity. A **complex** reaction has two or more steps.",
          {
            text: t`Example: decomposition of $\mathrm{H_2O_2}$ catalysed by $\mathrm{I^-}$`,
            formula: t`\mathrm{2H_2O_2 \xrightarrow{I^-} 2H_2O + O_2}`,
          },
          t`**Step 1 (slow)**: $\mathrm{H_2O_2 + I^- \to H_2O + IO^-}$`,
          t`**Step 2 (fast)**: $\mathrm{H_2O_2 + IO^- \to H_2O + O_2 + I^-}$`,
          t`$\mathrm{IO^-}$ is the **intermediate**. $\mathrm{I^-}$ is the **catalyst**.`,
          {
            text: "The slow Step 1 decides the rate law, so the order is 2.",
            formula: t`\text{Rate} = k[\mathrm{H_2O_2}][\mathrm{I^-}]`,
          },
        ],
        remember: ["The intermediate does not appear in the overall equation."],
      },
      {
        id: "rl-6",
        title: "Order vs Molecularity",
        intro: "Two ideas that are often confused.",
        points: [
          "**Meaning**: order is the sum of powers in the rate law. Molecularity is the number of species colliding in an elementary step.",
          "**Found by**: order by experiment. Molecularity by theory.",
          "**Values**: order can be zero, a fraction or a whole number. Molecularity is a whole number (1 to 3).",
          "**Applies to**: order for elementary and complex reactions. Molecularity for elementary reactions only.",
          "**Same value** for a single-step elementary reaction. In a complex reaction, the order generally equals the molecularity of the slowest step.",
        ],
        remember: ["Order can be 0 or a fraction. Molecularity cannot."],
      },
    ],
  },

  /* ───────────── 3. Finding order from data ───────────── */
  {
    slug: "finding-order-and-rate-law-from-data",
    title: "Finding Order from Data",
    description: "How the rate changes with concentration, and the method of initial rates.",
    tone: "amber",
    cards: [
      {
        id: "fo-1",
        title: "Effect of Changing Concentration",
        intro: t`If rate $\propto [A]^{n}$, multiplying $[A]$ by $f$ multiplies the rate by $f^{\,n}$.`,
        points: [
          {
            text: "Rate factor:",
            formula: t`\frac{\text{Rate}_2}{\text{Rate}_1} = f^{\,n}`,
          },
          "**Zero order**: the rate does not change.",
          "**First order**: double → 2×, triple → 3×, half → ½.",
          "**Second order**: double → **4×**, triple → **9×**, half → **¼**.",
          "**Third order**: double → 8×.",
          t`Several reactants: multiply the factors. For $k[A]^{2}[B]$, doubling both gives $2^{2} \times 2^{1} = 8$ times.`,
        ],
        remember: ["Rate factor = (concentration factor) raised to the order."],
      },
      {
        id: "fo-2",
        title: "Method of Initial Rates",
        intro: "Compare two experiments where **only one concentration changes**.",
        points: [
          t`Assume $\text{Rate} = k[A]^{m}[B]^{n}$.`,
          t`Pick two experiments with the **same** $[B]$. Divide the rates. $k$ and $[B]$ cancel.`,
          t`Solve for $m$. Repeat for $n$ using two experiments with the same $[A]$.`,
          t`Overall order $= m + n$.`,
          {
            text: "Find k from any one experiment:",
            formula: t`k = \frac{\text{Rate}}{[A]^{m}[B]^{n}}`,
          },
          "Check the rate law against a different experiment.",
        ],
        remember: [
          "Change **one thing at a time** when comparing.",
          "Give k with its **unit**.",
        ],
      },
      {
        id: "fo-3",
        title: "One Reactant: Quick Check",
        intro: "With a single reactant, find which ratio stays **constant**.",
        points: [
          t`**Rate** constant → zero order, $\text{Rate} = k$`,
          t`**Rate / [A]** constant → first order, $\text{Rate} = k[A]$`,
          t`**Rate / [A]$^{2}$** constant → second order, $\text{Rate} = k[A]^{2}$`,
          "Measured data has small errors, so the ratio is only **nearly** constant.",
          t`Example: for $\mathrm{N_2O_5}$ the ratio Rate / $[\mathrm{N_2O_5}]$ is about $3.0 \times 10^{-2}\ \mathrm{min^{-1}}$ every time, so it is **first order**.`,
        ],
        remember: ["Round to the nearest whole-number order."],
      },
    ],
  },

  /* ───────────── 4. Zero and first order ───────────── */
  {
    slug: "integrated-rate-equations-and-half-life",
    title: "Zero & First Order Reactions",
    description: "Integrated rate equations, graphs and half-life.",
    tone: "violet",
    cards: [
      {
        id: "ir-1",
        title: "Zero-Order Reactions",
        intro: t`The rate is **independent** of concentration: $\text{Rate} = k$.`,
        points: [
          { text: "Integrated rate equation:", formula: t`[R] = [R]_0 - kt` },
          t`$k = \dfrac{[R]_0 - [R]}{t}$, with unit $\mathrm{mol\,L^{-1}\,s^{-1}}$.`,
          t`Graph of $[R]$ against $t$: a straight line with slope $-k$.`,
          "Graph of rate against $[R]$: a **horizontal** line.".replace(/\$\[R\]\$/, "concentration"),
          t`Half-life: $t_{1/2} = \dfrac{[R]_0}{2k}$. It is **proportional to $[R]_0$**.`,
          t`Examples: enzyme reactions with excess substrate, $\mathrm{H_2 + Cl_2 \xrightarrow{h\nu} 2HCl}$, and $\mathrm{NH_3}$ on hot Pt at high pressure.`,
        ],
        remember: [
          "On a metal surface, a reaction is zero order only when the surface is **saturated** with gas.",
        ],
      },
      {
        id: "ir-2",
        title: "First-Order Reactions",
        intro: t`The rate depends on **one** concentration to the power 1: $\text{Rate} = k[R]$.`,
        points: [
          { text: "Integrated rate equation:", formula: t`\ln[R] = \ln[R]_0 - kt` },
          {
            text: t`In log form, with $a$ = initial amount and $a - x$ = amount left:`,
            formula: t`k = \frac{2.303}{t}\log\frac{[R]_0}{[R]} = \frac{2.303}{t}\log\frac{a}{a - x}`,
          },
          t`Graph of $\ln[R]$ against $t$: a straight line with slope $-k$.`,
          t`Graph of $\log\dfrac{[R]_0}{[R]}$ against $t$: a line through the origin with slope $\dfrac{k}{2.303}$.`,
          t`Unit of $k$: $\mathrm{s^{-1}}$.`,
          t`Examples: $\mathrm{N_2O_5}$ decomposition, radioactive decay, $\mathrm{NH_4NO_2}$ decomposition.`,
        ],
        remember: [t`$a$ is what you start with. $a - x$ is what is left.`],
      },
      {
        id: "ir-3",
        title: "Half-Life",
        intro:
          "Half-life is the time in which the concentration falls to **half** its initial value.",
        points: [
          t`**First order**: $t_{1/2} = \dfrac{0.693}{k}$`,
          "It is **independent** of the initial concentration. Every half-life halves what is left.",
          t`**Zero order**: $t_{1/2} = \dfrac{[R]_0}{2k}$. It **depends** on $[R]_0$.`,
          t`Fraction left after $n$ half-lives: $\left(\tfrac{1}{2}\right)^{n}$.`,
          t`Example: $t_{1/2} = 10$ min. After 1 hour, $n = 6$, so $\tfrac{1}{64}$ is left.`,
        ],
        remember: [
          "First order: half-life is constant.",
          "Zero order: bigger starting amount, longer half-life.",
        ],
      },
      {
        id: "ir-4",
        title: "Zero vs First Order",
        intro: "The main differences side by side.",
        points: [
          t`**Rate law**: zero $\text{Rate} = k$. First $\text{Rate} = k[R]$.`,
          t`**Integrated**: zero $[R] = [R]_0 - kt$. First $\ln[R] = \ln[R]_0 - kt$.`,
          t`**Unit of k**: zero $\mathrm{mol\,L^{-1}\,s^{-1}}$. First $\mathrm{s^{-1}}$.`,
          t`**Straight-line plot**: zero $[R]$ vs $t$. First $\ln[R]$ vs $t$. Both have slope $-k$.`,
          t`**Half-life**: zero $\dfrac{[R]_0}{2k}$. First $\dfrac{0.693}{k}$.`,
          "**Depends on [R]₀?** Zero: yes. First: no.",
        ],
      },
      {
        id: "ir-5",
        title: "Time for a Given Fraction",
        intro: t`For a first-order reaction: $t = \dfrac{2.303}{k}\log\dfrac{1}{1 - f}$.`,
        points: [
          t`**50%**: $\dfrac{0.693}{k} = t_{1/2}$`,
          t`**75%**: $\dfrac{1.386}{k} = 2\,t_{1/2}$`,
          t`**90%**: $\dfrac{2.303}{k}$`,
          t`**99%**: $\dfrac{4.606}{k} = 2\,t_{90\%}$`,
        ],
        remember: [
          t`$t_{3/4} = 2\,t_{1/2}$`,
          t`$t_{99\%} = 2\,t_{90\%}$`,
        ],
      },
    ],
  },

  /* ───────────── 5. Pseudo first order ───────────── */
  {
    slug: "pseudo-first-order-reactions",
    title: "Pseudo First-Order Reactions",
    description: "Reactions that behave as first order because one reactant is in excess.",
    tone: "rose",
    cards: [
      {
        id: "pf-1",
        title: "Pseudo First-Order Reactions",
        intro:
          "Not truly first order, but it **obeys a first-order rate law** because one reactant is in large excess.",
        points: [
          t`$\text{Rate} = k'[A][B]$. If $[B]$ is in large excess, it stays practically constant.`,
          {
            text: "So the rate depends on one concentration only:",
            formula: t`\text{Rate} = k[A], \qquad k = k'[B]`,
          },
          "The excess reactant is usually the **solvent**, such as water.",
          "**Molecularity** is more than 1, but the **order** is 1.",
        ],
        remember: ["Order depends on what actually changes during the reaction."],
      },
      {
        id: "pf-2",
        title: "Examples",
        intro: "Three reactions where the other reactant is in excess.",
        points: [
          t`**Ester hydrolysis**: $\mathrm{CH_3COOC_2H_5 + H_2O \xrightarrow{H^+} CH_3COOH + C_2H_5OH}$. Rate $= k[\text{ester}]$. Molecularity 2, order 1.`,
          t`**Inversion of cane sugar**: $\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+}}$ glucose + fructose. Rate $= k[\mathrm{C_{12}H_{22}O_{11}}]$. Molecularity 2, order 1.`,
          t`**Acetic anhydride + excess ethanol**: $(\mathrm{CH_3CO})_2\mathrm{O} + 2\mathrm{C_2H_5OH}$. Molecularity 3, order 1 (as in the class notes).`,
          "**How to check**: if the first-order equation gives the same k at every time, the reaction is first order in that reactant.",
        ],
        remember: ["Molecularity does not have to match the order."],
      },
    ],
  },

  /* ───────────── 6. First-order numericals ───────────── */
  {
    slug: "first-order-numericals",
    title: "First-Order Numericals",
    description: "Formula toolkit, setting up problems, gas-phase data and carbon dating.",
    tone: "orange",
    cards: [
      {
        id: "fn-1",
        title: "Formula Toolkit",
        intro: "Pick the formula that matches what is given.",
        points: [
          t`**Rate constant**: $k = \dfrac{2.303}{t}\log\dfrac{[R]_0}{[R]}$`,
          t`**Half-life**: $t_{1/2} = \dfrac{0.693}{k}$`,
          t`**Fraction left**: $\left(\tfrac{1}{2}\right)^{n}$, with $n = \dfrac{t}{t_{1/2}}$`,
          t`**Time for fraction $f$**: $t = \dfrac{2.303}{k}\log\dfrac{1}{1 - f}$`,
          "If k is not given, **find it first** from the data or from the half-life.",
        ],
        remember: ["Keep the same time unit all the way through."],
      },
      {
        id: "fn-2",
        title: "Setting Up the Problem",
        intro: t`Convert the wording into $a$ and $a - x$ before using a formula.`,
        points: [
          t`30% decomposed → $a = 100$, $a - x = 70$`,
          t`75% complete → $a = 100$, $a - x = 25$`,
          t`10% remains → $a - x = 10$`,
          t`Falls from 0.6 to 0.2 mol L$^{-1}$ → $a = 0.6$, $a - x = 0.2$`,
          "Convert time: 1 h = 60 min = 3600 s.",
          t`Use $\log$ with 2.303, or $\ln$ without it. Never mix them.`,
        ],
        remember: [t`The unit of $k$ follows the time unit you used.`],
      },
      {
        id: "fn-3",
        title: "Gas-Phase Reactions",
        intro: t`For $A(g) \to B(g) + C(g)$ at constant volume and temperature, the total pressure rises.`,
        points: [
          t`$P_t = (P_0 - x) + x + x = P_0 + x$, so $x = P_t - P_0$.`,
          t`Pressure of $A$: $p_A = 2P_0 - P_t$`,
          {
            text: "Use pressure in place of concentration:",
            formula: t`k = \frac{2.303}{t}\log\frac{P_0}{2P_0 - P_t}`,
          },
          t`Example: $P_0 = 0.30$ atm, $P_t = 0.50$ atm at 300 s. Then $p_A = 0.10$ atm and $k \approx 3.66 \times 10^{-3}\ \mathrm{s^{-1}}$.`,
        ],
        remember: [
          t`Never put $P_t$ directly in the log.`,
          "This formula works only for A → B + C, with only A at the start.",
        ],
      },
      {
        id: "fn-4",
        title: "Radioactive Decay & Carbon Dating",
        intro:
          "Radioactive decay is **first order**. Activity plays the role of concentration.",
        points: [
          t`$k = \dfrac{0.693}{t_{1/2}}$`,
          t`$t = \dfrac{2.303}{k}\log\dfrac{A_0}{A}$`,
          t`Living trees are 100% activity. If 80% is left, $A_0 = 100$ and $A = 80$.`,
          t`Example: $^{14}\mathrm{C}$ has $t_{1/2} = 5730$ years. With 80% activity, the age is about **1845 years**.`,
        ],
        remember: ["Use 80, not 20, for the activity ratio."],
      },
      {
        id: "fn-5",
        title: "Common Mistakes",
        intro: "Check these before you write the final answer.",
        points: [
          "**Mixing time units**: convert hours and minutes to the unit of k first.",
          t`**Percent as $a - x$**: "30% decomposed" means $a - x = 70$, not 30.`,
          t`**Unit of $k$**: if you used minutes, $k$ is in $\mathrm{min^{-1}}$. Divide by 60 for $\mathrm{s^{-1}}$.`,
          "**Rate of reaction vs rate of disappearance**: they differ by the coefficient.",
          "**Rounding too early**: keep 4 digits and round at the end.",
        ],
      },
    ],
  },

  /* ───────────── 7. Temperature and Arrhenius ───────────── */
  {
    slug: "temperature-dependence-arrhenius-equation-activation-energy",
    title: "Temperature & Arrhenius Equation",
    description: "Effect of temperature, activation energy and the Arrhenius equation.",
    tone: "teal",
    cards: [
      {
        id: "ta-1",
        title: "Effect of Temperature",
        intro: "The rate of most reactions **increases** with temperature.",
        points: [
          t`$\mathrm{N_2O_5}$ decomposition: about **10 days** at 0 °C, **5 hours** at 25 °C, **12 minutes** at 50 °C.`,
          "Rule of thumb: the rate roughly **doubles** (2 to 3 times) for every 10 °C rise.",
          t`It is only an approximation. The exact factor depends on $E_a$.`,
        ],
        remember: ["Higher temperature → faster reaction."],
      },
      {
        id: "ta-2",
        title: "Arrhenius Equation",
        intro: t`Arrhenius explained how $k$ changes with temperature.`,
        points: [
          { text: "The equation:", formula: t`k = A\,e^{-E_a/RT}` },
          t`$A$ is the **frequency factor** (pre-exponential factor). It is related to the frequency of binary collisions.`,
          t`$E_a$ is the **activation energy**. $A$ and $E_a$ together are the **Arrhenius parameters**.`,
          t`$R = 8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}$ and $T$ is in **kelvin**.`,
          t`$e^{-E_a/RT}$ is the **fraction of molecules** with energy equal to or greater than $E_a$.`,
          t`Higher $T$ → larger fraction → larger $k$. Larger $E_a$ → smaller $k$.`,
        ],
        remember: [t`Always use $T$ in kelvin: K = °C + 273.`],
      },
      {
        id: "ta-3",
        title: "Maxwell–Boltzmann Picture",
        intro:
          "The graph of the fraction of molecules against kinetic energy is a curve with a peak.",
        points: [
          "The **peak** is the most probable kinetic energy.",
          "At $t + 10$ °C the peak shifts to the **right** and the curve **flattens**.",
          t`The area beyond $E_a$ becomes **much larger**.`,
          "More molecules can react, so the rate increases.",
          "The total area is the same, because the number of molecules does not change.",
        ],
        remember: [
          t`A small rise in temperature gives a large rise in the fraction above $E_a$.`,
        ],
      },
      {
        id: "ta-4",
        title: "Activation & Threshold Energy",
        intro: "Reactants must climb an energy barrier before they become products.",
        points: [
          "**Activation energy**: the extra energy the reactants must gain to reach the threshold.",
          "**Threshold energy**: the minimum energy for an effective collision.",
          {
            text: "How they relate:",
            formula: t`E_{\text{threshold}} = E_a + E_{\text{average, reactants}}`,
          },
          {
            text: "Colliding molecules form an unstable, high-energy **activated complex**, which gives the product:",
            formula: t`\mathrm{H_2 + I_2 \to [\,H\cdots I\ \cdots\ H\cdots I\,] \to 2HI}`,
          },
          t`On the energy profile, the hill height above the reactants is $E_a$. The difference between reactants and products is $\Delta H$.`,
        ],
      },
      {
        id: "ta-5",
        title: "Forms of the Arrhenius Equation",
        intro: "Take logarithms to get straight-line forms.",
        points: [
          { text: "Natural log:", formula: t`\ln k = \ln A - \frac{E_a}{RT}` },
          { text: "Base-10 log:", formula: t`\log k = \log A - \frac{E_a}{2.303\,RT}` },
          t`Plot $\log k$ against $1/T$: a straight line with slope $-\dfrac{E_a}{2.303R}$ and intercept $\log A$.`,
          {
            text: t`Two temperatures ($A$ cancels):`,
            formula: t`\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left[\frac{T_2 - T_1}{T_1T_2}\right]`,
          },
        ],
        remember: [t`Slope of the $\log k$ vs $1/T$ graph is $-E_a / 2.303R$.`],
      },
    ],
  },

  /* ───────────── 8. Collision theory and catalysis ───────────── */
  {
    slug: "collision-theory-and-catalysis",
    title: "Collision Theory & Catalysis",
    description: "Effective collisions, the probability factor and how catalysts work.",
    tone: "pink",
    cards: [
      {
        id: "ct-1",
        title: "Collision Theory",
        intro: "Reactant molecules are treated as **hard spheres**.",
        points: [
          "A reaction happens only when molecules **collide** with suitable kinetic energy.",
          "The colliding molecules form an **intermediate**, which goes on to give the product.",
          t`**Collision frequency** $Z$: collisions per second in a given volume. For gases it is about $10^{25}$ to $10^{28}$.`,
          "An **effective** collision gives product. An ineffective one only rebounds.",
          "Only a small fraction of collisions are effective.",
        ],
        remember: ["Collision alone is not enough. It must be effective."],
      },
      {
        id: "ct-2",
        title: "Two Barriers to an Effective Collision",
        intro: "Both conditions must be met.",
        points: [
          "**Energy barrier**: the molecules must have at least the **threshold energy**.",
          "**Orientation barrier**: the molecules must approach in the **right geometry**.",
          t`Example $\mathrm{CH_3Cl + OH^-}$: attack on the Cl side gives repulsion and **no product**.`,
          t`Attack from the side **opposite to Cl** gives attraction. It goes through $[\mathrm{Cl\cdots CH_3\cdots OH}]^{-}$ to $\mathrm{CH_3OH + Cl^-}$.`,
        ],
        remember: [
          "High energy with wrong orientation gives no reaction.",
          "This is why a reaction can be slow even when many molecules have more than the threshold energy.",
        ],
      },
      {
        id: "ct-3",
        title: "Rate from Collision Theory",
        intro: "Rate depends on how often molecules collide and how many collisions are effective.",
        points: [
          { text: "Energy factor only:", formula: t`\text{Rate} = Z_{AB}\,e^{-E_a/RT}` },
          t`$e^{-E_a/RT}$ is the fraction of collisions with enough energy.`,
          t`$P$ is the **probability (steric) factor**: the fraction of collisions with the correct orientation.`,
          { text: "With orientation included:", formula: t`\text{Rate} = P\,Z_{AB}\,e^{-E_a/RT}` },
        ],
        remember: [t`A small $P$ means a slow reaction, even if the energy is high.`],
      },
      {
        id: "ct-4",
        title: "Catalyst",
        intro:
          "Changes the rate **without being consumed overall**. It is regenerated at the end.",
        points: [
          t`**Positive catalyst**: lowers $E_a$, so more molecules cross the barrier. The rate increases.`,
          t`**Negative catalyst (inhibitor)**: raises $E_a$. The rate decreases.`,
          t`A catalyst does **not change $\Delta G$**, so it cannot start a non-spontaneous reaction.`,
          t`$\Delta G < 0$ spontaneous. $\Delta G > 0$ non-spontaneous. $\Delta G = 0$ equilibrium.`,
          t`It also does not change $\Delta H$ or the equilibrium yield.`,
          t`Example: $\mathrm{I^-}$ is used in Step 1 of $\mathrm{H_2O_2}$ decomposition and regenerated in Step 2.`,
        ],
        remember: ["A catalyst changes **how fast**, not **whether**."],
      },
    ],
  },

  /* ───────────── 9. Arrhenius numericals ───────────── */
  {
    slug: "arrhenius-numericals",
    title: "Arrhenius Numericals",
    description: "Steps, worked examples and pitfalls for activation energy problems.",
    tone: "sky",
    cards: [
      {
        id: "an-1",
        title: "Steps for Every Problem",
        intro: "One formula connects $k_1$, $k_2$, $T_1$, $T_2$ and $E_a$.",
        points: [
          {
            text: "The two-temperature formula:",
            formula: t`\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left[\frac{T_2 - T_1}{T_1T_2}\right]`,
          },
          "Write what is given. Convert temperatures to **kelvin** (K = °C + 273).",
          t`Find $\log(k_2/k_1)$. Doubles: $0.3010$. Triples: $0.4771$. Four times: $0.6021$.`,
          {
            text: "Rearranged for the activation energy:",
            formula: t`E_a = 2.303\,R\,\log\frac{k_2}{k_1}\times\frac{T_1T_2}{T_2 - T_1}`,
          },
          t`With $R = 8.314$, $E_a$ comes out in $\mathrm{J\,mol^{-1}}$. Divide by 1000 for kJ.`,
        ],
        remember: [
          t`Only the **ratio** $k_2/k_1$ matters. The actual values of $k$ are not needed.`,
        ],
      },
      {
        id: "an-2",
        title: "Worked Examples",
        intro: "Four quick examples of the method.",
        points: [
          {
            text: "Rate doubles from 298 K to 308 K:",
            formula: t`E_a = \frac{2.303 \times 8.314 \times 0.3010 \times 298 \times 308}{10} \approx 52.9\ \mathrm{kJ\,mol^{-1}}`,
          },
          t`$k$ rises from $2\times10^{-2}$ to $4\times10^{-2}$ between 300 K and 310 K: $E_a \approx 53.6\ \mathrm{kJ\,mol^{-1}}$.`,
          t`$k = 0.02\ \mathrm{s^{-1}}$ at 500 K and $0.07\ \mathrm{s^{-1}}$ at 700 K: $E_a \approx 18.2\ \mathrm{kJ\,mol^{-1}}$.`,
          t`Slope of $\log k$ vs $1/T$ is $-4250$ K: $E_a = 2.303 \times 8.314 \times 4250 \approx 81.4\ \mathrm{kJ\,mol^{-1}}$.`,
        ],
        remember: ["To find a temperature or a rate constant, use the same formula and solve for it."],
      },
      {
        id: "an-3",
        title: "Common Pitfalls",
        intro: "Most lost marks come from these.",
        points: [
          t`**Mixing J and kJ**: if $E_a$ is given in kJ, multiply by 1000 before substituting.`,
          t`**Using °C instead of K**: add 273 to every temperature.`,
          t`**Mixing $T_1$ and $T_2$**: keep $T_1$ with $k_1$ and $T_2$ with $k_2$.`,
          t`**Upside-down ratio**: use $k_2/k_1$ where $k_2$ belongs to the higher temperature.`,
          t`**Wrong log**: take the log of the ratio $k_2/k_1$, not of $k_2$ alone.`,
        ],
      },
    ],
  },
];