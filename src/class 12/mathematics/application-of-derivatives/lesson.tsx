import { mathsLesson } from "../shared/lesson";
import { chapati, pond } from "./2d-frames/circles";
import { three, five } from "./2d-frames/extremes";
import { cubic5 } from "./2d-frames/increasing";
import { box18 } from "./2d-frames/optimum";
import { edgeCube } from "./2d-frames/solids";
import { factory, ladder } from "./2d-frames/stories";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c06",
  slug: "application-of-derivatives",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [
      chapati,
      "Roll the chapati. Each step adds a ring as long as its edge.",
    ],
    "1.2": [pond, "Press play. The radius grows evenly, but watch the area."],
    "1.3": [edgeCube, "The larger the cube, the more each new layer holds."],
    "1.4": [ladder, "Pull the foot of the ladder and watch the top."],
    "1.5": [factory, "The red line is the slope: the cost of one more unit."],
    "2.1": [cubic5, "Walk along the curve. Green climbs, red falls."],
    "3.1": [
      three.ii,
      "Look at the slope before and after the top and the bottom.",
    ],
    "3.3": [five.iii, "The smallest value is at an end point."],
    "3.4": [box18, "Which square gives the largest box?"],
  },
  exercises: [["6.1"], ["6.2"], ["6.3", "miscellaneous"]],
});
