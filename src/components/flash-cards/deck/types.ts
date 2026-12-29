import type React from "react";

export interface DeckNote {
  /** One or two words that the eye can find again. */
  key: string;
  /** Plain text with $math$. */
  text: string;
}
export interface DeckCard {
  id: string;
  topic: string;
  /** Asked on the cover. */
  question: string;
  /** The question answered in one line. */
  answer: string;
  /** The formula to remember, in LaTeX. */
  formula: string;
  notes: DeckNote[];
  /** What earns or loses marks in the board exam. */
  hint: string;
  /** Opens the topic in another module of the chapter. */
  link: { label: string; href: string };
  /** Colour of the cover, of the words on it, and of the small marks inside. */
  ground: string;
  ink: string;
  accent: string;
  /** Drawing of the card. `on` plays the answer. */
  Art: React.ComponentType<{ on: boolean }>;
}
export interface Deck {
  /** Name under which the progress of the student is saved. */
  id: string;
  title: string;
  cards: DeckCard[];
  /** Fills up for every card the student knows. Each chapter has its own object. */
  Token: React.ComponentType<{ full: boolean; color: string }>;
}
