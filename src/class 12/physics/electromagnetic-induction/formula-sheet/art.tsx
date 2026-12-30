import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#BBF7D0",
  [icons["coil"], "#FB6A55"],
  [icons["magnet"], "#8B45D6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["loop"], "#F5A800"],
  [icons["acwave"], "#2F9BE6"],
);
export const Shelf = shelf(icons["magnet"], icons["coil"], icons["acwave"]);
