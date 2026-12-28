import type { Deck } from "@/components/flash-cards/deck/types";
import * as art from "./art";

const studio = (formula: string) =>
  `/chemistry/solutions/formula-studio?formula=${formula}`;
const model = (slug: string) => `/chemistry/solutions/3d-models?model=${slug}`;

/** Twenty cards in the order of the chapter. */
export const solutionsDeck: Deck = {
  id: "chemistry-solutions",
  title: "Solutions",
  Token: art.Tube,
  cards: [
    {
      id: "one-phase",
      topic: "What is a solution",
      question: "Salt in water or oil in water: which one is a solution?",
      answer: "Salt in water. It is the same everywhere, in one phase.",
      formula: String.raw`\text{solution}=\text{solute}+\text{solvent}`,
      notes: [
        {
          key: "Solvent",
          text: "it decides the physical state of the solution. It is usually the larger part.",
        },
        {
          key: "Solute",
          text: "one or more substances that dissolve. One solute makes a binary solution.",
        },
        {
          key: "Heterogeneous",
          text: "oil and water, or sand and water. You can see two phases.",
        },
      ],
      hint: "Use both words in the definition: homogeneous mixture and two or more components.",
      link: { label: "See it in 3D", href: model("homogeneous-hetrogeneous") },
      ground: "#8A1538",
      ink: "#FFFFFF",
      accent: "#8A1538",
      Art: art.OnePhase,
    },
    {
      id: "types",
      topic: "Types of solutions",
      question: "Can a solid be a solution?",
      answer: "Yes. In jewellery gold, copper atoms are spread evenly in gold.",
      formula: String.raw`3\ \text{solutes}\times3\ \text{solvents}=9\ \text{types}`,
      notes: [
        {
          key: "Solid",
          text: "copper in gold, amalgam of mercury with sodium, hydrogen in palladium.",
        },
        {
          key: "Liquid",
          text: "glucose in water, ethanol in water, oxygen in water.",
        },
        {
          key: "Gas",
          text: "camphor in nitrogen, chloroform vapour in nitrogen, oxygen and nitrogen in air.",
        },
      ],
      hint: "Name the type after the solvent. Hydrogen in palladium is a solid solution.",
      link: { label: "See it in 3D", href: model("types-of-solutions") },
      ground: "#3A3D4A",
      ink: "#FFFFFF",
      accent: "#3A3D4A",
      Art: art.GoldRing,
    },
    {
      id: "percentage",
      topic: "Percentage concentration",
      question: "5 g of salt in 95 g of water. What is the mass %?",
      answer: "5 %, because the whole solution weighs 100 g.",
      formula: String.raw`\text{mass \%}=\dfrac{\text{mass of solute}}{\text{mass of solution}}\times100`,
      notes: [
        {
          key: "Volume %",
          text: "mL of solute in 100 mL of solution. 35 % glycol in water is used as antifreeze.",
        },
        {
          key: "Mass by volume %",
          text: "g of solute in 100 mL of solution. Common in medicine.",
        },
        {
          key: "With heat",
          text: "volume changes, so volume % and mass by volume % change. Mass % does not.",
        },
      ],
      hint: "Divide by the solution, not by the solvent. Add the mass of the solute first.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#A8E063",
      ink: "#1B1B24",
      accent: "#3C7A0A",
      Art: art.Scale,
    },
    {
      id: "ppm",
      topic: "Parts per million",
      question: "How small is 1 ppm?",
      answer: "1 mg in 1 kg. One part in a million parts.",
      formula: String.raw`\text{ppm}=\dfrac{\text{parts of solute}}{\text{parts of solution}}\times10^{6}`,
      notes: [
        {
          key: "Used for",
          text: "traces, such as pollutants in water or air.",
        },
        {
          key: "Fluoride in water",
          text: "1 ppm protects teeth, 1.5 ppm makes them mottled.",
        },
        { key: "ppb", text: "the same with $10^{9}$ in place of $10^{6}$." },
      ],
      hint: "In dilute water solutions 1 ppm by mass is about 1 mg per litre.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#0A4A8F",
      ink: "#FFFFFF",
      accent: "#0A4A8F",
      Art: art.OneInMillion,
    },
    {
      id: "mole-fraction",
      topic: "Mole fraction",
      question: "3 mol of A and 7 mol of B. What share is A?",
      answer: "0.3. The rest, 0.7, is B. Together they make 1.",
      formula: String.raw`x_A=\dfrac{n_A}{n_A+n_B}\qquad x_A+x_B=1`,
      notes: [
        {
          key: "No unit",
          text: "it is a ratio of moles, and heat does not change it.",
        },
        {
          key: "Needed for",
          text: "Raoult’s law, Henry’s law and relative lowering of vapour pressure.",
        },
        {
          key: "From molality in water",
          text: String.raw`$x_2=\dfrac{m}{m+55.5}$, as 1 kg of water is 55.5 mol.`,
        },
      ],
      hint: "Change grams into moles first. A ratio of masses is not a mole fraction.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#8E2DE2",
      ink: "#FFFFFF",
      accent: "#7A1FC9",
      Art: art.TenBalls,
    },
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
          text: "M and m are nearly equal, because 1 L of water is about 1 kg.",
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
      Art: art.WarmFlask,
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
      Art: art.Dilute,
    },
    {
      id: "normality",
      topic: "Normality",
      question: "One sulphuric acid. How many H⁺ can it give?",
      answer: "Two. So a 1 M solution of it is 2 N.",
      formula: String.raw`N=M\times n\text{-factor}`,
      notes: [
        {
          key: "n-factor",
          text: "acid: H⁺ given. Base: OH⁻ given. Salt: total positive charge.",
        },
        {
          key: "Equivalent mass",
          text: String.raw`$\dfrac{\text{molar mass}}{n\text{-factor}}$. For H₂SO₄ it is $98/2=49$.`,
        },
        {
          key: "In a titration",
          text: "$N_1V_1=N_2V_2$ works for every acid and base.",
        },
      ],
      hint: "The n-factor belongs to the reaction. Redox reactions count electrons.",
      link: {
        label: "Try it in the calculator",
        href: studio("concentration-calculator"),
      },
      ground: "#FF8FB1",
      ink: "#1B1B24",
      accent: "#B8245A",
      Art: art.TwoProtons,
    },
    {
      id: "saturated",
      topic: "Saturated solution",
      question: "Sugar stays at the bottom. Has dissolving stopped?",
      answer: "No. Dissolving and crystallising go on at the same speed.",
      formula: String.raw`\text{solute}+\text{solvent}\rightleftharpoons\text{solution}`,
      notes: [
        {
          key: "Saturated",
          text: "no more solute dissolves at that temperature and pressure.",
        },
        { key: "Unsaturated", text: "more solute can still dissolve." },
        {
          key: "Solubility",
          text: "the largest amount that dissolves in a given amount of solvent, often 100 g.",
        },
      ],
      hint: "Write the words dynamic equilibrium and at a given temperature.",
      link: { label: "See it in 3D", href: model("saturated-unsaturated") },
      ground: "#8FE8DA",
      ink: "#1B1B24",
      accent: "#0B7468",
      Art: art.Balance,
    },
    {
      id: "solid-solubility",
      topic: "Solubility of solids",
      question: "Hot tea takes more sugar. Is that true for every solid?",
      answer: "No. Only if dissolving takes heat in.",
      formula: String.raw`\Delta_{\text{sol}}H>0:\ \text{heat}\uparrow\ \Rightarrow\ \text{solubility}\uparrow`,
      notes: [
        {
          key: "Gives heat out",
          text: String.raw`$\Delta_{\text{sol}}H<0$, so the solid dissolves less when it is hot.`,
        },
        {
          key: "Like dissolves like",
          text: "salt and sugar in water, naphthalene in benzene.",
        },
        {
          key: "Pressure",
          text: "almost no effect, because solids and liquids hardly compress.",
        },
      ],
      hint: "Give Le Chatelier’s principle as the reason.",
      link: { label: "See it in 3D", href: model("dissolution") },
      ground: "#7B3F1D",
      ink: "#FFFFFF",
      accent: "#7B3F1D",
      Art: art.HotTea,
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
          text: "carbon dioxide is pressed into soda bottles, then they are sealed.",
        },
      ],
      hint: "Write “partial pressure of the gas” and “at constant temperature” in the statement.",
      link: { label: "See it in 3D", href: model("carbonated-beverage") },
      ground: "#D8460A",
      ink: "#FFFFFF",
      accent: "#C23E05",
      Art: art.Soda,
    },
    {
      id: "henry-uses",
      topic: "Henry’s law in life",
      question: "A diver comes up too fast. What goes wrong?",
      answer: "Dissolved nitrogen leaves the blood as bubbles: the bends.",
      formula: String.raw`p\downarrow\ \Rightarrow\ x\downarrow`,
      notes: [
        {
          key: "Diver’s tank",
          text: "11.7 % helium, 56.2 % nitrogen and 32.1 % oxygen. Helium dissolves less.",
        },
        {
          key: "High mountains",
          text: "low oxygen pressure gives little oxygen in the blood: anoxia.",
        },
        {
          key: "Lakes",
          text: "cold water holds more oxygen, so fish feel better in it.",
        },
      ],
      hint: "Bends come from a fast drop of pressure. Anoxia comes from low pressure of oxygen.",
      link: { label: "See it in 3D", href: model("scuba-divers") },
      ground: "#06384F",
      ink: "#FFFFFF",
      accent: "#0A5A7D",
      Art: art.Diver,
    },
    {
      id: "vapour-pressure",
      topic: "Vapour pressure",
      question: "Acetone or water: which drop is gone first?",
      answer: "Acetone. Its molecules hold each other less, so more escape.",
      formula: String.raw`\text{weak forces}\ \Rightarrow\ \text{high }p^{\circ}`,
      notes: [
        {
          key: "Meaning",
          text: "pressure of the vapour in equilibrium with its liquid in a closed vessel.",
        },
        {
          key: "Heat",
          text: "raises it, because more molecules have enough energy to escape.",
        },
        {
          key: "Boiling",
          text: "starts when it equals the pressure of the air. High $p^{\\circ}$ means a low boiling point.",
        },
      ],
      hint: "It depends on the liquid and the temperature, not on the amount of liquid.",
      link: { label: "Try it in the calculator", href: studio("raoults-law") },
      ground: "#BFE3FF",
      ink: "#1B1B24",
      accent: "#0B63A8",
      Art: art.TwoDrops,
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
      Art: art.TwoLiquids,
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
      Art: art.Friends,
    },
    {
      id: "azeotropes",
      topic: "Azeotropes",
      question: "Why does distilling ethanol stop at 95 %?",
      answer: "Liquid and vapour then have the same composition.",
      formula: String.raw`x_A=y_A`,
      notes: [
        {
          key: "Minimum boiling",
          text: "from a large positive deviation. Ethanol + water, about 95 % ethanol by volume.",
        },
        {
          key: "Maximum boiling",
          text: "from a large negative deviation. Nitric acid + water, about 68 % acid by mass, boils at 393.5 K.",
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
      Art: art.Still,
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
      Art: art.CrowdedSurface,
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
      Art: art.TwoMarks,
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
          text: "0.9 % (mass/volume) NaCl. In weaker salt blood cells swell, in stronger salt they shrink.",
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
      Art: art.Membrane,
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
      Art: art.SplitAndPair,
    },
  ],
};
