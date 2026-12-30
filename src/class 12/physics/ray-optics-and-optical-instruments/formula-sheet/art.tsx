import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#C7F0EA",
  [icons["lens"], "#2F9BE6"],
  [icons["spectrum"], "#F0559B"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["telescope"], "#8B45D6"],
  [icons["eye"], "#22A06B"],
);
export const Shelf = shelf(icons["lens"], icons["spectrum"], icons["telescope"]);
