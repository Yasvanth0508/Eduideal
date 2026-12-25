import type { FlashCardGroup } from "@/components/flash-cards";
import { flashCards as currentElectricity } from "./current-electricity/flashcards";
import { flashCards as potential } from "./electrostatic-potential-and-capacitance/flashcards";
import { flashCards as movingCharges } from "./moving-charges-and-magnetism/flashcards";

export const physicsFlashCards: {
  slug: string;
  id: string;
  title: string;
  groups: FlashCardGroup[];
}[] = [currentElectricity, potential, movingCharges];
