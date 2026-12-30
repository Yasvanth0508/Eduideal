import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#A7F3D0",
  [icons["atomorbit"], "#FB6A55"],
  [icons["levels"], "#8B45D6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["target"], "#F5A800"],
  [icons["spectrum"], "#F0559B"],
);
export const Shelf = shelf(icons["atomorbit"], icons["levels"], icons["spectrum"]);
