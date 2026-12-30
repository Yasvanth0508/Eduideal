import { PHYSICS as icons } from "../../shared/sheet-icons";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

export { icons };
export const Left = notebookDoodle(
  "#E9D5FF",
  [icons["slits"], "#FB6A55"],
  [icons["ripples"], "#2F9BE6"],
  "PHYS",
);
export const Right = pairDoodle(
  [icons["wave"], "#22A06B"],
  [icons["bend"], "#F5A800"],
);
export const Shelf = shelf(icons["slits"], icons["ripples"], icons["wave"]);
