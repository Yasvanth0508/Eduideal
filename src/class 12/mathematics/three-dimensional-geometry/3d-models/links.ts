import type { ModelLinks } from "../../../physics/shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [{ slug: "cosine-line", mode: "threeAngles", label: "Three angles" }],
  "1.2": [
    { slug: "cosine-line", mode: "fromRatios", label: "Direction ratios" },
  ],
  "2.1": [{ slug: "running-point", mode: "run4", label: "Point on a line" }],
  "2.2": [
    { slug: "angle-lines", mode: "angle8a", label: "Angle of two lines" },
  ],
  "2.3": [{ slug: "shortest-gap", mode: "gap12", label: "Shortest distance" }],
};
