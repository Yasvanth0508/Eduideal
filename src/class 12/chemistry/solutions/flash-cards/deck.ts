import type { Deck, DeckCard } from "@/components/flash-cards/deck/types";
import * as art from "./art";
import { flashCardGroups } from "./solutions-flash-data";

const studio = (formula: string) => ({
  label: "Try it in the calculator",
  href: `/chemistry/solutions/formula-studio?formula=${formula}`,
});
const model = (slug: string) => ({
  label: "See it in 3D",
  href: `/chemistry/solutions/3d-models?model=${slug}`,
});

type Look = Pick<
  DeckCard,
  "formula" | "link" | "ground" | "ink" | "accent" | "Art"
>;

/** Drawing, colours and main formula of each card, by the slug of its topic. */
const LOOKS: Record<string, Look> = {
  "introduction-to-solutions": {
    formula: String.raw`\text{solution}=\text{solute}+\text{solvent}`,
    link: model("homogeneous-hetrogeneous"),
    ground: "#8A1538",
    ink: "#FFFFFF",
    accent: "#8A1538",
    Art: art.OnePhase,
  },
  "types-of-solutions": {
    formula: String.raw`3\ \text{solutes}\times3\ \text{solvents}=9\ \text{types}`,
    link: model("types-of-solutions"),
    ground: "#3A3D4A",
    ink: "#FFFFFF",
    accent: "#3A3D4A",
    Art: art.GoldRing,
  },
  "concentration-of-solutions": {
    formula: String.raw`\text{mass \%}=\dfrac{5}{5+95}\times100=5\ \%`,
    link: studio("concentration-calculator"),
    ground: "#A8E063",
    ink: "#1B1B24",
    accent: "#3C7A0A",
    Art: art.Scale,
  },
  "mole-fraction-ppm-ppb-molarity-molality-and-mass-fraction": {
    formula: String.raw`\text{heat}\uparrow\ \Rightarrow\ M\downarrow,\ \ m\ \text{same}`,
    link: studio("concentration-calculator"),
    ground: "#C0222E",
    ink: "#FFFFFF",
    accent: "#C0222E",
    Art: art.WarmFlask,
  },
  "normality-and-equivalent-mass": {
    formula: String.raw`N=M\times X`,
    link: studio("concentration-calculator"),
    ground: "#FF8FB1",
    ink: "#1B1B24",
    accent: "#B8245A",
    Art: art.TwoProtons,
  },
  solubility: {
    formula: String.raw`S=\dfrac{\text{mass of solute}}{\text{mass of solvent}}\times100`,
    link: model("dissolution"),
    ground: "#7B3F1D",
    ink: "#FFFFFF",
    accent: "#7B3F1D",
    Art: art.HotTea,
  },
  "solubility-of-gases-and-henrys-law": {
    formula: String.raw`p=K_{\mathrm H}\,x`,
    link: model("carbonated-beverage"),
    ground: "#D8460A",
    ink: "#FFFFFF",
    accent: "#C23E05",
    Art: art.Soda,
  },
  "vapour-pressure-and-raoults-law": {
    formula: String.raw`p_{\text{total}}=p_A+p_B`,
    link: studio("raoults-law"),
    ground: "#0B6E6E",
    ink: "#FFFFFF",
    accent: "#0B6E6E",
    Art: art.TwoLiquids,
  },
  "ideal-and-non-ideal-solutions": {
    formula: String.raw`\text{Ideal: }\ \Delta H=0,\quad \Delta V=0`,
    link: {
      ...studio("ideal-non-ideal-solutions"),
      label: "Compare the graphs",
    },
    ground: "#2347C5",
    ink: "#FFFFFF",
    accent: "#2347C5",
    Art: art.Friends,
  },
  "colligative-properties-osmotic-pressure-and-abnormal-molar-mass": {
    formula: String.raw`\Delta T_f=i\,K_f\,m\qquad \pi=i\,CRT`,
    link: studio("vant-hoff-factor"),
    ground: "#1E1B3A",
    ink: "#FFFFFF",
    accent: "#4B3FC4",
    Art: art.SplitAndPair,
  },
};

/** One card to read for each topic. The words come from solutions-flash-data. */
export const solutionsDeck: Deck = {
  id: "chemistry-solutions",
  title: "Solutions",
  Token: art.Tube,
  cards: flashCardGroups.map(({ slug, description, cards: [card] }, i) => ({
    ...LOOKS[slug],
    id: slug,
    topic: `Topic ${i + 1}`,
    question: card.title,
    answer: card.intro ?? description,
    notes: card.points.map((point) =>
      typeof point === "string" ? { text: point } : point,
    ),
    hint: card.remember ?? [],
    hintLabel: "Remember",
  })),
};
