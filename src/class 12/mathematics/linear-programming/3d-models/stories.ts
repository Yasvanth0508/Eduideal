import { solid } from "../../shared/exercises";
import * as region from "../2d-frames/regions";

export const roof1 = solid(region.region1, () =>
  import("./z-roof").then((m) => m.Roof1),
);
export const roof5 = solid(region.region5, () =>
  import("./z-roof").then((m) => m.Roof5),
);
export const roof7 = solid(region.region7, () =>
  import("./z-roof").then((m) => m.Roof7),
);
