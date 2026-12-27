import { mathsLesson } from "../shared/lesson";
import { region1, region5, region7, region9 } from "./2d-frames/regions";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c12",
  slug: "linear-programming",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [region1, "Move the red line. Every point on it has the same Z."],
    "1.2": [region5, "Green is the feasible region: all rules are true there."],
    "1.3": [
      region7,
      "The line touches the region first and last at the corners.",
    ],
    "1.4": [region9, "The region is open. The line never leaves it."],
  },
  exercises: [["12.1"]],
});
