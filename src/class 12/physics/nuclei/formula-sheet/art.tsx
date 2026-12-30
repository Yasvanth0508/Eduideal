import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FED7AA",
  [icons["nucleus"], "#FB6A55"],
  [icons["sun"], "#F5A800"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["split"], "#8B45D6"],
  [icons["atomorbit"], "#22A06B"],
);
export const Shelf = shelf(icons["nucleus"], icons["split"], icons["sun"]);
