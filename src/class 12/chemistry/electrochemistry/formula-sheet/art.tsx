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
  bulb: (
    <>
      <path d="M24 42Q24 36 19 31A17 17 0 1 1 45 31Q40 36 40 42Z" fill={SOFT} />
      <path d="M25 48H39M27 54H37M26 30 32 24 38 30V42" />
    </>
  ),
  plates: (
    <>
      <path d="M8 22V54Q8 58 12 58H52Q56 58 56 54V22" />
      <path d="M10 32H54V54Q54 56 52 56H12Q10 56 10 54Z" fill={SOFT} stroke="none" />
      <path d="M20 8V46M44 8V46" strokeWidth={6} />
      <path d="M26 40H38M30 36 26 40 30 44M34 36 38 40 34 44" />
    </>
  ),
  wheatstone: (
    <>
      <path d="M32 6 58 32 32 58 6 32Z" fill={SOFT} />
      <path d="M32 6V22M32 42V58" />
      <circle cx={32} cy={32} r={9} fill="#fff" />
      <path d="M32 36 36 28" strokeWidth={3} />
      <path d="M15 17 21 23M43 41 49 47" strokeWidth={5} />
    </>
  ),
  drops: (
    <>
      <path d="M22 8Q38 28 38 38A16 16 0 0 1 6 38Q6 28 22 8Z" fill={SOFT} />
      <path d="M48 26Q58 39 58 46A10 10 0 0 1 38 46Q38 39 48 26Z" fill={MID} />
      <path d="M14 38A8 8 0 0 0 20 46" />
    </>
  ),
  sum: (
    <>
      <circle cx={15} cy={32} r={12} fill={MAIN} />
      <circle cx={49} cy={32} r={12} fill={SOFT} />
      <path d="M10 32H20M15 27V37" stroke="#fff" />
      <path d="M44 32H54" />
      <path d="M32 10V20M27 15H37M27 50H37M27 55H37" />
    </>
  ),
  daniell: (
    <>
      <path d="M5 30V56H27V30M37 30V56H59V30" />
      <path d="M7 40H25V54H7Z" fill={SOFT} stroke="none" />
      <path d="M39 40H57V54H39Z" fill={MID} stroke="none" />
      <path d="M12 48V12H52V48" />
      <path d="M21 48V32Q21 24 32 24T43 32V48" strokeWidth={4} />
      <circle cx={32} cy={12} r={7} fill="#fff" />
      <path d="M32 14 34 9" />
    </>
  ),
  meter: (
    <>
      <circle cx={32} cy={32} r={25} fill={SOFT} />
      <path d="M16 34A16 16 0 0 1 48 34" />
      <path d="M32 36 42 24" strokeWidth={3.600} />
      <circle cx={32} cy={36} r={3.500} fill={MAIN} />
      <path d="M26 48 32 54 38 48" stroke="none" />
      <path d="M27 45 32 53 37 45" />
    </>
  ),
  energy: (
    <>
      <path d="M36 4 14 36H29L25 60 50 24H34Z" fill={MAIN} />
      <path d="M8 14 13 18M52 46 57 50M8 50 13 46" />
    </>
  ),
  twocells: (
    <>
      <path d="M5 26V54H27V26M37 26V54H59V26M16 40V10H48V40" />
      <path d="M7 34H25V52H7ZM39 34H57V52H39Z" fill={SOFT} stroke="none" />
      <circle cx={16} cy={47} r={2.500} fill={MAIN} />
      <circle cx={43} cy={40} r={2.500} fill={MAIN} />
      <circle cx={52} cy={40} r={2.500} fill={MAIN} />
      <circle cx={43} cy={48} r={2.500} fill={MAIN} />
      <circle cx={52} cy={48} r={2.500} fill={MAIN} />
    </>
  ),
  plating: (
    <>
      <path d="M8 24V54Q8 58 12 58H52Q56 58 56 54V24" />
      <path d="M10 34H54V54Q54 56 52 56H12Q10 56 10 54Z" fill={SOFT} stroke="none" />
      <path d="M20 46V12H44V46" />
      <path d="M44 24V48" strokeWidth={9} />
      <path d="M20 28V48" strokeWidth={4} />
      <path d="M28 7V17M34 10V14" strokeWidth={3} />
    </>
  ),
  battery: (
    <>
      <rect x={6} y={20} width={48} height={28} rx={5} fill={SOFT} />
      <path d="M54 28H60V40H54" fill={MAIN} />
      <path d="M12 26H28V42H12Z" fill={MAIN} stroke="none" />
      <path d="M36 34H48M42 28V40" />
    </>
  ),
  rust: (
    <>
      <path d="M12 12H30L34 18H26V52L21 60 16 52V18H8Z" fill={SOFT} />
      <path d="M18 28H24M18 38H24" strokeWidth={4} />
      <path d="M48 20Q58 34 58 40A10 10 0 0 1 38 40Q38 34 48 20Z" fill={MID} />
      <path d="M42 56H56" strokeDasharray="2 5" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#FFD23F", [icons["bulb"], "#F0559B"], [icons["daniell"], "#4B9BFF"]);
export const Right = pairDoodle([icons["battery"], "#7ACB45"], [icons["energy"], "#FF9640"]);
export const Shelf = shelf(icons["battery"], icons["daniell"], icons["bulb"]);
