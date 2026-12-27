import { solid } from "../../shared/exercises";
import { wheels } from "./controls";

export const sinWheelModel = solid(wheels.sin, () =>
  import("./giant-wheel").then((m) => m.SinWheel),
);
export const cosWheelModel = solid(wheels.cos, () =>
  import("./giant-wheel").then((m) => m.CosWheel),
);
