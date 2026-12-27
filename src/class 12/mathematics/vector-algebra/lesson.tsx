import { mathsLesson } from "../shared/lesson";
import {
  arrow,
  field,
  letters,
  projection,
  ring,
  square,
  steps,
  sun,
  unit,
  walk,
} from "./2d-frames/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c10",
  slug: "vector-algebra",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [arrow, "Turn the arrow. A vector needs its direction."],
    "1.2": [square, "Slide d to b. Equal vectors cover each other."],
    "1.3": [steps, "Three steps, then the straight way."],
    "1.4": [walk, "First a, then b. The red arrow is the sum."],
    "1.5": [unit, "Change only the length, not the direction."],
    "1.6": [ring, "Move the ring on the rope."],
    "2.1": [sun, "Turn a and watch its shadow."],
    "2.2": [projection, "The projection is the shadow."],
    "2.3": [field, "Turn a and watch the area."],
    "2.4": [letters, "With the arrow plus, against it minus."],
  },
  exercises: [
    ["10.1", "10.2"],
    ["10.3", "10.4", "miscellaneous"],
  ],
});
