import { mathsLesson } from "../shared/lesson";
import { photo, seats } from "./2d-frames/school";
import {
  equal7,
  inverse1,
  mirror7,
  power17,
  product1iv,
  sum1iii,
  turn1,
} from "./2d-frames/boards";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export const topic = mathsLesson({
  id: "math-c03",
  slug: "matrices",
  notes,
  experiments,
  models: modelLinks,
  frames: {
    "1.1": [
      seats,
      "First count the rows, then the columns. Then find the seats.",
    ],
    "1.2": [photo, "When are there as many rows as columns?"],
    "1.3": [equal7, "Compare the tiles at the same place."],
    "2.1": [sum1iii, "Three times a tile of A, minus the tile of C."],
    "2.2": [product1iv, "A row and a column meet at the result."],
    "2.3": [power17, "First the square, then compare."],
    "3.1": [turn1.iii, "Each row stands up and becomes a column."],
    "3.2": [mirror7.i, "The yellow diagonal is a mirror."],
    "3.3": [inverse1, "Both products must be the identity matrix."],
  },
  exercises: [["3.1"], ["3.2"], ["3.3", "3.4", "miscellaneous"]],
});
