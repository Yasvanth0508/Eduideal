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
  swapping: (
    <>
      <circle cx={18} cy={20} r={11} fill={SOFT} />
      <circle cx={46} cy={44} r={11} fill={MAIN} />
      <path d="M36 14H50V26M45 21 50 27 55 21M28 50H14V38M9 43 14 37 19 43" />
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
  ozone: (
    <>
      <circle cx={32} cy={36} r={20} fill={SOFT} />
      <path d="M14 30Q22 22 30 30T48 28M18 46Q28 40 36 48" />
      <path d="M8 22A28 28 0 0 1 56 22" strokeWidth={4} strokeDasharray="8 7" />
    </>
  ),
  metal: (
    <>
      <rect x={8} y={24} width={48} height={26} rx={4} fill={SOFT} />
      <path d="M16 24 24 14H56L48 24M56 14V40L48 50" />
      <path d="M22 44V32L28 39 34 32V44" strokeWidth={3} />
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
  steps: (
    <>
      <path d="M6 56H20V44H34V32H48V20H60V56Z" fill={SOFT} />
      <path d="M12 34 40 10M30 9H41V20" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export const Left = notebookDoodle("#FFB3C7", [icons["chain"], "#4B9BFF"], [icons["ringx"], "#7ACB45"]);
export const Right = pairDoodle([icons["swapping"], "#FF9640"], [icons["ozone"], "#4B9BFF"]);
export const Shelf = shelf(icons["chain"], icons["ringx"], icons["swapping"]);
