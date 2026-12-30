import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#BFDBFE",
  [icons["chip"], "#22A06B"],
  [icons["diode"], "#FB6A55"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["junction"], "#8B45D6"],
  [icons["acwave"], "#F5A800"],
);
export const Shelf = shelf(icons["chip"], icons["diode"], icons["acwave"]);
