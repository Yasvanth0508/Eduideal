import type { Deck } from "@/components/flash-cards/deck/types";
import {
  CrowdedSurface,
  Dilute,
  Friends,
  Membrane,
  Soda,
  SplitAndPair,
  Still,
  Tube,
  TwoLiquids,
  TwoMarks,
  WarmFlask,
} from "./art";

const studio = (formula: string) =>
  `/chemistry/solutions/formula-studio?formula=${formula}`;
const model = (slug: string) => `/chemistry/solutions/3d-models?model=${slug}`;

/** Ten cards with what the board exam asks most from this chapter. */
export const solutionsDeck: Deck = {
  id: "chemistry-solutions",
  title: "Solutions",
  Token: Tube,
  cards: [
    {
      id: "molarity-molality",
      topic: "Molarity and molality",
      question: "Warm up a solution. Which one changes, M or m?",
      answer: "Molarity M falls. Molality m stays the same.",
      formula: String.raw`M=\dfrac{n_2}{V_{\text{solution}}\,(\mathrm{L})}\quad\ m=\dfrac{n_2}{w_{\text{solvent}}\,(\mathrm{kg})}`,
      notes: [
        { key: "Why", text: "Volume grows on heating. Mass does not." },
        {
          key: "Also safe from heat",
          text: "mole fraction, mass % and ppm by mass. They use no volume.",
        },
        {
          key: "Very dilute in water",
          text: "M and m are nearly equal, because 1 L of water is about 1 kg.",
        },
      ],
      hint: "Molarity needs litres of solution. Molality needs kilograms of solvent only.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#C0222E",
      ink: "#FFFFFF",
      accent: "#C0222E",
      Art: WarmFlask,
    },
    {
      id: "dilution",
      topic: "Dilution and conversion",
      question: "Add water to juice. What stays the same?",
      answer: "The moles of solute stay the same.",
      formula: String.raw`M_1V_1=M_2V_2`,
      notes: [
        {
          key: "Mix two of the same kind",
          text: String.raw`$M=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}$`,
        },
        {
          key: "From mass % to M",
          text: String.raw`$M=\dfrac{\%\times d\times 10}{M_{\text{solute}}}$`,
        },
        {
          key: "From M to m",
          text: String.raw`$m=\dfrac{1000\,M}{1000\,d-M\,M_{\text{solute}}}$`,
        },
      ],
      hint: "Density $d$ is in g/mL and $M_{\\text{solute}}$ is the molar mass in g/mol.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#5B21A6",
      ink: "#FFFFFF",
      accent: "#5B21A6",
      Art: Dilute,
    },
    {
      id: "henrys-law",
      topic: "Henry’s law",
      question: "Open a cold drink. Why does it fizz?",
      answer: "The pressure drops, so less gas can stay dissolved.",
      formula: String.raw`p=K_{\mathrm H}\,x`,
      notes: [
        {
          key: "Solubility",
          text: String.raw`a larger $K_{\mathrm H}$ means less gas dissolves at the same pressure.`,
        },
        {
          key: "Heat",
          text: String.raw`$K_{\mathrm H}$ rises, so warm water holds less gas. Fish prefer cold water.`,
        },
        {
          key: "Uses",
          text: "soda bottles, helium in divers’ tanks (bends), and anoxia on high mountains.",
        },
      ],
      hint: "Write “partial pressure of the gas” and “at constant temperature” in the statement.",
      link: { label: "See it in 3D", href: model("carbonated-beverage") },
      ground: "#D8460A",
      ink: "#FFFFFF",
      accent: "#C23E05",
      Art: Soda,
    },
    {
      id: "raoults-law",
      topic: "Raoult’s law",
      question: "Two liquids in one flask. How much vapour does each give?",
      answer: "Each gives vapour in proportion to its mole fraction.",
      formula: String.raw`p_A=x_A\,p_A^{\circ}\qquad p_{\text{total}}=p_A+p_B`,
      notes: [
        {
          key: "In the vapour",
          text: String.raw`$y_A=p_A/p_{\text{total}}$. The vapour is richer in the more volatile liquid.`,
        },
        {
          key: "Graph",
          text: String.raw`$p$ against $x$ gives straight lines from $p_A^{\circ}$ and $p_B^{\circ}$.`,
        },
        {
          key: "Link to Henry",
          text: String.raw`Raoult’s law is Henry’s law with $K_{\mathrm H}=p^{\circ}$.`,
        },
      ],
      hint: "$x$ belongs to the liquid and $y$ to the vapour. Do not mix them up.",
      link: { label: "Try it in the calculator", href: studio("raoults-law") },
      ground: "#0B6E6E",
      ink: "#FFFFFF",
      accent: "#0B6E6E",
      Art: TwoLiquids,
    },
    {
      id: "deviations",
      topic: "Ideal and non-ideal solutions",
      question: "A meets B. Do they like each other?",
      answer: "Weak A–B pull: positive deviation. Strong A–B pull: negative.",
      formula: String.raw`\text{Ideal: }\ \Delta_{\text{mix}}H=0,\quad \Delta_{\text{mix}}V=0`,
      notes: [
        {
          key: "Positive",
          text: String.raw`$\Delta H>0$, $\Delta V>0$. Ethanol + acetone.`,
        },
        {
          key: "Negative",
          text: String.raw`$\Delta H<0$, $\Delta V<0$. Chloroform + acetone, which form a hydrogen bond.`,
        },
        {
          key: "Ideal",
          text: "n-hexane + n-heptane, benzene + toluene.",
        },
      ],
      hint: "Learn both signs together with one example for each kind.",
      link: {
        label: "Compare the graphs",
        href: studio("ideal-non-ideal-solutions"),
      },
      ground: "#2347C5",
      ink: "#FFFFFF",
      accent: "#2347C5",
      Art: Friends,
    },
    {
      id: "azeotropes",
      topic: "Azeotropes",
      question: "Why does distilling ethanol stop at 95 %?",
      answer: "Liquid and vapour then have the same composition.",
      formula: String.raw`x_A=y_A`,
      notes: [
        {
          key: "Minimum boiling",
          text: "from a large positive deviation. Ethanol + water, about 95 % ethanol by volume.",
        },
        {
          key: "Maximum boiling",
          text: "from a large negative deviation. Nitric acid + water, about 68 % acid by mass, boils at 393.5 K.",
        },
      ],
      hint: "An azeotrope boils at a constant temperature. Fractional distillation cannot separate it.",
      link: {
        label: "Compare the graphs",
        href: studio("ideal-non-ideal-solutions"),
      },
      ground: "#FFC21F",
      ink: "#2A1D00",
      accent: "#8A5A00",
      Art: Still,
    },
    {
      id: "vapour-pressure-lowering",
      topic: "Relative lowering of vapour pressure",
      question: "Sugar goes in. Why does less vapour come out?",
      answer: "Sugar takes places at the surface, so less water escapes.",
      formula: String.raw`\dfrac{p_1^{\circ}-p_1}{p_1^{\circ}}=x_2`,
      notes: [
        {
          key: "Dilute solution",
          text: String.raw`$x_2\approx\dfrac{w_2\,M_1}{M_2\,w_1}$ gives the molar mass $M_2$ of the solute.`,
        },
        {
          key: "Colligative",
          text: "it depends on the number of solute particles, not on their kind.",
        },
        {
          key: "All four",
          text: String.raw`relative lowering of $p$, $\Delta T_b$, $\Delta T_f$, $\pi$`,
        },
      ],
      hint: "Add the word non-volatile to the solute. 1 is the solvent, 2 is the solute.",
      link: {
        label: "Try it in the calculator",
        href: studio("relative-lowering-vapour-pressure"),
      },
      ground: "#0E7A4C",
      ink: "#FFFFFF",
      accent: "#0E7A4C",
      Art: CrowdedSurface,
    },
    {
      id: "boiling-freezing",
      topic: "Boiling and freezing point",
      question: "Dissolve sugar in water. When does it freeze and boil now?",
      answer: "It freezes at a lower and boils at a higher temperature.",
      formula: String.raw`\Delta T_b=K_b\,m\qquad \Delta T_f=K_f\,m`,
      notes: [
        {
          key: "Water",
          text: String.raw`$K_b=0.52$ and $K_f=1.86$ in $\mathrm{K\,kg\,mol^{-1}}$ (drawn here for 1 mol/kg).`,
        },
        {
          key: "Molar mass",
          text: String.raw`$M_2=\dfrac{1000\,K\,w_2}{\Delta T\,w_1}$ with $w_1$ in grams.`,
        },
        {
          key: "Uses",
          text: "salt on icy roads, ethylene glycol in car radiators.",
        },
      ],
      hint: String.raw`Add $\Delta T_b$ to the boiling point. Take $\Delta T_f$ away from the freezing point.`,
      link: {
        label: "Try it in the calculator",
        href: studio("depression-in-freezing-point"),
      },
      ground: "#C2185B",
      ink: "#FFFFFF",
      accent: "#B3134F",
      Art: TwoMarks,
    },
    {
      id: "osmosis",
      topic: "Osmosis and reverse osmosis",
      question: "Water or salt water: which way does the water move?",
      answer: "From the dilute side to the concentrated side.",
      formula: String.raw`\pi=CRT=\dfrac{n_2}{V}RT`,
      notes: [
        {
          key: "Reverse osmosis",
          text: String.raw`press harder than $\pi$ on the salt side. Pure water comes out of sea water.`,
        },
        {
          key: "Isotonic",
          text: "0.9 % (mass/volume) NaCl. In weaker salt blood cells swell, in stronger salt they shrink.",
        },
        {
          key: "Best for",
          text: "molar mass of proteins and polymers, as it works at room temperature.",
        },
      ],
      hint: String.raw`For $\pi$ in bar use $R=0.083\ \mathrm{L\,bar\,K^{-1}\,mol^{-1}}$ and $T$ in kelvin.`,
      link: { label: "See it in 3D", href: model("osmosis-reverse-osmosis") },
      ground: "#0878B8",
      ink: "#FFFFFF",
      accent: "#0669A3",
      Art: Membrane,
    },
    {
      id: "vant-hoff",
      topic: "van’t Hoff factor",
      question: "One NaCl goes in. How many particles come out?",
      answer: "Two, so every colligative effect is about twice as large.",
      formula: String.raw`i=\dfrac{\text{normal molar mass}}{\text{abnormal molar mass}}`,
      notes: [
        {
          key: "Splits, i > 1",
          text: String.raw`$\alpha=\dfrac{i-1}{n-1}$. KCl gives 2 and K₂SO₄ gives 3.`,
        },
        {
          key: "Joins, i < 1",
          text: String.raw`$\alpha=\dfrac{1-i}{1-1/n}$. Ethanoic acid pairs up in benzene, $i\approx0.5$.`,
        },
        {
          key: "Put it in",
          text: String.raw`$\Delta T_f=i\,K_f\,m$ and $\pi=i\,CRT$.`,
        },
      ],
      hint: "First ask if the solute splits or joins. Without i the whole answer is wrong.",
      link: {
        label: "Try it in the calculator",
        href: studio("vant-hoff-factor"),
      },
      ground: "#1E1B3A",
      ink: "#FFFFFF",
      accent: "#4B3FC4",
      Art: SplitAndPair,
    },
  ],
};
