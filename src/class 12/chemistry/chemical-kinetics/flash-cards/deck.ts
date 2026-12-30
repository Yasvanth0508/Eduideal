import type { Deck, DeckCard } from "@/components/flash-cards/deck/types";
import * as art from "./art";
import { flashCardGroups } from "./flash-card-groups";

const studio = (formula: string) => ({
  label: "Try it in the calculator",
  href: `/chemistry/chemical-kinetics/formula-studio?formula=${formula}`,
});
const model = (slug: string) => ({
  label: "See it in 3D",
  href: `/chemistry/chemical-kinetics/3d-models?model=${slug}`,
});

type Look = Pick<
  DeckCard,
  "formula" | "link" | "ground" | "ink" | "accent" | "Art"
>;

/** Drawing, colours and main formula of each card. */
const LOOKS: Record<string, Look> = {
  "ck-rate": {
    formula: String.raw`\text{rate}=\dfrac{\text{change in concentration}}{\text{time}}`,
    link: model("reaction-rate"),
    ground: "#0B5FA5",
    ink: "#FFFFFF",
    accent: "#0B5FA5",
    Art: art.RateBeaker,
  },
  "ck-average": {
    formula: String.raw`\text{rate}=\text{slope of the curve}`,
    link: studio("average-rate"),
    ground: "#F7C948",
    ink: "#1B1B24",
    accent: "#8F6400",
    Art: art.CurveSlopes,
  },
  "ck-factors": {
    formula: String.raw`\text{more contact}\ \Rightarrow\ \text{faster}`,
    link: model("rate-factors"),
    ground: "#6B4226",
    ink: "#FFFFFF",
    accent: "#6B4226",
    Art: art.LumpToPowder,
  },
  "ck-rate-law": {
    formula: String.raw`r=k[A]^2\ :\quad 2^2=4`,
    link: studio("rate-law"),
    ground: "#5B2BB5",
    ink: "#FFFFFF",
    accent: "#5B2BB5",
    Art: art.DoubleAndRate,
  },
  "ck-rate-constant": {
    formula: String.raw`[k]=\mathrm{M}^{1-n}\,\mathrm{s}^{-1}`,
    link: studio("rate-law"),
    ground: "#0F766E",
    ink: "#FFFFFF",
    accent: "#0F766E",
    Art: art.KeyOfHeat,
  },
  "ck-molecularity": {
    formula: String.raw`\text{molecularity}=1,\ 2\ \text{or}\ 3`,
    link: model("molecularity"),
    ground: "#D9480F",
    ink: "#FFFFFF",
    accent: "#C23E05",
    Art: art.OneTwoThree,
  },
  "ck-slow-step": {
    formula: String.raw`r=k\,[\mathrm{H_2O_2}][\mathrm{I^-}]`,
    link: studio("peroxide"),
    ground: "#1F2A44",
    ink: "#FFFFFF",
    accent: "#2C4A8F",
    Art: art.NarrowGate,
  },
  "ck-zero": {
    formula: String.raw`[R]=[R]_0-kt`,
    link: studio("zero-order-integrated"),
    ground: "#FFE3B3",
    ink: "#1B1B24",
    accent: "#A34A00",
    Art: art.SteadyCandles,
  },
  "ck-first": {
    formula: String.raw`\ln[R]=\ln[R]_0-kt`,
    link: studio("first-order-integrated"),
    ground: "#B3134F",
    ink: "#FFFFFF",
    accent: "#B3134F",
    Art: art.LogLine,
  },
  "ck-half-life": {
    formula: String.raw`t_{1/2}=\dfrac{0.693}{k}`,
    link: studio("first-order-half-life"),
    ground: "#1B7F3B",
    ink: "#FFFFFF",
    accent: "#1B7F3B",
    Art: art.Halving,
  },
  "ck-pseudo": {
    formula: String.raw`k=k'[B]`,
    link: studio("pseudo-first"),
    ground: "#7DD3FC",
    ink: "#1B1B24",
    accent: "#0B63A8",
    Art: art.WaterCrowd,
  },
  "ck-temperature": {
    formula: String.raw`T\uparrow\ \Rightarrow\ k\uparrow\ \Rightarrow\ \text{rate}\uparrow`,
    link: model("kinetic-energy"),
    ground: "#C62828",
    ink: "#FFFFFF",
    accent: "#C62828",
    Art: art.ColdAndHot,
  },
  "ck-arrhenius": {
    formula: String.raw`k=A\,e^{-E_a/RT}`,
    link: studio("arrhenius"),
    ground: "#FF9F5A",
    ink: "#1B1B24",
    accent: "#B34700",
    Art: art.ClimbingK,
  },
  "ck-collision": {
    formula: String.raw`E_{\text{threshold}}=E_a+E_R`,
    link: model("collision-theory"),
    ground: "#312E81",
    ink: "#FFFFFF",
    accent: "#4338CA",
    Art: art.EnergyHill,
  },
  "ck-catalyst": {
    formula: String.raw`E_a\downarrow\ \Rightarrow\ \text{rate}\uparrow`,
    link: model("catalysts"),
    ground: "#A7E8BD",
    ink: "#1B1B24",
    accent: "#1B7A43",
    Art: art.LowerPath,
  },
};

/** One or two cards to read for each topic. The words are in flash-card-groups. */
export const kineticsDeck: Deck = {
  id: "chemistry-chemical-kinetics",
  title: "Chemical Kinetics",
  Token: art.Stopwatch,
  cards: flashCardGroups.flatMap(({ description, cards }, i) =>
    cards.map((card, k) => ({
      ...LOOKS[card.id],
      id: card.id,
      topic:
        cards.length > 1
          ? `Topic ${i + 1} · Card ${k + 1} of ${cards.length}`
          : `Topic ${i + 1}`,
      question: card.title,
      answer: card.intro ?? description,
      notes: card.points.map((point) =>
        typeof point === "string" ? { text: point } : point,
      ),
      hint: card.remember ?? [],
      hintLabel: "Remember",
    })),
  ),
};
