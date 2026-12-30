import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the Chemical Kinetics chapter: all formulas of the Formula
 * Studio with their rearranged forms, and those that only the lesson has. After
 * a change, run `npm run sheet:pdf` so that the download shows the same.
 */
export const kineticsSheet: SheetBox[] = [
  {
    title: "Average Rate (Reactant)",
    icon: "stopwatch",
    doodle: "tick tock",
    formulas: [
      {
        name: "Average rate",
        tex: String.raw`r_{avg}=-\dfrac{\Delta[R]}{\Delta t}=-\dfrac{[R]_2-[R]_1}{t_2-t_1}`,
        wide: true,
      },
      {
        name: "Rate from reactant",
        tex: String.raw`r=\dfrac{C_1-C_2}{\Delta t}`,
      },
      {
        name: "Time taken",
        tex: String.raw`\Delta t=\dfrac{C_1-C_2}{r}`,
      },
      {
        name: "Start concentration",
        tex: String.raw`C_1=C_2+r\Delta t`,
      },
      {
        name: "End concentration",
        tex: String.raw`C_2=C_1-r\Delta t`,
      },
    ],
  },
  {
    title: "Average Rate (Product)",
    icon: "growth",
    doodle: "grow!",
    formulas: [
      {
        name: "Average rate",
        tex: String.raw`r_{avg}=+\dfrac{\Delta[P]}{\Delta t}=\dfrac{[P]_2-[P]_1}{t_2-t_1}`,
        wide: true,
      },
      {
        name: "Rate from product",
        tex: String.raw`r=\dfrac{C_2-C_1}{\Delta t}`,
      },
      {
        name: "Time taken",
        tex: String.raw`\Delta t=\dfrac{C_2-C_1}{r}`,
      },
      {
        name: "Start concentration",
        tex: String.raw`C_1=C_2-r\Delta t`,
      },
      {
        name: "End concentration",
        tex: String.raw`C_2=C_1+r\Delta t`,
      },
    ],
  },
  {
    title: "Instantaneous Rate",
    icon: "balance",
    doodle: "balance!",
    formulas: [
      {
        name: "At one moment (R → P)",
        tex: String.raw`r=-\dfrac{d[R]}{dt}=+\dfrac{d[P]}{dt}`,
        wide: true,
      },
      {
        name: "For αA + βB → γC + δD",
        tex: String.raw`r=-\dfrac1\alpha\dfrac{d[A]}{dt}=-\dfrac1\beta\dfrac{d[B]}{dt}=\dfrac1\gamma\dfrac{d[C]}{dt}=\dfrac1\delta\dfrac{d[D]}{dt}`,
        wide: true,
      },
      {
        name: "Reaction rate from A",
        tex: String.raw`r=\dfrac{v_A}{\alpha}`,
      },
      {
        name: "Disappearance of A",
        tex: String.raw`v_A=\alpha r=-\dfrac{d[A]}{dt}`,
      },
    ],
  },
  {
    title: "Rate Law & Order",
    icon: "bars",
    doodle: "power!",
    formulas: [
      {
        name: "Rate law",
        tex: String.raw`r=k[A]^x[B]^y`,
      },
      {
        name: "Overall order",
        tex: String.raw`n=x+y`,
      },
      {
        name: "Rate constant",
        tex: String.raw`k=\dfrac{r}{[A]^x[B]^y}`,
      },
      {
        name: "Concentration of A",
        tex: String.raw`[A]=\left(\dfrac{r}{k[B]^y}\right)^{1/x}`,
      },
      {
        name: "Concentration of B",
        tex: String.raw`[B]=\left(\dfrac{r}{k[A]^x}\right)^{1/y}`,
      },
      {
        name: "Change [A] m times",
        tex: String.raw`r_2=m^x\,r_1`,
      },
    ],
  },
  {
    title: "Units",
    icon: "ruler",
    doodle: "check!",
    formulas: [
      {
        name: "Unit of rate",
        tex: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}=\mathrm{M\,s^{-1}}`,
      },
      {
        name: "Unit of k (order n)",
        tex: String.raw`[k]=\mathrm{M}^{1-n}\,\mathrm{s}^{-1}`,
      },
      {
        name: "Zero order k",
        tex: String.raw`\mathrm{M\,s^{-1}}`,
      },
      {
        name: "First order k",
        tex: String.raw`\mathrm{s^{-1}}`,
      },
      {
        name: "Second order k",
        tex: String.raw`\mathrm{M^{-1}\,s^{-1}}`,
      },
    ],
  },
  {
    title: "Peroxide with Iodide",
    icon: "peroxide",
    doodle: "fizz!",
    formulas: [
      {
        name: "Rate law",
        tex: String.raw`-\dfrac{d[H_2O_2]}{dt}=r=k[H_2O_2][I^-]`,
        wide: true,
      },
      {
        name: "Rate constant",
        tex: String.raw`k=\dfrac{r}{[H_2O_2][I^-]}`,
      },
      {
        name: "Peroxide",
        tex: String.raw`[H_2O_2]=\dfrac{r}{k[I^-]}`,
      },
      {
        name: "Iodide",
        tex: String.raw`[I^-]=\dfrac{r}{k[H_2O_2]}`,
      },
      {
        name: "Oxygen formed",
        tex: String.raw`\dfrac{d[O_2]}{dt}=\dfrac{r}{2}`,
      },
    ],
  },
  {
    title: "Zero Order Reaction",
    icon: "candle",
    doodle: "steady",
    formulas: [
      {
        name: "Rate",
        tex: String.raw`r=k[R]^0=k`,
      },
      {
        name: "Reactant left",
        tex: String.raw`[R]=[R]_0-kt`,
      },
      {
        name: "Rate constant",
        tex: String.raw`k=\dfrac{[R]_0-[R]}{t}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{[R]_0-[R]}{k}`,
      },
      {
        name: "Start concentration",
        tex: String.raw`[R]_0=[R]+kt`,
      },
      {
        name: "Time to finish",
        tex: String.raw`t_{end}=\dfrac{[R]_0}{k}`,
      },
    ],
  },
  {
    title: "Half-Life",
    icon: "hourglass",
    doodle: "half!",
    formulas: [
      {
        name: "Zero order",
        tex: String.raw`t_{1/2}=\dfrac{[R]_0}{2k}`,
      },
      {
        name: "First order",
        tex: String.raw`t_{1/2}=\dfrac{\ln 2}{k}=\dfrac{0.693}{k}`,
      },
      {
        name: "Zero order k",
        tex: String.raw`k=\dfrac{[R]_0}{2t_{1/2}}`,
      },
      {
        name: "First order k",
        tex: String.raw`k=\dfrac{\ln 2}{t_{1/2}}`,
      },
      {
        name: "Zero order start",
        tex: String.raw`[R]_0=2kt_{1/2}`,
      },
      {
        name: "Left after n half-lives (first order)",
        tex: String.raw`[R]=\dfrac{[R]_0}{2^n}`,
      },
    ],
  },
  {
    title: "First Order Reaction",
    icon: "decay",
    doodle: "decay",
    formulas: [
      {
        name: "Rate",
        tex: String.raw`r=\dfrac{dx}{dt}=k(a-x)`,
      },
      {
        name: "Straight line form",
        tex: String.raw`\ln(a-x)=\ln a-kt`,
      },
      {
        name: "Reactant left",
        tex: String.raw`[R]=[R]_0e^{-kt}`,
      },
      {
        name: "Start concentration",
        tex: String.raw`[R]_0=[R]e^{kt}`,
      },
      {
        name: "Rate constant",
        tex: String.raw`k=\dfrac{1}{t}\ln\dfrac{[R]_0}{[R]}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{1}{k}\ln\dfrac{[R]_0}{[R]}`,
      },
    ],
  },
  {
    title: "First Order (log form)",
    icon: "logline",
    doodle: "log it!",
    formulas: [
      {
        name: "Rate constant",
        tex: String.raw`k=\dfrac{2.303}{t}\log_{10}\dfrac{[R]_0}{[R]}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{2.303}{k}\log_{10}\dfrac{[R]_0}{[R]}`,
      },
      {
        name: "Log ratio",
        tex: String.raw`\log_{10}\dfrac{[R]_0}{[R]}=\dfrac{kt}{2.303}`,
      },
      {
        name: "With a and x",
        tex: String.raw`k=\dfrac{2.303}{t}\log_{10}\dfrac{a}{a-x}`,
      },
      {
        name: "Log ratio with a and x",
        tex: String.raw`\log_{10}\dfrac{a}{a-x}=\dfrac{kt}{2.303}`,
        wide: true,
      },
    ],
  },
  {
    title: "Pseudo First Order",
    icon: "crowd",
    doodle: "excess",
    formulas: [
      {
        name: "Rate (B in excess)",
        tex: String.raw`r=k'[A][B]^m=k[A]`,
      },
      {
        name: "Apparent constant",
        tex: String.raw`k=k'[B]^m`,
      },
      {
        name: "True constant",
        tex: String.raw`k'=\dfrac{r}{[A][B]^m}`,
      },
      {
        name: "Concentration of A",
        tex: String.raw`[A]=\dfrac{r}{k'[B]^m}`,
      },
      {
        name: "Excess reactant B",
        tex: String.raw`[B]=\left(\dfrac{r}{k'[A]}\right)^{1/m}`,
      },
    ],
  },
  {
    title: "Arrhenius Equation",
    icon: "thermometer",
    doodle: "hotter!",
    formulas: [
      {
        name: "Rate constant",
        tex: String.raw`k=Ae^{-E_a/(RT)}`,
      },
      {
        name: "Arrhenius constant",
        tex: String.raw`A=ke^{E_a/(RT)}`,
      },
      {
        name: "Activation energy",
        tex: String.raw`E_a=RT\ln(A/k)`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=\dfrac{E_a}{R\ln(A/k)}`,
      },
      {
        name: "ln form",
        tex: String.raw`\ln k=\ln A-\dfrac{E_a}{RT}`,
      },
      {
        name: "Slope of ln k against 1/T",
        tex: String.raw`-\dfrac{E_a}{R}`,
      },
      {
        name: "log form",
        tex: String.raw`\log_{10}k=\log_{10}A-\dfrac{E_a}{2.303\,RT}`,
        wide: true,
      },
      {
        name: "Fraction with enough energy",
        tex: String.raw`\dfrac{N_E}{N_T}=e^{-E_a/(RT)}`,
      },
    ],
  },
  {
    title: "Two Temperatures",
    icon: "warmer",
    doodle: "warmer",
    formulas: [
      {
        name: "log form",
        tex: String.raw`\log_{10}\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303\,R}\left(\dfrac1{T_1}-\dfrac1{T_2}\right)`,
        wide: true,
      },
      {
        name: "Same formula, one fraction",
        tex: String.raw`\log_{10}\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303\,R}\left[\dfrac{T_2-T_1}{T_1T_2}\right]`,
        wide: true,
      },
      {
        name: "Activation energy",
        tex: String.raw`E_a=\dfrac{R\ln(k_2/k_1)}{1/T_1-1/T_2}`,
        wide: true,
      },
      {
        name: "New rate constant",
        tex: String.raw`k_2=k_1e^{(E_a/R)(1/T_1-1/T_2)}`,
      },
      {
        name: "Old rate constant",
        tex: String.raw`k_1=k_2e^{(E_a/R)(1/T_2-1/T_1)}`,
      },
      {
        name: "Higher temperature",
        tex: String.raw`T_2=\left(\dfrac1{T_1}-\dfrac{R}{E_a}\ln\dfrac{k_2}{k_1}\right)^{-1}`,
      },
      {
        name: "Lower temperature",
        tex: String.raw`T_1=\left(\dfrac1{T_2}+\dfrac{R}{E_a}\ln\dfrac{k_2}{k_1}\right)^{-1}`,
      },
    ],
  },
  {
    title: "Collision Theory",
    icon: "collide",
    doodle: "crash!",
    formulas: [
      {
        name: "Rate (energy only)",
        tex: String.raw`r=Z_{AB}e^{-E_a/(RT)}`,
      },
      {
        name: "Rate with orientation",
        tex: String.raw`r=PZ_{AB}e^{-E_a/(RT)}`,
      },
      {
        name: "Steric factor",
        tex: String.raw`P=\dfrac{r}{Z_{AB}}e^{E_a/(RT)}`,
      },
      {
        name: "Collision frequency",
        tex: String.raw`Z_{AB}=\dfrac{r}{P}e^{E_a/(RT)}`,
      },
      {
        name: "Activation energy",
        tex: String.raw`E_a=RT\ln(PZ_{AB}/r)`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=\dfrac{E_a}{R\ln(PZ_{AB}/r)}`,
      },
    ],
  },
  {
    title: "Kinetic Energy Spread",
    icon: "bell",
    doodle: "spread",
    formulas: [
      {
        name: "Energy distribution",
        tex: String.raw`f(E)=\dfrac{2\sqrt E}{\sqrt\pi(RT)^{3/2}}\,e^{-E/(RT)}`,
        wide: true,
      },
      {
        name: "Most probable energy",
        tex: String.raw`E_{mp}=RT/2`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=2E_{mp}/R`,
      },
    ],
  },
  {
    title: "Threshold & Activation Energy",
    icon: "hill",
    doodle: "climb!",
    formulas: [
      {
        name: "Threshold (peak) energy",
        tex: String.raw`E_{peak}=E_R+E_a`,
      },
      {
        name: "Activation energy",
        tex: String.raw`E_a=E_{peak}-E_R`,
      },
      {
        name: "Energy of reactants",
        tex: String.raw`E_R=E_{peak}-E_a`,
      },
      {
        name: "Heat of reaction",
        tex: String.raw`\Delta H=E_P-E_R`,
      },
    ],
  },
  {
    title: "Catalyst & Inhibitor",
    icon: "shortcut",
    doodle: "shortcut",
    formulas: [
      {
        name: "Catalyst: new barrier",
        tex: String.raw`E'_a=E_a-D`,
      },
      {
        name: "Inhibitor: new barrier",
        tex: String.raw`E'_a=E_a+D`,
      },
      {
        name: "Catalyst: old barrier",
        tex: String.raw`E_a=E'_a+D`,
      },
      {
        name: "Inhibitor: old barrier",
        tex: String.raw`E_a=E'_a-D`,
      },
      {
        name: "Catalyst: change D",
        tex: String.raw`D=E_a-E'_a`,
      },
      {
        name: "Inhibitor: change D",
        tex: String.raw`D=E'_a-E_a`,
      },
    ],
  },
  {
    title: "Gibbs Free Energy",
    icon: "signpost",
    doodle: "go?",
    formulas: [
      {
        name: "Free energy",
        tex: String.raw`\Delta G=\Delta H-T\Delta S`,
      },
      {
        name: "Enthalpy",
        tex: String.raw`\Delta H=\Delta G+T\Delta S`,
      },
      {
        name: "Entropy",
        tex: String.raw`\Delta S=(\Delta H-\Delta G)/T`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=(\Delta H-\Delta G)/\Delta S`,
      },
      {
        name: "Spontaneous / not / equilibrium",
        tex: String.raw`\Delta G<0\qquad \Delta G>0\qquad \Delta G=0`,
        wide: true,
      },
    ],
  },
];
