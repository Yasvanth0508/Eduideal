import { solid } from "../../shared/exercises";
import { bags, dice, school } from "./controls";

export const nineModel = solid(dice.nine, () =>
  import("./dice-city").then((m) => m.Nine),
);
export const eightModel = solid(dice.eight, () =>
  import("./dice-city").then((m) => m.Eight),
);
export const bagsModel = solid(bags, () =>
  import("./two-bags").then((m) => m.Bags),
);
export const schoolModel = solid(school, () =>
  import("./grade-blocks").then((m) => m.School),
);
