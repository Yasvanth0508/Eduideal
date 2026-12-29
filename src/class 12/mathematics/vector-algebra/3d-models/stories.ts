import { solid } from "../../shared/exercises";
import { box, pole } from "./controls";

export const boxModel = solid(box, () =>
  import("./vector-box").then((m) => m.Box),
);
export const poleModel = solid(pole, () =>
  import("./cross-pole").then((m) => m.Pole),
);
