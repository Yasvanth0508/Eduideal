import { mathsLesson } from "../shared/lesson";
import {
  arctan,
  borders,
  circle,
  double,
  gears,
  mirror,
  parts,
  search,
  split,
  sum,
  water,
  wave,
} from "./2d-frames/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c07",
  slug: "integrals",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [search, "The graph below is the slope. Find the road."],
    "1.2": [wave, "Move along: the slope of sin x is cos x."],
    "1.3": [sum, "Integrate each part alone, then add."],
    "2.1": [gears, "The chain rule backwards."],
    "2.2": [double, "A square becomes two easy parts."],
    "2.3": [arctan, "The road is an inverse tangent."],
    "3.1": [split, "One hard fraction, two easy ones."],
    "3.2": [parts, "The product rule backwards."],
    "3.3": [circle, "The graph is half a circle."],
    "4.1": [water, "The blue area is the water in the tank."],
    "4.2": [borders, "The water is the same with x and with t."],
    "4.3": [mirror, "Two equal parts share a rectangle."],
  },
  exercises: [
    ["7.1"],
    ["7.2", "7.3", "7.4"],
    ["7.5", "7.6", "7.7"],
    ["7.8", "7.9", "7.10", "miscellaneous"],
  ],
});
