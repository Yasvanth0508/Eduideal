import { solid } from "../../shared/exercises";
import { towers } from "./controls";

const load = (key: keyof typeof towers, name: "Turn" | "Sym" | "Skew") =>
  solid(towers[key], () => import("./mirror-city").then((m) => m[name]));
export const turnModel = load("turn", "Turn");
export const symModel = load("sym", "Sym");
export const skewModel = load("skew", "Skew");
