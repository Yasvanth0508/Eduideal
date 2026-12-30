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
  octa: (
    <>
      <path d="M32 5 54 32 32 59 10 32Z" fill={SOFT} />
      <path d="M10 32 26 38 54 32 38 26ZM32 5 26 38 32 59 38 26Z" strokeWidth={1.600} />
      <circle cx={32} cy={32} r={6} fill={MAIN} />
      <circle cx={32} cy={6} r={4} fill={MID} />
      <circle cx={32} cy={58} r={4} fill={MID} />
      <circle cx={10} cy={32} r={4} fill={MID} />
      <circle cx={54} cy={32} r={4} fill={MID} />
    </>
  ),
  tetra: (
    <>
      <path d="M32 6 56 46 32 58 8 46Z" fill={SOFT} />
      <path d="M32 6V58M8 46H56" strokeWidth={1.600} strokeDasharray="3 4" />
      <circle cx={32} cy={36} r={6} fill={MAIN} />
      <circle cx={32} cy={7} r={4} fill={MID} />
      <circle cx={8} cy={46} r={4} fill={MID} />
      <circle cx={56} cy={46} r={4} fill={MID} />
      <circle cx={32} cy={58} r={4} fill={MID} />
    </>
  ),
  brackets: (
    <>
      <path d="M18 8H8V56H18M46 8H56V56H46" strokeWidth={4} />
      <circle cx={32} cy={32} r={9} fill={MAIN} />
      <circle cx={32} cy={13} r={4.500} fill={SOFT} />
      <circle cx={32} cy={51} r={4.500} fill={SOFT} />
      <circle cx={16} cy={32} r={4.500} fill={SOFT} />
      <circle cx={48} cy={32} r={4.500} fill={SOFT} />
    </>
  ),
  nametag: (
    <>
      <rect x={6} y={18} width={52} height={36} rx={6} fill={SOFT} />
      <path d="M6 28H58" strokeWidth={8} stroke={MAIN} />
      <path d="M16 40H48M16 47H38M26 18V8H38V18" />
    </>
  ),
  mirror: (
    <>
      <path d="M32 4V60" strokeDasharray="3 6" />
      <path d="M22 14 6 50H22ZM42 14 58 50H42Z" fill={SOFT} />
      <circle cx={18} cy={42} r={3.500} fill={MAIN} />
      <circle cx={46} cy={42} r={3.500} fill={MAIN} />
    </>
  ),
  split: (
    <>
      <path d="M6 34H20M40 14H50M52 14H62M36 50H44M46 50H54M56 50H63" strokeWidth={4.500} />
      <path d="M20 34 38 14M20 34 34 50" strokeDasharray="3 4" />
      <path d="M30 24V42" stroke="none" />
    </>
  ),
  rainbow: (
    <>
      <path d="M6 50A26 26 0 0 1 58 50" strokeWidth={6} stroke={MAIN} />
      <path d="M14 50A18 18 0 0 1 50 50" strokeWidth={6} stroke={MID} />
      <path d="M22 50A10 10 0 0 1 42 50" strokeWidth={6} stroke={SOFT} />
    </>
  ),
  drop: (
    <>
      <path d="M32 6Q52 32 52 42A20 20 0 0 1 12 42Q12 32 32 6Z" fill={SOFT} />
      <path d="M26 36H38M32 30V42" strokeWidth={4} />
    </>
  ),
  magnet: (
    <>
      <path d="M12 8V34A20 20 0 0 0 52 34V8H40V34A8 8 0 0 1 24 34V8Z" fill={SOFT} />
      <path d="M12 8H24V20H12ZM40 8H52V20H40Z" fill={MAIN} />
      <path d="M8 58 14 52M32 62V56M56 58 50 52" />
    </>
  ),
  steps: (
    <>
      <path d="M6 56H20V44H34V32H48V20H60V56Z" fill={SOFT} />
      <path d="M12 34 40 10M30 9H41V20" />
    </>
  ),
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
  crystals: (
    <>
      <path d="M22 6 32 20V52H12V20Z" fill={MID} />
      <path d="M42 22 52 32V52H32V32Z" fill={SOFT} />
      <path d="M6 54H58M22 6V20M12 20H32M42 22V32M32 32H52" />
    </>
  ),
  drops: (
    <>
      <path d="M22 8Q38 28 38 38A16 16 0 0 1 6 38Q6 28 22 8Z" fill={SOFT} />
      <path d="M48 26Q58 39 58 46A10 10 0 0 1 38 46Q38 39 48 26Z" fill={MID} />
      <path d="M14 38A8 8 0 0 0 20 46" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#A7F3D0", [icons["octa"], "#4B9BFF"], [icons["rainbow"], "#F0559B"]);
export const Right = pairDoodle([icons["tetra"], "#FF9640"], [icons["octa"], "#8B45D6"]);
export const Shelf = shelf(icons["octa"], icons["brackets"], icons["tetra"]);
