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
  hydroxyl: (
    <>
      <circle cx={24} cy={34} r={15} fill={MAIN} />
      <circle cx={48} cy={24} r={9} fill={SOFT} />
      <path d="M14 48 8 56M24 29A5.500 5.500 0 1 0 24 40 5.500 5.500 0 1 0 24 29" />
      <path d="M45 20V28M51 20V28M45 24H51" strokeWidth={1.800} />
    </>
  ),
  barrel: (
    <>
      <path d="M14 10H50Q58 32 50 54H14Q6 32 14 10Z" fill={SOFT} />
      <path d="M10 22H54M10 42H54M32 10V54" />
      <path d="M52 32H60V38" strokeWidth={4} />
      <circle cx={24} cy={32} r={3} fill={MAIN} />
    </>
  ),
  etherbridge: (
    <>
      <circle cx={12} cy={42} r={9} fill={SOFT} />
      <circle cx={52} cy={42} r={9} fill={SOFT} />
      <circle cx={32} cy={20} r={11} fill={MAIN} />
      <path d="M19 36 25 28M45 36 39 28" strokeWidth={4} />
      <path d="M8 58H56" strokeDasharray="3 6" />
    </>
  ),
  hplus: (
    <>
      <path d="M32 6Q52 32 52 42A20 20 0 0 1 12 42Q12 32 32 6Z" fill={SOFT} />
      <path d="M22 34V50M32 34V50M22 42H32M40 36V44M36 40H44" strokeWidth={3.200} />
    </>
  ),
  pill: (
    <>
      <path d="M12 40 34 18A11 11 0 0 1 50 34L28 56A11 11 0 0 1 12 40Z" fill={SOFT} />
      <path d="M23 29 39 45 50 34A11 11 0 0 0 34 18Z" fill={MAIN} />
      <path d="M10 14 14 18M20 8V14M6 24H12" />
    </>
  ),
  ring: (
    <>
      <path d="M32 6 54 19V45L32 58 10 45V19Z" fill={SOFT} />
      <circle cx={32} cy={32} r={13} strokeDasharray="4 5" />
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
  chain: (
    <>
      <path d="M6 44 20 24 34 44 48 24" strokeWidth={4} />
      <circle cx={6} cy={44} r={5} fill={SOFT} />
      <circle cx={20} cy={24} r={5} fill={SOFT} />
      <circle cx={34} cy={44} r={5} fill={SOFT} />
      <circle cx={52} cy={20} r={8} fill={MAIN} />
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
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#FDE68A", [icons["hydroxyl"], "#FB6A55"], [icons["barrel"], "#FF9640"]);
export const Right = pairDoodle([icons["ring"], "#7ACB45"], [icons["etherbridge"], "#4B9BFF"]);
export const Shelf = shelf(icons["barrel"], icons["ring"], icons["etherbridge"]);
