import { mathsLesson } from "../shared/lesson";
import {
  cubeCurve,
  ellipse169,
  modulus,
  sideways,
  square,
  strips,
} from "./2d-frames/regions";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c08",
  slug: "application-of-integrals",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [
      strips,
      "Take more strips. The gap to the exact area gets smaller.",
    ],
    "1.2": [square, "The strip moves and leaves the area behind."],
    "1.3": [sideways, "Here the strips lie flat and move upwards."],
    "1.4": [ellipse169, "One quarter is measured. Three quarters are copies."],
    "2.1": [cubeCurve, "Orange is below the axis, blue is above it."],
    "2.2": [modulus, "Cut the integral at the corner, x = −3."],
  },
  exercises: [["8.1"], ["miscellaneous"]],
});
