import type { FlashCardGroup } from "@/components/flash-cards";
import { flashCards as charges } from "./electric-charges-and-fields/flashcards";
import { flashCards as currentElectricity } from "./current-electricity/flashcards";
import { flashCards as potential } from "./electrostatic-potential-and-capacitance/flashcards";
import { flashCards as movingCharges } from "./moving-charges-and-magnetism/flashcards";
import { flashCards as magnetism } from "./magnetism-and-matter/flashcards";
import { flashCards as induction } from "./electromagnetic-induction/flashcards";
import { flashCards as alternating } from "./alternating-current/flashcards";
import { flashCards as waves } from "./electromagnetic-waves/flashcards";
import { flashCards as rayOptics } from "./ray-optics-and-optical-instruments/flashcards";
import { flashCards as waveOptics } from "./wave-optics/flashcards";
import { flashCards as dualNature } from "./dual-nature-of-radiation-and-matter/flashcards";
import { flashCards as nuclei } from "./nuclei/flashcards";
import { flashCards as semiconductors } from "./semiconductor-electronics/flashcards";
import { flashCards as atoms } from "./atoms/flashcards";

export const physicsFlashCards: {
  slug: string;
  id: string;
  title: string;
  groups: FlashCardGroup[];
}[] = [
  charges,
  currentElectricity,
  potential,
  movingCharges,
  magnetism,
  induction,
  alternating,
  waves,
  rayOptics,
  waveOptics,
  dualNature,
  nuclei,
  semiconductors,
  atoms,
];
