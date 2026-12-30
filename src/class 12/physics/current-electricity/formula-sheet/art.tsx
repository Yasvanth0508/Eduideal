import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FDE68A",
  [icons["bulb"], "#FB6A55"],
  [icons["battery"], "#22A06B"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["resistor"], "#8B45D6"],
  [icons["meter"], "#4B9BFF"],
);
export const Shelf = shelf(icons["bulb"], icons["resistor"], icons["battery"]);
