import { mathsLesson } from "../shared/lesson";
import { divides, evenGap, pairsOfDivides } from "./2d-frames/arrows";
import { square } from "./2d-frames/beam";
import { bothKinds, goingHome, halves, oneOnly } from "./2d-frames/houses";
import { reflexiveTest, symmetricTest, transitiveTest } from "./2d-frames/town";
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
    "1.1": [
      pairsOfDivides,
      "Watch how each pair of the list becomes an arrow.",
    ],
    "1.3": [reflexiveTest, "Look for the loop above every student."],
    "1.4": [symmetricTest, "Look at each arrow. Is there one back?"],
    "1.5": [transitiveTest, "Two arrows in a chain need a short way."],
    "1.6": [divides, "Loop, way back, short way: run all three tests."],
    "1.7": [evenGap, "After the tests everybody goes to his group."],
    "2.1": [goingHome, "Every child goes home to exactly one house."],
    "2.2": [oneOnly, "Send the children home. Does a house get two?"],
    "2.3": [halves, "No house is empty, but every house has two children."],
    "2.4": [bothKinds, "Every house has exactly one child."],
    "2.5": [square, "Move the light beam up and down and count the meetings."],
  },
  exercises: [["1.1"], ["1.2", "miscellaneous"]],
});
