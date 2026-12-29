import { makeTopics } from "../shared/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export { modelLinks };
export const topic = makeTopics(
  "phys-c04",
  "moving-charges-and-magnetism",
  notes,
  experiments,
  modelLinks,
);
