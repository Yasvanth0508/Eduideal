import type { Story } from "../../shared/frames";
import { count, outcomes, type Face, type Level } from "./outcomes";

/* Experiments that come again and again. */

export const COINS3 = ["HHH", "HHT", "HTH", "HTT", "THH", "THT", "TTH", "TTT"];
export const COINS2 = ["HH", "HT", "TH", "TT"];
export const coins = (list: string[]): Face[] =>
  list.map((show) => ({ kind: "coins", show }));
/** 36 results: the first die is black, the second one is red. */
export const DICE: Face[] = Array.from({ length: 36 }, (_, i) => ({
  kind: "dice",
  show: [Math.floor(i / 6) + 1, (i % 6) + 1],
  tones: ["#1E293B", "#C0222E"],
}));
export const black = (i: number) => Math.floor(i / 6) + 1;
export const red = (i: number) => (i % 6) + 1;
export const SIX: Face[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  kind: "dice",
  show: [n],
}));
/** Two children: the first letter is the older one. */
export const PAIRS = ["bb", "bg", "gb", "gg"];
export const pairs: Face[] = PAIRS.map((show) => ({ kind: "family", show }));

/** All results → only the given ones → count. */
export function given({
  title,
  faces,
  cols,
  phoneCols,
  shape,
  F,
  E,
  names,
  result,
  value,
  captions,
}: {
  title: string;
  faces: Face[];
  cols: number;
  phoneCols?: number;
  shape?: number;
  /** Given event and asked event. */
  F: (i: number) => boolean;
  E: (i: number) => boolean;
  /** Short names of both events. */
  names: [given: string, asked: string];
  result: string;
  value: number;
  captions: [string, string, string];
}): Story {
  const n = count(faces, F);
  const hits = count(faces, (i) => F(i) && E(i));
  const levels: Level[] = [
    { name: "all results", caption: captions[0] },
    { name: `given: ${names[0]}`, keep: F, caption: captions[1] },
    {
      name: `count: ${names[1]}`,
      keep: F,
      mark: (i) => F(i) && E(i),
      caption: captions[2],
    },
  ];
  return outcomes({
    title,
    faces,
    cols,
    phoneCols,
    shape,
    levels,
    cards: [
      {
        name: "all results",
        value: String(faces.length),
        from: 0,
        color: "#334155",
      },
      {
        name: `given: ${names[0]}`,
        value: String(n),
        from: 1,
        color: "#B45309",
      },
      {
        name: `with ${names[1]}`,
        value: String(hits),
        from: 2,
        color: "#15803D",
      },
      { name: "probability", value: result, from: 2, ok: true },
    ],
    tests: [["probability", () => hits / n, () => value]],
  });
}
/** Event A, event B, both. Are they independent? */
export function together({
  title,
  faces,
  cols,
  phoneCols,
  shape,
  A,
  B,
  names,
  shown,
  free,
  caption,
}: {
  title: string;
  faces: Face[];
  cols: number;
  phoneCols?: number;
  shape?: number;
  A: (i: number) => boolean;
  B: (i: number) => boolean;
  names: [string, string];
  /** P(A), P(B), P(A) · P(B) and P(A and B) as text. */
  shown: [string, string, string, string];
  free: boolean;
  caption: string;
}): Story {
  const all = faces.length;
  const [a, b, both] = [
    count(faces, A),
    count(faces, B),
    count(faces, (i) => A(i) && B(i)),
  ];
  return outcomes({
    title,
    faces,
    cols,
    phoneCols,
    shape,
    levels: [
      {
        name: names[0],
        keep: A,
        caption: `${a} of ${all} results belong to: ${names[0]}.`,
      },
      {
        name: names[1],
        keep: B,
        caption: `${b} of ${all} results belong to: ${names[1]}.`,
      },
      {
        name: "both together",
        keep: (i) => A(i) || B(i),
        mark: (i) => A(i) && B(i),
        caption,
      },
    ],
    cards: [
      { name: names[0], value: shown[0], from: 0, color: "#B45309" },
      { name: names[1], value: shown[1], from: 1, color: "#1D4ED8" },
      { name: "product of both", value: shown[2], from: 2, color: "#334155" },
      {
        name: "really both together",
        value: shown[3],
        from: 2,
        color: free ? "#15803D" : "#C0222E",
        ok: free,
      },
    ],
    tests: [
      [
        "independent or not",
        () => (Math.abs((a / all) * (b / all) - both / all) < 1e-9 ? 1 : 0),
        () => (free ? 1 : 0),
      ],
    ],
  });
}
