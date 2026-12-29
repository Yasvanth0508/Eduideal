import { solid } from "../../shared/exercises";
import { jars, trays } from "./controls";

const roll = (key: "fours" | "even", name: "Fours" | "Even") =>
  solid(trays[key], () => import("./class-trays").then((m) => m[name]));
export const foursModel = roll("fours", "Fours");
export const evenModel = roll("even", "Even");

const drop = (
  key: keyof typeof jars,
  name: "Square" | "Integers" | "Halves" | "Small",
) => solid(jars[key], () => import("./marble-jars").then((m) => m[name]));
export const squareModel = drop("square", "Square");
export const integersModel = drop("integers", "Integers");
export const halvesModel = drop("halves", "Halves");
export const smallModel = drop("small", "Small");
