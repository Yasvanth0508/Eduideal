import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#BFDBFE",
  [icons["charges"], "#FB6A55"],
  [icons["lightning"], "#F7B500"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["fieldlines"], "#8B45D6"],
  [icons["compass"], "#2CC4B4"],
);
export const Shelf = shelf(icons["charges"], icons["lightning"], icons["fieldlines"]);
