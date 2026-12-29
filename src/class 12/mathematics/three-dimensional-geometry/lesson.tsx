import { mathsLesson } from "../shared/lesson";
import {
  angle8a,
  collinear,
  fromRatios,
  gap12,
  run4,
  threeAngles,
} from "./2d-frames/lines";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c11",
  slug: "three-dimensional-geometry",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [threeAngles, "Open the angles one after the other."],
    "1.2": [
      fromRatios,
      "Walk along the axes. The arrow shows the straight way.",
    ],
    "1.3": [collinear, "Stretch the arrow AB until it is as long as BC."],
    "2.1": [run4, "Pull the green point P along the line."],
    "2.2": [angle8a, "Open the angle from line 1 to line 2."],
    "2.3": [gap12, "Move P and Q. When is the bridge shortest?"],
  },
  exercises: [["11.1"], ["11.2", "miscellaneous"]],
});
