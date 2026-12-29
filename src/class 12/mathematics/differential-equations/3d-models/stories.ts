import { solid } from "../../shared/exercises";
import { balloon, level } from "./controls";

export const balloonModel = solid(balloon, () =>
  import("./air-balloon").then((m) => m.Air),
);
export const levelModel = solid(level, () =>
  import("./level-path").then((m) => m.Level),
);
