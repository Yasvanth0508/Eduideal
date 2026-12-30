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
  amine: (
    <>
      <circle cx={32} cy={30} r={12} fill={MAIN} />
      <path d="M23 38 14 47M41 38 50 47M32 42V50" strokeWidth={3.400} />
      <circle cx={11} cy={50} r={6} fill={SOFT} />
      <circle cx={53} cy={50} r={6} fill={SOFT} />
      <circle cx={32} cy={56} r={5} fill={SOFT} />
      <path d="M29 8H29.010M36 8H36.010" strokeWidth={6} />
      <path d="M28 35V25L36 35V25" stroke="#fff" strokeWidth={2.600} />
    </>
  ),
  fish: (
    <>
      <path d="M6 32Q22 12 42 30L56 18V46L42 34Q22 52 6 32Z" fill={SOFT} />
      <path d="M24 22Q30 32 24 42" />
      <circle cx={16} cy={29} r={2.400} fill={MAIN} />
      <path d="M12 12Q16 8 12 4M22 12Q26 8 22 4" />
    </>
  ),
  dye: (
    <>
      <path d="M24 6H40M27 6V24L12 50Q9 58 18 58H46Q55 58 52 50L37 24V6" />
      <path d="M20 40H44L51 52Q53 57 46 57H18Q11 57 13 52Z" fill={MAIN} stroke="none" />
      <circle cx={28} cy={48} r={2.500} fill="#fff" stroke="none" />
      <circle cx={37} cy={45} r={2} fill="#fff" stroke="none" />
    </>
  ),
  nitrogen: (
    <>
      <circle cx={18} cy={40} r={12} fill={SOFT} />
      <circle cx={46} cy={40} r={12} fill={SOFT} />
      <path d="M27 34H37M27 40H37M27 46H37" strokeWidth={3} />
      <path d="M32 24V6M25 13 32 6 39 13" stroke={MAIN} strokeWidth={4} />
    </>
  ),
  funnel: (
    <>
      <path d="M22 6H42V12Q54 20 50 32 46 42 35 46V58H29V46Q18 42 14 32 10 20 22 12Z" fill={SOFT} />
      <path d="M14 32Q18 42 29 46H35Q46 42 50 32Z" fill={MAIN} stroke="none" />
      <path d="M22 51H42" strokeWidth={3.600} />
    </>
  ),

  hplus: (
    <>
      <path d="M32 6Q52 32 52 42A20 20 0 0 1 12 42Q12 32 32 6Z" fill={SOFT} />
      <path d="M22 34V50M32 34V50M22 42H32M40 36V44M36 40H44" strokeWidth={3.200} />
    </>
  ),

  ringx: (
    <>
      <path d="M32 24 48 33V50L32 59 16 50V33Z" fill={SOFT} />
      <path d="M32 24V17" />
      <circle cx={32} cy={10} r={7.500} fill={MAIN} />
      <circle cx={32} cy={42} r={8} strokeDasharray="3 4" />
    </>
  ),

  ring: (
    <>
      <path d="M32 6 54 19V45L32 58 10 45V19Z" fill={SOFT} />
      <circle cx={32} cy={32} r={13} strokeDasharray="4 5" />
    </>
  ),

  swapping: (
    <>
      <circle cx={18} cy={20} r={11} fill={SOFT} />
      <circle cx={46} cy={44} r={11} fill={MAIN} />
      <path d="M36 14H50V26M45 21 50 27 55 21M28 50H14V38M9 43 14 37 19 43" />
    </>
  ),

  steps: (
    <>
      <path d="M6 56H20V44H34V32H48V20H60V56Z" fill={SOFT} />
      <path d="M12 34 40 10M30 9H41V20" />
    </>
  ),

  scissors: (
    <>
      <circle cx={16} cy={50} r={8} fill={SOFT} />
      <circle cx={44} cy={50} r={8} fill={SOFT} />
      <path d="M20 43 44 8M40 43 16 8" strokeWidth={3.400} />
      <circle cx={30} cy={29} r={2.500} fill={MAIN} />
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

  nametag: (
    <>
      <rect x={6} y={18} width={52} height={36} rx={6} fill={SOFT} />
      <path d="M6 28H58" strokeWidth={8} stroke={MAIN} />
      <path d="M16 40H48M16 47H38M26 18V8H38V18" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#C9F2DC", [icons["amine"], "#8B45D6"], [icons["fish"], "#2F9BE6"]);
export const Right = pairDoodle([icons["dye"], "#FB6A55"], [icons["funnel"], "#F5A800"]);
export const Shelf = shelf(icons["amine"], icons["dye"], icons["funnel"]);
