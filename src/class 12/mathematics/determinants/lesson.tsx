import { mathsLesson } from "../shared/lesson";
import {
  adjoint1,
  cross1,
  expand5ii,
  inverse5,
  minors2ii,
  solve7,
} from "./2d-frames/boards";
import { field1ii } from "./2d-frames/land";
import { bigField, road2 } from "./2d-frames/town";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c04",
  slug: "determinants",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [cross1, "Two ropes over the numbers: green minus pink."],
    "1.2": [expand5ii, "Cover a row and a column. Four numbers are left."],
    "1.3": [bigField, "Sides 2 times as long: how many small fields fit in?"],
    "1.4": [field1ii, "A box around the field, minus the corners."],
    "2.1": [minors2ii, "Cover, calculate, and give it the sign of the place."],
    "2.2": [adjoint1, "Swap two numbers, change two signs."],
    "2.3": [inverse5, "Determinant, swap, divide. Then test it."],
    "3.1": [solve7, "The whole matrix method in small steps."],
    "3.2": [road2, "Every equation is a road. Do they meet?"],
  },
  exercises: [
    ["4.1", "4.2"],
    ["4.3", "4.4"],
    ["4.5", "miscellaneous"],
  ],
});
