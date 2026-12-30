import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FED7AA",
  [icons["acwave"], "#2F9BE6"],
  [icons["transformer"], "#8B45D6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["resonance"], "#F0559B"],
  [icons["coil"], "#22A06B"],
);
export const Shelf = shelf(icons["acwave"], icons["coil"], icons["transformer"]);
