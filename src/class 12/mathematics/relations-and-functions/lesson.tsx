import { mathsLesson } from "../shared/lesson";
import { divides, evenGap, integers } from "./2d-frames/arrows";
import { square } from "./2d-frames/beam";
import { bothKinds, halves, oneOnly } from "./2d-frames/houses";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c01",
  slug: "relations-and-functions",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [divides, "An arrow from a to b means: b is divisible by a."],
    "1.2": [integers, "Loop, way back, short way: run the three tests."],
    "1.3": [evenGap, "After the tests everybody goes to his group."],
    "2.1": [
      oneOnly,
      "Send the children to their houses. Does a house get two?",
    ],
    "2.2": [halves, "No house is empty, but every house has two children."],
    "2.3": [square, "Move the light beam up and down and count the meetings."],
    "2.4": [bothKinds, "One child in each house: the way back is clear."],
  },
  exercises: [["1.1"], ["1.2", "miscellaneous"]],
});
