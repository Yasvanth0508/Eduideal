import { mathsLesson } from "../shared/lesson";
import {
  bend,
  chain,
  circle,
  corner,
  power,
  product,
  sine,
} from "./2d-frames/lesson";
import { b29, r6 } from "./2d-frames/roads";
import { wheel } from "./2d-frames/tracks";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c05",
  slug: "continuity-and-differentiability",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [r6, "Ride over the road. Where is it broken?"],
    "1.2": [b29, "Tilt the left road until both ends meet."],
    "2.1": [corner, "Can the board lie flat on the corner?"],
    "2.2": [chain, "Two gears: their speeds are multiplied."],
    "2.3": [product, "Two parts together give the slope."],
    "2.4": [sine, "Where is the slope 0? What is the height there?"],
    "2.5": [circle, "Run on the circle and watch the slope."],
    "3.1": [power, "Both x bring a part of the slope."],
    "3.2": [wheel, "Green divided by blue is the slope."],
    "3.3": [bend, "Watch how the road bends."],
  },
  exercises: [
    ["5.1"],
    ["5.2", "5.3", "5.4"],
    ["5.5", "5.6", "5.7", "miscellaneous"],
  ],
});
