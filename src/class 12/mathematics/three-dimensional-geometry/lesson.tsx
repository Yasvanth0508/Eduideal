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
    "1.1": [threeAngles, "Turn the picture until you look along the x-axis."],
    "1.2": [fromRatios, "Turn the picture. When do you see the true length?"],
    "1.3": [collinear, "Look along AB. Three points become one."],
    "2.1": [run4, "Change λ. The point P runs along the line."],
    "2.2": [angle8a, "Turn the picture until you see the true angle."],
    "2.3": [gap12, "Look along line 1. Then d has its true length."],
  },
  exercises: [["11.1"], ["11.2", "miscellaneous"]],
});
