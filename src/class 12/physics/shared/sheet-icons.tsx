import React from "react";

/* Line drawings that the formula sheets of Physics share. */
const MAIN = "var(--c)";
const SOFT = "var(--soft)";
const MID = "var(--mid)";

export const PHYSICS = {
  charges: (
    <>
      <circle cx={18} cy={32} r={13} fill={SOFT} />
      <circle cx={46} cy={32} r={13} fill={MAIN} />
      <path d="M12 32H24M18 26V38" strokeWidth={3.4} />
      <path d="M40 32H52" stroke="#fff" strokeWidth={3.4} />
      <path d="M27 12 32 6 37 12M27 52 32 58 37 52" />
    </>
  ),
  lightning: <path d="M36 4 12 36H28L24 60 52 26H35Z" fill={MAIN} />,
  fieldlines: (
    <>
      <circle cx={32} cy={32} r={9} fill={MAIN} />
      <path d="M32 18V5M28 9 32 4 36 9M32 46V59M28 55 32 60 36 55M18 32H5M9 28 4 32 9 36M46 32H59M55 28 60 32 55 36M22 22 13 13M42 22 51 13M22 42 13 51M42 42 51 51" />
    </>
  ),
  gauss: (
    <>
      <circle cx={32} cy={32} r={19} fill={SOFT} strokeDasharray="5 4" />
      <circle cx={32} cy={32} r={6} fill={MAIN} />
      <path d="M32 11V3M32 53V61M11 32H3M53 32H61M47 17 53 11M17 47 11 53M17 17 11 11M47 47 53 53" />
    </>
  ),
  dipole: (
    <>
      <path d="M18 46 46 18" strokeWidth={5} />
      <circle cx={16} cy={48} r={11} fill={SOFT} />
      <circle cx={48} cy={16} r={11} fill={MAIN} />
      <path d="M11 48H21" strokeWidth={3} />
      <path d="M43 16H53M48 11V21" stroke="#fff" strokeWidth={3} />
      <path d="M38 48A18 18 0 0 0 48 36M44 37 49 34 51 40" />
    </>
  ),
  plates: (
    <>
      <path d="M22 8H28V56H22ZM36 8H42V56H36Z" fill={MAIN} />
      <path d="M4 32H22M42 32H60" strokeWidth={3} />
      <path d="M13 14V22M9 18H17M47 18H55" />
    </>
  ),
  potential: (
    <>
      <path d="M6 54Q24 52 27 30 32 4 37 30 40 52 58 54Z" fill={SOFT} />
      <path d="M20 44H44M25 34H39" strokeDasharray="3 4" />
      <circle cx={32} cy={8} r={5} fill={MAIN} />
    </>
  ),
  battery: (
    <>
      <rect x={6} y={20} width={46} height={26} rx={5} fill={SOFT} />
      <path d="M52 28H58V38H52" fill={MAIN} />
      <path d="M12 26H26V40H12Z" fill={MAIN} stroke="none" />
      <path d="M33 33H45M39 27V39" strokeWidth={3} />
    </>
  ),
  resistor: (
    <>
      <path d="M2 32H12L17 20 25 44 33 20 41 44 47 32H62" strokeWidth={4} />
      <path d="M22 54H42M37 50 43 54 37 58" />
    </>
  ),
  bulb: (
    <>
      <path d="M24 42Q14 34 14 24A18 18 0 0 1 50 24Q50 34 40 42Z" fill={SOFT} />
      <path d="M24 48H40M27 55H37" strokeWidth={4} />
      <path d="M27 40V28L32 33 37 28V40" stroke={MAIN} />
      <path d="M4 24H8M56 24H60M10 6 13 9M54 6 51 9" />
    </>
  ),
  meter: (
    <>
      <circle cx={32} cy={32} r={26} fill={SOFT} />
      <path d="M16 34A16 16 0 0 1 48 34" strokeDasharray="3 5" />
      <path d="M32 40 42 22" strokeWidth={4} />
      <circle cx={32} cy={40} r={4} fill={MAIN} />
    </>
  ),
  bridge: (
    <>
      <path d="M32 6 58 32 32 58 6 32Z" fill={SOFT} strokeWidth={3} />
      <path d="M32 6V22M32 42V58M2 32H6M58 32H62" />
      <circle cx={32} cy={32} r={9} fill={MAIN} />
    </>
  ),
  magnet: (
    <>
      <path d="M10 6H24V32A8 8 0 0 0 40 32V6H54V32A22 22 0 0 1 10 32Z" fill={SOFT} />
      <path d="M10 6H24V18H10ZM40 6H54V18H40Z" fill={MAIN} />
    </>
  ),
  bar: (
    <>
      <path d="M8 24H32V40H8Z" fill={SOFT} />
      <path d="M32 24H56V40H32Z" fill={MAIN} />
      <path d="M8 16Q32-6 56 16M8 48Q32 70 56 48M29 1 34 5 29 9" />
    </>
  ),
  compass: (
    <>
      <circle cx={32} cy={32} r={26} fill={SOFT} />
      <path d="M32 12 39 32 32 52 25 32Z" fill="#fff" />
      <path d="M32 12 39 32H25Z" fill={MAIN} />
    </>
  ),
  coil: (
    <>
      <path d="M4 40H10Q8 18 16 18T22 40Q20 18 28 18T34 40Q32 18 40 18T46 40Q44 18 52 18T56 40H60" strokeWidth={3.4} />
      <path d="M6 52H56M50 47 57 52 50 57" stroke={MAIN} strokeWidth={3} />
    </>
  ),
  wire: (
    <>
      <ellipse cx={32} cy={34} rx={26} ry={9} />
      <ellipse cx={32} cy={34} rx={15} ry={5} fill={SOFT} />
      <path d="M32 60V6M26 13 32 5 38 13" stroke={MAIN} strokeWidth={4} />
      <path d="M50 38 57 36 58 43" />
    </>
  ),
  circle: (
    <>
      <circle cx={32} cy={32} r={22} strokeDasharray="6 5" />
      <circle cx={10} cy={32} r={7} fill={MAIN} />
      <path d="M10 22V6M5 11 10 5 15 11" />
      <circle cx={32} cy={32} r={3} fill={MAIN} />
    </>
  ),
  earth: (
    <>
      <circle cx={32} cy={32} r={24} fill={SOFT} />
      <path d="M14 22Q22 16 30 22 34 30 26 34 18 34 12 30ZM38 36Q48 30 52 36 50 46 42 50 36 44 38 36Z" fill={MAIN} stroke="none" />
      <path d="M42 2 22 62M37 5 43 1 44 8" strokeWidth={2.8} />
    </>
  ),
  loop: (
    <>
      <path d="M14 12H46V44H14Z" fill={SOFT} strokeWidth={3} />
      <path d="M30 28H60M54 23 61 28 54 33" stroke={MAIN} strokeWidth={3.6} />
      <path d="M20 58H40M35 54 41 58 35 62" />
    </>
  ),
  transformer: (
    <>
      <path d="M22 8H42V56H22ZM29 16H35V48H29Z" fill={SOFT} fillRule="evenodd" />
      <path d="M4 16H18M4 48H18M60 16H46M60 48H46" />
      <path d="M18 16Q28 18 18 24 28 26 18 32 28 34 18 40 28 42 18 48M46 16Q36 18 46 24 36 26 46 32 36 34 46 40 36 42 46 48" stroke={MAIN} strokeWidth={3.2} />
    </>
  ),
  acwave: (
    <>
      <circle cx={32} cy={32} r={26} fill={SOFT} />
      <path d="M14 32Q23 8 32 32T50 32" strokeWidth={4.4} />
    </>
  ),
  phasor: (
    <>
      <path d="M12 54V6M12 54H60M8 11 12 5 16 11M55 50 61 54 55 58" />
      <path d="M12 54 44 20M36 21 45 19 44 28" stroke={MAIN} strokeWidth={4} />
      <path d="M28 54A16 16 0 0 0 23 42" />
    </>
  ),
  resonance: (
    <>
      <path d="M8 6V56H60" />
      <path d="M10 52Q26 50 30 20 33 6 36 20 40 50 58 52Z" fill={SOFT} strokeWidth={3} />
      <path d="M33 14V56" strokeDasharray="3 4" />
    </>
  ),
  antenna: (
    <>
      <path d="M32 24 20 58M32 24 44 58M25 44H39" strokeWidth={3} />
      <circle cx={32} cy={18} r={5} fill={MAIN} />
      <path d="M20 8Q14 18 20 28M44 8Q50 18 44 28M11 3Q2 18 11 33M53 3Q62 18 53 33" />
    </>
  ),
  emwave: (
    <>
      <path d="M2 32Q10 4 18 32T34 32 50 32" stroke={MAIN} strokeWidth={3.6} />
      <path d="M2 32Q10 20 18 32T34 32 50 32" strokeDasharray="3 4" />
      <path d="M2 32H60M54 27 61 32 54 37" />
    </>
  ),
  spectrum: (
    <>
      <path d="M22 10 40 48H4Z" fill={SOFT} strokeWidth={3} />
      <path d="M30 26 60 18M32 31 60 29M34 36 60 40M36 41 60 51" stroke={MAIN} strokeWidth={3.4} />
      <path d="M2 38 14 30" />
    </>
  ),
  mirror: (
    <>
      <path d="M46 6Q60 32 46 58" strokeWidth={5} />
      <path d="M4 32H60" strokeDasharray="4 4" />
      <path d="M6 18H50L16 48" stroke={MAIN} strokeWidth={3} />
      <circle cx={27} cy={32} r={3} fill={MAIN} />
    </>
  ),
  lens: (
    <>
      <path d="M32 4Q46 32 32 60 18 32 32 4Z" fill={SOFT} strokeWidth={3} />
      <path d="M2 18H32L62 46M2 46H32L62 18" stroke={MAIN} strokeWidth={2.8} />
    </>
  ),
  bend: (
    <>
      <path d="M4 32H60V58H4Z" fill={SOFT} />
      <path d="M32 6V58" strokeDasharray="4 4" />
      <path d="M10 8 32 32 42 58" stroke={MAIN} strokeWidth={4} />
    </>
  ),
  eye: (
    <>
      <path d="M4 32Q32 4 60 32 32 60 4 32Z" fill={SOFT} />
      <circle cx={32} cy={32} r={11} fill={MAIN} />
      <circle cx={28} cy={28} r={3} fill="#fff" stroke="none" />
    </>
  ),
  telescope: (
    <>
      <path d="M8 30 46 12 53 26 15 44Z" fill={SOFT} />
      <path d="M46 10 55 7 61 21 53 27Z" fill={MAIN} />
      <path d="M30 38 18 60M30 38 42 60M30 38V58" strokeWidth={3} />
    </>
  ),
  microscope: (
    <>
      <path d="M24 8 34 4 44 28 34 32Z" fill={SOFT} />
      <path d="M42 18Q58 26 52 42 48 52 38 54M12 58H56M16 44H40M38 34 40 40" strokeWidth={3.2} />
      <path d="M20 48H36V54H20Z" fill={MAIN} />
    </>
  ),
  slits: (
    <>
      <path d="M18 4V20M18 28V36M18 44V60" strokeWidth={5} />
      <path d="M24 24Q30 32 24 40M32 18Q42 32 32 46M40 12Q54 32 40 52" stroke={MAIN} strokeWidth={3} />
      <path d="M58 8V56" strokeDasharray="6 6" strokeWidth={5} />
    </>
  ),
  polaroid: (
    <>
      <circle cx={24} cy={32} r={19} fill={SOFT} />
      <path d="M16 18V46M24 14V50M32 18V46" />
      <path d="M46 32H60M53 20V44" stroke={MAIN} strokeWidth={3.4} />
    </>
  ),
  ripples: (
    <>
      <circle cx={32} cy={32} r={5} fill={MAIN} />
      <circle cx={32} cy={32} r={13} />
      <circle cx={32} cy={32} r={21} strokeDasharray="8 4" />
      <circle cx={32} cy={32} r={29} opacity={0.6} />
    </>
  ),
  photon: (
    <>
      <path d="M4 10Q12 8 12 16T20 24 28 32" stroke={MAIN} strokeWidth={4} />
      <path d="M8 44H56V58H8Z" fill={SOFT} />
      <circle cx={50} cy={16} r={7} fill={MAIN} />
      <path d="M36 38 44 24M47 16H53" />
    </>
  ),
  matterwave: (
    <>
      <circle cx={14} cy={32} r={10} fill={MAIN} />
      <path d="M28 32Q32 14 36 32T44 32 52 32 60 32" strokeWidth={3.4} />
      <path d="M9 32H19" stroke="#fff" strokeWidth={3} />
    </>
  ),
  atomorbit: (
    <>
      <ellipse cx={32} cy={32} rx={28} ry={11} />
      <ellipse cx={32} cy={32} rx={28} ry={11} transform="rotate(60 32 32)" />
      <ellipse cx={32} cy={32} rx={28} ry={11} transform="rotate(120 32 32)" />
      <circle cx={32} cy={32} r={7} fill={MAIN} />
      <circle cx={58} cy={28} r={4} fill={SOFT} />
    </>
  ),
  levels: (
    <>
      <path d="M8 56H56M8 30H56M8 18H56M8 10H56" strokeWidth={3.4} />
      <path d="M32 18V50M26 44 32 52 38 44" stroke={MAIN} strokeWidth={4} />
    </>
  ),
  target: (
    <>
      <path d="M2 14H58M2 50H58M2 26Q36 26 50 4M2 38Q36 38 50 60" strokeWidth={2.4} />
      <circle cx={38} cy={32} r={7} fill={MAIN} />
    </>
  ),
  nucleus: (
    <>
      <circle cx={24} cy={24} r={10} fill={SOFT} />
      <circle cx={40} cy={22} r={10} fill={MAIN} />
      <circle cx={20} cy={40} r={10} fill={MAIN} />
      <circle cx={44} cy={39} r={10} fill={SOFT} />
      <circle cx={32} cy={33} r={10} fill={MID} />
      <circle cx={32} cy={48} r={9} fill={SOFT} />
    </>
  ),
  sun: (
    <>
      <circle cx={32} cy={32} r={13} fill={MAIN} />
      <path d="M32 4V12M32 52V60M4 32H12M52 32H60M12 12 18 18M46 46 52 52M52 12 46 18M18 46 12 52" strokeWidth={3.4} />
    </>
  ),
  split: (
    <>
      <circle cx={32} cy={12} r={9} fill={SOFT} />
      <circle cx={14} cy={44} r={12} fill={MAIN} />
      <circle cx={48} cy={46} r={10} fill={MAIN} />
      <path d="M27 21 19 31M37 21 45 35M32 28V40M29 50H33" />
    </>
  ),
  weigh: (
    <>
      <path d="M32 8V54M18 56H46M8 16H56" strokeWidth={3.2} />
      <path d="M2 38 10 18 18 38A8 6 0 0 1 2 38ZM46 34 54 16 62 34A8 6 0 0 1 46 34Z" fill={SOFT} />
      <circle cx={32} cy={9} r={4} fill={MAIN} />
    </>
  ),
  bands: (
    <>
      <path d="M8 6H56V20H8Z" fill={SOFT} />
      <path d="M8 44H56V58H8Z" fill={MAIN} />
      <path d="M32 40V26M27 30 32 24 37 30" strokeWidth={3} />
    </>
  ),
  diode: (
    <>
      <path d="M2 32H62" strokeWidth={3} />
      <path d="M20 14V50L44 32Z" fill={MAIN} />
      <path d="M46 14V50" strokeWidth={4.6} />
    </>
  ),
  junction: (
    <>
      <path d="M4 16H32V48H4Z" fill={MAIN} />
      <path d="M32 16H60V48H32Z" fill={SOFT} />
      <path d="M26 16V48M38 16V48" strokeDasharray="4 4" />
      <path d="M11 32H19M15 28V36" stroke="#fff" strokeWidth={3} />
      <path d="M45 32H53" strokeWidth={3} />
    </>
  ),
  chip: (
    <>
      <rect x={16} y={16} width={32} height={32} rx={4} fill={SOFT} />
      <path d="M22 16V6M32 16V6M42 16V6M22 58V48M32 58V48M42 58V48M16 22H6M16 32H6M16 42H6M58 22H48M58 32H48M58 42H48" />
      <path d="M25 25H39V39H25Z" fill={MAIN} />
    </>
  ),
  wave: (
    <>
      <path d="M2 24Q10 6 18 24T34 24 50 24 66 24" stroke={MAIN} strokeWidth={3.6} />
      <path d="M2 46Q10 28 18 46T34 46 50 46 66 46" strokeWidth={3} />
    </>
  ),
  vectors: (
    <>
      <path d="M8 54H50M43 48 51 54 43 60M8 54 26 12M18 17 27 10 30 21" strokeWidth={3} />
      <path d="M8 54 58 18M48 17 59 17 55 27" stroke={MAIN} strokeWidth={4} />
    </>
  ),
  energy: (
    <>
      <path d="M6 48Q18 48 24 30T42 12" strokeDasharray="4 4" />
      <path d="M36 6H50V20M50 6 36 20" stroke={MAIN} strokeWidth={3.4} />
      <circle cx={14} cy={44} r={9} fill={SOFT} />
      <path d="M4 58H60" strokeWidth={3} />
    </>
  ),
  ruler: (
    <>
      <path d="M6 22H58V44H6Z" fill={SOFT} />
      <path d="M14 22V32M22 22V28M30 22V32M38 22V28M46 22V32M54 22V28" />
      <path d="M6 12H58M12 7 5 12 12 17M52 7 59 12 52 17" stroke={MAIN} />
    </>
  ),
} satisfies Record<string, React.ReactNode>;
