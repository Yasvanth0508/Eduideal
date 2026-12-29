import { solid } from "../../shared/exercises";
import { boxes, flats } from "./controls";

export const growModel = solid(boxes.cube, () =>
  import("./growing-box").then((m) => m.Grow),
);
export const crossModel = solid(flats.point, () =>
  import("./three-planes").then((m) => m.Point),
);
export const gapModel = solid(flats.gap, () =>
  import("./three-planes").then((m) => m.Gap),
);
