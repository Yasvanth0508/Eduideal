import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#BAE6FD",
  [icons["antenna"], "#FB6A55"],
  [icons["spectrum"], "#8B45D6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["emwave"], "#F5A800"],
  [icons["sun"], "#FB9A3C"],
);
export const Shelf = shelf(icons["antenna"], icons["emwave"], icons["sun"]);
