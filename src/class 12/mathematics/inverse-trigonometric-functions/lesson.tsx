import { mathsLesson } from "../shared/lesson";
import { halfTangent, kites12 } from "./2d-frames/identities";
import { cosMinusHalf, cosRange, sin120, sinRange } from "./2d-frames/values";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c02",
  slug: "inverse-trigonometric-functions",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [
      sinRange,
      "Turn the wheel. In the green part every height comes once.",
    ],
    "1.2": [cosRange, "For cos⁻¹ the green part is the upper half."],
    "1.3": [
      cosMinusHalf,
      "The value is −1/2. Look for the cabin in the green part.",
    ],
    "2.1": [
      sin120,
      "The red child stands at 2π/3. Find the same height in the green part.",
    ],
    "2.2": [halfTangent, "The violet beam has exactly half the angle."],
    "2.3": [kites12, "First angle A, then angle B, then the whole angle."],
  },
  exercises: [["2.1"], ["2.2", "miscellaneous"]],
});
