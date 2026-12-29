import { makeTopics } from "../shared/lesson";
import { modelLinks } from "./3d-models/links";
import { experiments } from "./formulas";
import notes from "./notes";

export { modelLinks };
export const topic = makeTopics(
  "phys-c02",
  "electrostatic-potential-and-capacitance",
  notes,
  experiments,
  modelLinks,
);
