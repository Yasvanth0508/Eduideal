import React from "react";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

const MAIN = "var(--c)";
const SOFT = "var(--soft)";
const MID = "var(--mid)";

/** Drawings that only this chapter has. */
export const icons = {
  shells: (
    <>
      <circle cx={32} cy={32} r={26} fill={SOFT} />
      <circle cx={32} cy={32} r={16} fill="#fff" />
      <circle cx={32} cy={32} r={6} fill={MAIN} />
      <circle cx={32} cy={6} r={3.500} fill={MAIN} />
      <circle cx={54} cy={45} r={3.500} fill={MAIN} />
      <circle cx={10} cy={45} r={3.500} fill={MAIN} />
      <circle cx={48} cy={32} r={3} fill={MAIN} />
    </>
  ),
  magnet: (
    <>
      <path d="M12 8V34A20 20 0 0 0 52 34V8H40V34A8 8 0 0 1 24 34V8Z" fill={SOFT} />
      <path d="M12 8H24V20H12ZM40 8H52V20H40Z" fill={MAIN} />
      <path d="M8 58 14 52M32 62V56M56 58 50 52" />
    </>
  ),
  cycle: (
    <>
      <path d="M12 26A22 22 0 0 1 52 24M52 38A22 22 0 0 1 12 40" strokeWidth={3.400} />
      <path d="M53 12V25H40M11 52V39H24" />
      <circle cx={32} cy={32} r={8} fill={SOFT} />
    </>
  ),
  factory: (
    <>
      <path d="M6 56V32L20 40V32L34 40V32L46 40V12H56V56Z" fill={SOFT} />
      <path d="M44 6Q50 2 54 6M14 48H20M28 48H34" />
      <path d="M3 57H61" />
    </>
  ),
  crystals: (
    <>
      <path d="M22 6 32 20V52H12V20Z" fill={MID} />
      <path d="M42 22 52 32V52H32V32Z" fill={SOFT} />
      <path d="M6 54H58M22 6V20M12 20H32M42 22V32M32 32H52" />
    </>
  ),
  ingot: (
    <>
      <path d="M8 46 14 32H34L40 46ZM28 46 34 32H50L58 46Z" fill={SOFT} />
      <path d="M18 30 24 16H42L48 30Z" fill={MID} />
      <path d="M6 48H60M52 10V18M48 14H56" />
    </>
  ),
  atomring: (
    <>
      <circle cx={32} cy={32} r={6} fill={MAIN} />
      <ellipse cx={32} cy={32} rx={26} ry={10} />
      <ellipse cx={32} cy={32} rx={26} ry={10} transform="rotate(60 32 32)" />
      <ellipse cx={32} cy={32} rx={26} ry={10} transform="rotate(120 32 32)" />
    </>
  ),

  meter: (
    <>
      <circle cx={32} cy={32} r={25} fill={SOFT} />
      <path d="M16 34A16 16 0 0 1 48 34" />
      <path d="M32 36 42 24" strokeWidth={3.600} />
      <circle cx={32} cy={36} r={3.500} fill={MAIN} />
      <path d="M27 45 32 53 37 45" />
    </>
  ),
  ladder: (
    <>
      <path d="M18 60V6M46 60V6" />
      <path d="M18 16H46M18 28H46M18 40H46M18 52H46" strokeWidth={4} />
      <circle cx={32} cy={10} r={6} fill={MAIN} />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#C7B6FF", [icons["shells"], "#8B45D6"], [icons["magnet"], "#FB6A55"]);
export const Right = pairDoodle([icons["crystals"], "#8B45D6"], [icons["atomring"], "#4B9BFF"]);
export const Shelf = shelf(icons["magnet"], icons["crystals"], icons["atomring"]);
