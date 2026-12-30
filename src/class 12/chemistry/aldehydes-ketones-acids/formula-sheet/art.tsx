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
  carbonyl: (
    <>
      <circle cx={20} cy={42} r={12} fill={SOFT} />
      <circle cx={46} cy={18} r={11} fill={MAIN} />
      <path d="M26 31 36 22M30 36 40 28" strokeWidth={3.400} />
      <path d="M8 58 13 52M32 54 27 50" strokeWidth={3.400} />
    </>
  ),
  silver: (
    <>
      <path d="M20 6H44M24 6V46A8 8 0 0 0 40 46V6" />
      <path d="M24 22H40V46A8 8 0 0 1 24 46Z" fill={MID} stroke="none" />
      <path d="M29 28V44" stroke="#fff" strokeWidth={3} />
      <path d="M50 14V22M46 18H54M12 30V36M9 33H15" />
    </>
  ),
  perfume: (
    <>
      <path d="M16 32Q16 26 24 26H40Q48 26 48 32V52Q48 58 42 58H22Q16 58 16 52Z" fill={SOFT} />
      <path d="M26 26V18H38V26M22 14H36V18H22Z" fill={MAIN} />
      <path d="M46 10H50M52 5 55 3M52 14 55 17" />
      <path d="M16 42H48" />
    </>
  ),
  vinegar: (
    <>
      <path d="M26 6H38V18Q46 24 46 32V54Q46 58 42 58H22Q18 58 18 54V32Q18 24 26 18Z" fill={SOFT} />
      <path d="M18 34H46V50H18Z" fill={MAIN} stroke="none" />
      <path d="M26 45V39M26 42H32M32 39V45M37 39V45M34.500 42H39.500" stroke="#fff" strokeWidth={2} />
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

export const Left = notebookDoodle("#BFDBFE", [icons["carbonyl"], "#FB6A55"], [icons["silver"], "#8B45D6"]);
export const Right = pairDoodle([icons["perfume"], "#F0559B"], [icons["vinegar"], "#7ACB45"]);
export const Shelf = shelf(icons["carbonyl"], icons["silver"], icons["vinegar"]);
