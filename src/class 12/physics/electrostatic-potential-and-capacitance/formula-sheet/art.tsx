import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#DDD6FE",
  [icons["plates"], "#FB6A55"],
  [icons["potential"], "#2F9BE6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["lightning"], "#F7B500"],
  [icons["dipole"], "#F0559B"],
);
export const Shelf = shelf(icons["plates"], icons["lightning"], icons["potential"]);
