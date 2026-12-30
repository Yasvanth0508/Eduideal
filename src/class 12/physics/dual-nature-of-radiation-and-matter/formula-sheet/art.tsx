import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#FEF08A",
  [icons["photon"], "#FB6A55"],
  [icons["matterwave"], "#8B45D6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["sun"], "#F5A800"],
  [icons["bulb"], "#2F9BE6"],
);
export const Shelf = shelf(icons["sun"], icons["photon"], icons["matterwave"]);
