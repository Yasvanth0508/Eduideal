export type Tone =
  | "sky"
  | "emerald"
  | "amber"
  | "orange"
  | "violet"
  | "rose"
  | "teal"
  | "pink";

export type NotePoint = {
  text: string;
  /** Optional display formula shown under the text (LaTeX) */
  formula?: string;
};

export type NoteCardData = {
  id: string;
  title: string;
  /** Blue box under the title */
  intro?: string;
  /** Numbered colour boxes. A plain string is the same as { text } */
  points: (string | NotePoint)[];
  /** Bullets in the dashed "Remember!" box */
  remember?: string[];
};

export type FlashCardGroup = {
  slug: string;
  title: string;
  description: string;
  tone: Tone;
  cards: NoteCardData[];
};

type ToneClasses = {
  box: string;
  badge: string;
  mark: string;
  strip: string;
  chipSeen: string;
  chipActive: string;
};

/* Full class names so Tailwind keeps them */
export const TONES: Record<Tone, ToneClasses> = {
  sky: {
    box: "border-sky-300 bg-sky-50",
    badge: "bg-sky-200 text-sky-900",
    mark: "bg-sky-200",
    strip: "bg-sky-400",
    chipSeen: "border-sky-300 bg-sky-50 text-sky-900",
    chipActive: "border-sky-500 bg-sky-500 text-white",
  },
  emerald: {
    box: "border-emerald-300 bg-emerald-50",
    badge: "bg-emerald-200 text-emerald-900",
    mark: "bg-emerald-200",
    strip: "bg-emerald-400",
    chipSeen: "border-emerald-300 bg-emerald-50 text-emerald-900",
    chipActive: "border-emerald-500 bg-emerald-500 text-white",
  },
  amber: {
    box: "border-amber-300 bg-amber-50",
    badge: "bg-amber-200 text-amber-900",
    mark: "bg-amber-200",
    strip: "bg-amber-400",
    chipSeen: "border-amber-300 bg-amber-50 text-amber-900",
    chipActive: "border-amber-500 bg-amber-500 text-white",
  },
  orange: {
    box: "border-orange-300 bg-orange-50",
    badge: "bg-orange-200 text-orange-900",
    mark: "bg-orange-200",
    strip: "bg-orange-400",
    chipSeen: "border-orange-300 bg-orange-50 text-orange-900",
    chipActive: "border-orange-500 bg-orange-500 text-white",
  },
  violet: {
    box: "border-violet-300 bg-violet-50",
    badge: "bg-violet-200 text-violet-900",
    mark: "bg-violet-200",
    strip: "bg-violet-400",
    chipSeen: "border-violet-300 bg-violet-50 text-violet-900",
    chipActive: "border-violet-500 bg-violet-500 text-white",
  },
  rose: {
    box: "border-rose-300 bg-rose-50",
    badge: "bg-rose-200 text-rose-900",
    mark: "bg-rose-200",
    strip: "bg-rose-400",
    chipSeen: "border-rose-300 bg-rose-50 text-rose-900",
    chipActive: "border-rose-500 bg-rose-500 text-white",
  },
  teal: {
    box: "border-teal-300 bg-teal-50",
    badge: "bg-teal-200 text-teal-900",
    mark: "bg-teal-200",
    strip: "bg-teal-400",
    chipSeen: "border-teal-300 bg-teal-50 text-teal-900",
    chipActive: "border-teal-500 bg-teal-500 text-white",
  },
  pink: {
    box: "border-pink-300 bg-pink-50",
    badge: "bg-pink-200 text-pink-900",
    mark: "bg-pink-200",
    strip: "bg-pink-400",
    chipSeen: "border-pink-300 bg-pink-50 text-pink-900",
    chipActive: "border-pink-500 bg-pink-500 text-white",
  },
};

/** Colours the numbered boxes cycle through */
export const POINT_TONES: Tone[] = [
  "emerald",
  "amber",
  "orange",
  "violet",
  "rose",
  "teal",
  "sky",
  "pink",
];