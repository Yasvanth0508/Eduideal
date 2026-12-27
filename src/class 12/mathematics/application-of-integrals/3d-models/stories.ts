import { solid } from "../../shared/exercises";
import * as region from "../2d-frames/regions";

export const ellipse169 = solid(region.ellipse169, () =>
  import("./ellipse-plate").then((m) => m.Wide),
);
export const ellipse49 = solid(region.ellipse49, () =>
  import("./ellipse-plate").then((m) => m.High),
);
export const sineWave = solid(region.sineWave, () =>
  import("./above-below").then((m) => m.Sine),
);
export const cubeCurve = solid(region.cubeCurve, () =>
  import("./above-below").then((m) => m.Cube),
);
