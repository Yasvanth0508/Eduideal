import { solid } from "../../shared/exercises";
import * as line from "../2d-frames/lines";
import { changes } from "./controls";

export const threeAngles = solid(
  line.threeAngles,
  () => import("./cosine-line").then((m) => m.ThreeAngles),
  changes.threeAngles,
);
export const equalAngles = solid(
  line.equalAngles,
  () => import("./cosine-line").then((m) => m.EqualAngles),
  changes.equalAngles,
);
export const fromRatios = solid(
  line.fromRatios,
  () => import("./cosine-line").then((m) => m.FromRatios),
  changes.fromRatios,
);
export const run4 = solid(line.run4, () =>
  import("./running-point").then((m) => m.Run4),
);
export const run5 = solid(line.run5, () =>
  import("./running-point").then((m) => m.Run5),
);
export const angle8a = solid(
  line.angle8a,
  () => import("./angle-lines").then((m) => m.Angle8a),
  changes.angle8a,
);
export const searchP = solid(line.searchP, () =>
  import("./angle-lines").then((m) => m.SearchP),
);
export const gap12 = solid(
  line.gap12,
  () => import("./shortest-gap").then((m) => m.Gap12),
  changes.gap12,
);
export const gapM4 = solid(
  line.gapM4,
  () => import("./shortest-gap").then((m) => m.GapM4),
  changes.gapM4,
);
