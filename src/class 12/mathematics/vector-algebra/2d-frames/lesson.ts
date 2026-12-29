import { TONE } from "../../shared/board";
import { compass, park, wheel } from "./extra";
import { land, rope, shadow, trail } from "./plane";
import { flight, stretch } from "./space";
import { place, show } from "./tools";

/* Frames for the learning hub. */
export const arrow = compass({
  title: "A walk of 2 km to the north-west",
  amount: "2 km",
  heading: 135,
  way: "north-west",
  kind: "vector",
  kid: 1,
});
export const square = park({
  title: "Four arrows around a square",
  pair: ["b", "d"],
  move: [4, 0],
  text: ["d covers b", "equal"],
  kid: 2,
});
export const steps = flight({
  title: "a = 2i + 3j + 6k",
  v: [2, 3, 6],
  name: "a",
  length: "7",
  kid: 3,
});
export const walk = trail({
  title: "First a, then b",
  legs: [
    { v: [3, 1], name: "a", color: TONE.a },
    { v: [1, 3], name: "b", color: TONE.b },
  ],
  total: "a + b",
  view: { x: [-0.8, 5.4], y: [-0.7, 4.8] },
  cards: (t, at) => [
    { name: "x-part", value: show(at[0]), color: TONE.i, ok: t > 2.95 },
    { name: "y-part", value: show(at[1]), color: TONE.j, ok: t > 2.95 },
  ],
  caption: (t) =>
    t < 2
      ? "Walk along a. Then go on along b."
      : "The straight way from start to end is a + b.",
  kid: 4,
});
export const unit = stretch({
  title: "Make 2i + j + 2k exactly 1 long",
  v: [2, 1, 2],
  goal: 1,
  most: 3.4,
  name: "a",
  shown: ["2/3", "1/3", "2/3"],
  kid: 0,
  note: "Make the red arrow shorter until its length is 1. The direction stays the same.",
});
export const ring = rope({
  title: "A ring on a rope",
  P: "(0, 0)",
  Q: "(6, 3)",
  first: 0.3,
  goals: [
    { at: 0.5, text: "1 : 1", place: "(3, 1.5)" },
    { at: 2 / 3, text: "2 : 1", place: "(4, 2)" },
  ],
  spot: (t) => place([6 * t, 3 * t]),
  ratio: (t) => (t > 0.985 ? "all : 0" : `${show(t / (1 - t))} : 1`),
  note: "Move the ring. Find the middle and the ratio 2 : 1.",
  kid: 1,
});
export const sun = shadow({
  title: "Lengths 2 and 3",
  state: (v) => ({ a: 2, b: 3, angle: v }),
  note: "The dot product is the shadow of a times the length of b. At 90° the shadow is 0.",
  kid: 2,
});
export const projection = shadow({
  title: "Shadow of a on b",
  state: (v) => ({ a: 2.5, b: 2, angle: v }),
  cards: (_v, now) => [
    { name: "angle", value: `${show(now.angle)}°`, color: TONE.c },
    {
      name: "projection of a on b",
      value: show(now.a * Math.cos((now.angle * Math.PI) / 180)),
      color: "#B45309",
      ok: true,
    },
  ],
  note: "The projection is the length of the shadow. Behind the start it is negative.",
  kid: 3,
});
export const field = land({
  title: "Lengths 3 and 4",
  state: (v) => ({ a: 3, b: 4, angle: v }),
  goal: {
    at: 90,
    text: "At 90° the field is a rectangle. The area is as large as possible: 12.",
  },
  kid: 4,
});
export const letters = wheel("The wheel i → j → k → i");
