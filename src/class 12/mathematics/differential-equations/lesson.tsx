import { mathsLesson } from "../shared/lesson";
import {
  circles,
  family,
  linear,
  money,
  order,
  rays,
} from "./2d-frames/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c09",
  slug: "differential-equations",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [order, "Go up. The highest light is the order."],
    "1.2": [family, "Each boat path is one solution. C chooses the path."],
    "2.1": [circles, "The boat follows the slopes. Its path is a circle."],
    "2.2": [money, "Let the years pass. When has the money doubled?"],
    "3.1": [rays, "On the orange line all slopes are parallel."],
    "3.2": [linear, "Slope + P · y is always Q."],
  },
  exercises: [["9.1", "9.2"], ["9.3"], ["9.4", "9.5", "miscellaneous"]],
});
