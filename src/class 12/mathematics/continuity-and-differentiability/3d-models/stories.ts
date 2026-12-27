import { solid } from "../../shared/exercises";
import { boxes, paths, roads } from "./controls";

const road = (key: keyof typeof roads, name: "Cliff" | "Hole" | "Ramp") =>
  solid(roads[key], () => import("./broken-road").then((m) => m[name]));
export const cliffModel = road("cliff", "Cliff");
export const holeModel = road("hole", "Hole");
export const bridgeModel = road("ramp", "Ramp");
export const growthModel = solid(boxes.grow, () =>
  import("./product-box").then((m) => m.Grow),
);
export const wheelModel = solid(paths.wheel, () =>
  import("./moving-point").then((m) => m.Wheel),
);
export const threadModel = solid(paths.thread, () =>
  import("./moving-point").then((m) => m.Thread),
);
