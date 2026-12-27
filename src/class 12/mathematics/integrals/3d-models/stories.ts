import { solid } from "../../shared/exercises";
import { halves, ramp } from "./controls";

export const stripsModel = solid(ramp, () =>
  import("./water-ramp").then((m) => m.Ramp),
);
export const halvesModel = solid(halves, () =>
  import("./two-halves").then((m) => m.Halves),
);
