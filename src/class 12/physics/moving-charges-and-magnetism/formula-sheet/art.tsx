import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FECACA",
  [icons["compass"], "#FB6A55"],
  [icons["magnet"], "#2F9BE6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["wire"], "#8B45D6"],
  [icons["meter"], "#F5A800"],
);
export const Shelf = shelf(icons["compass"], icons["magnet"], icons["wire"]);
