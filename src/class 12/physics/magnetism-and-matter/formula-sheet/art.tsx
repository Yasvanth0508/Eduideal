import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FBCFE8",
  [icons["magnet"], "#FB6A55"],
  [icons["earth"], "#2F9BE6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["compass"], "#22A06B"],
  [icons["bar"], "#8B45D6"],
);
export const Shelf = shelf(icons["magnet"], icons["compass"], icons["earth"]);
