import { mathsLesson } from "../shared/lesson";
import {
  back,
  balloons,
  either,
  never,
  shop,
  square,
  twoBalls,
} from "./2d-frames/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c13",
  slug: "probability",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [balloons, "First look only at F. Then count E."],
    "1.2": [either, "Children with both are counted once."],
    "1.3": [twoBalls, "The second fraction is different."],
    "1.4": [square, "Move the line. Every field is width times height."],
    "2.1": [shop, "Multiply along each way, then add."],
    "2.2": [back, "One way divided by all ways."],
    "2.3": [never, "Take away the only bad result."],
  },
  exercises: [
    ["13.1", "13.2"],
    ["13.3", "miscellaneous"],
  ],
});
