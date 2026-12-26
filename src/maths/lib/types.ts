import type { Pair } from "./relation";

/** Thing in a set. It is drawn as a ball, or as a small picture. */
export interface Item {
  label: string;
  /** Own place, from 0 to 1 in both directions. */
  at?: [x: number, y: number];
  glyph?:
    | { is: "person"; tall?: number; tone?: number }
    | { is: "book"; pages: number }
    | { is: "polygon"; sides: number; turn?: number; size?: number };
}

/** Picture that belongs to a sum. Only plain data, so a server page can send it. */
export type Picture =
  | {
      kind: "relation";
      items: Item[];
      pairs: Pair[];
      /** First view: arrows between the elements or the table A × A. */
      view?: "arrows" | "table";
      /** Short words for the first and second element. */
      caption?: string;
    }
  | {
      kind: "plane";
      /** Rule in a and b, for example "a<=b^2". */
      rule: string;
      /** The rule with {a} and {b} to fill in. */
      say: string;
      reach?: number;
    }
  | {
      kind: "graph";
      f: string;
      /** Second function, drawn in another colour. */
      g?: string;
      domain: "R" | "N" | "Z" | "R*" | "list";
      list?: number[];
      x: [number, number];
      y: [number, number];
      name: string;
      codomain: string;
      /** End points: filled or empty. */
      dots?: { x: number; y: number; open?: boolean }[];
      /** Lines which the graph never touches. */
      guides?: { x?: number; y?: number }[];
      /** Numbers on the x-axis, if whole numbers do not suit. */
      marks?: [number, string][];
      /** The values which the co-domain allows, if it is not every number. */
      floor?: number;
    }
  | {
      kind: "map";
      left: string[];
      right: string[];
      arrows: Pair[];
      names?: [string, string];
    }
  | { kind: "rings" }
  | { kind: "similar" }
  | { kind: "parallel" }
  | { kind: "swap" }
  | { kind: "seats"; n?: number }
  | { kind: "lines" }
  | {
      kind: "chain";
      sets: [string[], string[], string[]];
      f: Pair[];
      g: Pair[];
      names?: [string, string, string];
      /** Names of the first and the second function. */
      by?: [string, string];
    }
  | { kind: "subsets" };

/** What the picture shows during one step. */
export interface Show {
  pairs?: Pair[];
  /** Arrows we talk about. */
  mark?: Pair[];
  /** Arrows that are there, as they should be. */
  good?: Pair[];
  /** Arrows that ought to be there, but are not. */
  miss?: Pair[];
  view?: "arrows" | "table";
  /** Elements move into the rooms of their classes. */
  rooms?: boolean;
  /** Pairs on the plane. */
  points?: { a: number; b: number; ok: boolean }[];
  diagonal?: boolean;
  mirror?: boolean;
  /** Height of the horizontal line. */
  level?: number;
  /** Two x with one image. */
  same?: [number, number];
  /** Follow one x up to its image. */
  trace?: number;
  /** Part of the y-axis which the graph reaches. */
  range?: [number | null, number | null];
  /** Elements of the right side: hit twice, or never. */
  clash?: number[];
  lonely?: number[];
  /** Number of sets of a chain whose elements are shown. */
  known?: number;
  /** Stage of a special scene. */
  stage?: number;
  /** Remark written under the picture. */
  note?: string;
}

export type Flag = "r" | "s" | "t" | "one" | "onto";
export type Truth = Partial<Record<Flag, boolean>>;

export interface Step {
  /** Heading of the step, in very few words. */
  title: string;
  /** Plain words. $…$ is maths, **…** is bold, ==…== is marked. */
  say: string;
  math?: string[];
  show?: Show;
  /** Properties that are settled now. */
  settles?: Flag[];
}
export interface Part {
  id?: string;
  ask?: string;
  picture: Picture;
  steps: Step[];
  truth?: Truth;
  answer: string;
  /** Lines to write in the exam. */
  exam: string[];
}
export interface Sum {
  n: number;
  ask: string;
  options?: string[];
  /** The easiest way in. */
  key: string;
  parts: Part[];
  /** Variation to which the sum belongs. */
  variation: string;
  trap?: string;
}
export interface Exercise {
  id: string;
  name: string;
  about: string;
  sums: Sum[];
}

export type Input =
  | { is: "flags"; truth: Truth }
  | { is: "choice"; options: string[]; right: number }
  | { is: "number"; right: number; unit?: string }
  | { is: "picks"; items: string[]; right: number[] }
  | {
      is: "break";
      rule: string;
      property: "r" | "s" | "t";
      say: string;
      example: number[];
    }
  | { is: "build"; labels: string[]; want: Truth; start?: Pair[] };

/** One new sum of a variation. */
export interface Twist {
  ask: string;
  picture?: Picture;
  input: Input;
  steps: Step[];
  answer: string;
}
export interface Variation {
  id: string;
  /** Exercise on whose sheet it stands. */
  home: string;
  /** In the NCERT book, but not in the board syllabus. */
  extra?: boolean;
  name: string;
  /** One line that says what changes. */
  about: string;
  /** Words in the question that give it away. */
  spot: string[];
  tools: string[];
  plan: string[];
  trap: string;
  /** Often asked in this form in the board exam. */
  board?: boolean;
  make: (seed: number) => Twist;
}

export interface SheetEntry {
  name: string;
  tex: string;
  /** When we use it. */
  use: string;
  picture?: { picture: Picture; show?: Show };
  extra?: boolean;
}
export interface Sheet {
  id: string;
  name: string;
  groups: { title: string; entries: SheetEntry[] }[];
}

export interface Puzzle {
  id: string;
  title: string;
  prove: string;
  /** Lines in the right order. */
  lines: string[];
  after: string;
}
export interface Slip {
  id: string;
  title: string;
  claim: string;
  lines: string[];
  /** Position of the first wrong line. */
  wrong: number;
  why: string;
  repair: string;
}
