import React from "react";
import {
  notebookDoodle,
  pairDoodle,
  shelf,
} from "@/components/formula-sheet/icons";

const MAIN = "var(--c)";
const SOFT = "var(--soft)";

/** Drawings that only this chapter has. */
export const icons = {
  sugar: (
    <>
      <path d="M32 6 54 19V45L32 58 10 45V19Z" fill={SOFT} />
      <circle cx={48} cy={14} r={9} fill={MAIN} />
      <path d="M10 45V56M54 45V56M10 19V8" />
    </>
  ),
  helix: (
    <>
      <path d="M18 4Q18 18 32 32T46 60M46 4Q46 18 32 32T18 60" strokeWidth={4} />
      <path d="M20 10H44M25 20H39M25 44H39M20 54H44" stroke={MAIN} strokeWidth={4} />
    </>
  ),
  wheat: (
    <>
      <path d="M32 60V20" strokeWidth={3.400} />
      <path d="M32 20Q24 12 32 3 40 12 32 20Z" fill={MAIN} />
      <path d="M32 34Q18 34 16 21 30 21 32 34ZM32 34Q46 34 48 21 34 21 32 34ZM32 50Q18 50 16 37 30 37 32 50ZM32 50Q46 50 48 37 34 37 32 50Z" fill={SOFT} />
    </>
  ),
  orange: (
    <>
      <circle cx={32} cy={36} r={22} fill={SOFT} />
      <circle cx={32} cy={36} r={15} fill={MAIN} stroke="none" />
      <path d="M32 21V51M19 28.500 45 43.500M19 43.500 45 28.500" stroke="#fff" strokeWidth={2.600} />
      <path d="M32 14Q32 6 42 4 42 12 32 14Z" fill={SOFT} />
    </>
  ),
  egg: (
    <>
      <path d="M6 38Q4 22 18 20 24 6 38 12 54 10 54 26 64 38 50 46 42 58 28 52 10 54 6 38Z" fill={SOFT} />
      <circle cx={31} cy={33} r={10} fill={MAIN} />
      <path d="M27 30Q29 27 32 27" stroke="#fff" strokeWidth={2.600} />
    </>
  ),
  lockkey: (
    <>
      <circle cx={18} cy={24} r={12} fill={SOFT} />
      <circle cx={18} cy={24} r={4} fill={MAIN} />
      <path d="M28 30 54 52M46 45 51 39M52 50 57 45" strokeWidth={4} />
    </>
  ),
  beads: (
    <>
      <path d="M8 46 20 26 34 40 46 20 58 30" strokeWidth={3} />
      <circle cx={8} cy={46} r={6} fill={SOFT} />
      <circle cx={20} cy={26} r={6} fill={MAIN} />
      <circle cx={34} cy={40} r={6} fill={SOFT} />
      <circle cx={46} cy={20} r={6} fill={MAIN} />
      <circle cx={57} cy={31} r={6} fill={SOFT} />
    </>
  ),
  plusminus: (
    <>
      <circle cx={18} cy={32} r={13} fill={SOFT} />
      <circle cx={46} cy={32} r={13} fill={MAIN} />
      <path d="M12 32H24M18 26V38" strokeWidth={3.400} />
      <path d="M40 32H52" stroke="#fff" strokeWidth={3.400} />
      <path d="M31 32H33" strokeWidth={3} />
    </>
  ),
  turn: (
    <>
      <path d="M50 20A22 22 0 1 0 54 36" strokeWidth={4} />
      <path d="M53 8V22H39" strokeWidth={4} />
      <circle cx={32} cy={32} r={7} fill={MAIN} />
    </>
  ),

  swapping: (
    <>
      <circle cx={18} cy={20} r={11} fill={SOFT} />
      <circle cx={46} cy={44} r={11} fill={MAIN} />
      <path d="M36 14H50V26M45 21 50 27 55 21M28 50H14V38M9 43 14 37 19 43" />
    </>
  ),

  nametag: (
    <>
      <rect x={6} y={18} width={52} height={36} rx={6} fill={SOFT} />
      <path d="M6 28H58" strokeWidth={8} stroke={MAIN} />
      <path d="M16 40H48M16 47H38M26 18V8H38V18" />
    </>
  ),

  chain: (
    <>
      <path d="M6 44 20 24 34 44 48 24" strokeWidth={4} />
      <circle cx={6} cy={44} r={5} fill={SOFT} />
      <circle cx={20} cy={24} r={5} fill={SOFT} />
      <circle cx={34} cy={44} r={5} fill={SOFT} />
      <circle cx={52} cy={20} r={8} fill={MAIN} />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#FDE7A9", [icons["helix"], "#2F9BE6"], [icons["wheat"], "#F5A800"]);
export const Right = pairDoodle([icons["egg"], "#FB9A3C"], [icons["orange"], "#FB6A55"]);
export const Shelf = shelf(icons["helix"], icons["wheat"], icons["egg"]);
