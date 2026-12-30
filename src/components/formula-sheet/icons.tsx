import React from "react";

/* Line drawings of the formula sheet. Each one takes the colour of its box. */
const MAIN = "var(--c)";
const SOFT = "var(--soft)";
const MID = "var(--mid)";
const BRAND = "#C0222E";

export const DRAWINGS = {
  scale: (
    <>
      <path d="M22 12V32H42V12" fill="#fff" />
      <path d="M22 21H42V32H22Z" fill={SOFT} stroke="none" />
      <path d="M20 10H24M40 10H44M22 10V32H42V10M12 37H52M18 37 14 55H50L46 37" />
      <rect x={24} y={42} width={16} height={8} rx={2} fill={MAIN} />
    </>
  ),
  flask: (
    <>
      <path d="M18 42 11 53Q10 57 14 57H50Q54 57 53 53L46 42Z" fill={SOFT} stroke="none" />
      <path d="M24 8H40M27 8V26L11 53Q10 57 14 57H50Q54 57 53 53L37 26V8" />
      <circle cx={26} cy={49} r={3} fill={MAIN} />
      <circle cx={37} cy={46} r={2.5} fill={MID} stroke="none" />
      <circle cx={34} cy={35} r={2} fill={MID} stroke="none" />
    </>
  ),
  volumetric: (
    <>
      <path d="M16 44A17 17 0 0 0 48 44Q48 40 45 36H19Q16 40 16 44Z" fill={SOFT} stroke="none" />
      <path d="M26 6H38M29 6V27C20 30 15 37 15 43A17 15 0 0 0 49 43C49 37 44 30 35 27V6" />
      <path d="M26 18H38" strokeWidth={3.5} />
      <circle cx={27} cy={46} r={2.5} fill={MAIN} stroke="none" />
      <circle cx={37} cy={43} r={2.5} fill={MAIN} stroke="none" />
    </>
  ),
  burette: (
    <>
      <rect x={27} y={12} width={10} height={20} fill={SOFT} stroke="none" />
      <path d="M27 5V32L31 38V43M37 5V32L33 38V43M24 35H40M27 12H31M27 18H31M27 24H31" />
      <path d="M32 46Q29 50 32 52Q35 50 32 46Z" fill={MAIN} />
      <path d="M20 54V59H44V54" />
    </>
  ),
  soda: (
    <>
      <path d="M22 34H42V55Q42 58 39 58H25Q22 58 22 55Z" fill={SOFT} stroke="none" />
      <path d="M28 12V20Q22 25 22 32V55Q22 58 25 58H39Q42 58 42 55V32Q42 25 36 20V12Z" />
      <path d="M27 9H37" strokeWidth={4.5} />
      <rect x={22} y={34} width={20} height={10} fill={MAIN} stroke="none" />
      <circle cx={29} cy={51} r={2} fill={MAIN} stroke="none" />
      <circle cx={35} cy={49} r={1.8} fill={MAIN} stroke="none" />
      <circle cx={46} cy={12} r={2.5} />
      <circle cx={51} cy={20} r={1.8} />
    </>
  ),
  bottles: (
    <>
      <path d="M8 38H28V56H8Z" fill={SOFT} stroke="none" />
      <path d="M36 30H56V56H36Z" fill={MID} stroke="none" />
      <path d="M14 14V22Q8 25 8 31V54Q8 57 11 57H25Q28 57 28 54V31Q28 25 22 22V14ZM42 14V22Q36 25 36 31V54Q36 57 39 57H53Q56 57 56 54V31Q56 25 50 22V14Z" />
      <path d="M12 11H24M40 11H52" strokeWidth={4.5} />
      <text x={18} y={50} fontSize={13} fontWeight={800} textAnchor="middle" fill={MAIN} stroke="none">A</text>
      <text x={46} y={50} fontSize={13} fontWeight={800} textAnchor="middle" fill="#fff" stroke="none">B</text>
    </>
  ),
  graph: (
    <>
      <path d="M12 8V54H56" />
      <path d="M12 44 54 20" strokeDasharray="3 5" />
      <path d="M12 44Q28 12 54 20" strokeWidth={3.2} />
      <path d="M12 44Q42 48 54 20" stroke={MID} strokeWidth={3.2} />
    </>
  ),
  vapour: (
    <>
      <path d="M15 40H49V55Q49 58 46 58H18Q15 58 15 55Z" fill={SOFT} stroke="none" />
      <path d="M12 28H16M48 28H52M15 28V55Q15 58 18 58H46Q49 58 49 55V28M15 40H49" />
      <path d="M24 22q-4-4 0-8t0-8M33 22q-4-4 0-8t0-8M42 22q-4-4 0-8t0-8" />
      <rect x={21} y={45} width={6} height={6} rx={1} fill={MAIN} stroke="none" />
      <rect x={36} y={48} width={6} height={6} rx={1} fill={MAIN} stroke="none" />
    </>
  ),
  boiling: (
    <>
      <path d="M18 30A15 13 0 0 0 46 30Z" fill={SOFT} stroke="none" />
      <path d="M27 5H37M29 5V16A15 14 0 1 0 35 16V5" />
      <circle cx={28} cy={35} r={2} fill={MAIN} stroke="none" />
      <circle cx={35} cy={32} r={2.4} fill={MAIN} stroke="none" />
      <path d="M32 46Q40 53 36 58Q32 62 28 58Q24 53 32 46Z" fill={MAIN} />
      <path d="M52 34V12M47 17 52 11 57 17" />
    </>
  ),
  ice: (
    <>
      <path d="M8 26 25 17 42 26V45L25 54 8 45Z" fill={SOFT} />
      <path d="M8 26 25 35 42 26M25 35V54" />
      <path d="M14 33V39M36 32V37" stroke="#fff" />
      <path d="M53 14V40M48 35 53 41 58 35" />
      <path d="M36 4V14M31.700 6.500 40.300 11.500M40.300 6.500 31.700 11.500" strokeWidth={1.8} />
    </>
  ),
  osmosis: (
    <>
      <path d="M12 30H22V44Q22 47 25 47H32V57H22Q12 57 12 47Z" fill={SOFT} stroke="none" />
      <path d="M52 16H42V44Q42 47 39 47H32V57H42Q52 57 52 47Z" fill={MID} stroke="none" />
      <path d="M12 8V47Q12 57 22 57H42Q52 57 52 47V8M22 8V44Q22 47 25 47H39Q42 47 42 44V8" />
      <path d="M32 45V59" strokeDasharray="3 3" strokeWidth={3} />
      <path d="M26 36H37M34 32 38 36 34 40" strokeWidth={2} />
    </>
  ),
  ions: (
    <>
      <circle cx={19} cy={36} r={12} fill={SOFT} />
      <circle cx={46} cy={30} r={14} fill={MAIN} />
      <path d="M14 36H24M19 31V41" />
      <path d="M40 30H52" stroke="#fff" />
      <path d="M27 14 20 8M37 11 40 4M29 51 26 58" strokeWidth={1.8} />
    </>
  ),
  stopwatch: (
    <>
      <circle cx={32} cy={36} r={21} fill={SOFT} />
      <path d="M26 6H38M32 6V15M48 18 52 14M32 20V23M48 36H45M32 52V49M16 36H19" />
      <path d="M32 36 42 27" strokeWidth={3.4} />
      <circle cx={32} cy={36} r={3} fill={MAIN} stroke="none" />
    </>
  ),
  growth: (
    <>
      <path d="M10 8V54H56" />
      <path d="M10 54Q18 18 54 14L54 54Z" fill={SOFT} stroke="none" />
      <path d="M10 54Q18 18 54 14" strokeWidth={3.4} />
      <circle cx={21} cy={31} r={4} fill={MAIN} />
      <circle cx={42} cy={17} r={4} fill={MAIN} />
    </>
  ),
  balance: (
    <>
      <path d="M32 8V54M20 56H44M12 18H52" />
      <path d="M4 38 12 18 20 38M44 38 52 18 60 38" />
      <path d="M3 38H21Q20 47 12 47T3 38Z" fill={SOFT} />
      <path d="M43 38H61Q60 47 52 47T43 38Z" fill={MID} />
      <circle cx={32} cy={9} r={3.5} fill={MAIN} />
    </>
  ),
  bars: (
    <>
      <path d="M8 56H58" />
      <rect x={12} y={44} width={10} height={12} fill={SOFT} />
      <rect x={27} y={32} width={10} height={24} fill={MID} />
      <rect x={42} y={10} width={10} height={46} fill={MAIN} />
      <path d="M11 32 28 15M20 14H29V23" />
    </>
  ),
  ruler: (
    <>
      <path d="M6 44 44 6 58 20 20 58Z" fill={SOFT} />
      <path d="M14 36 20 42M22 28 31 37M30 20 36 26M38 12 47 21" />
    </>
  ),
  peroxide: (
    <>
      <path d="M18 30Q18 24 25 21V14H39V21Q46 24 46 30V54Q46 58 42 58H22Q18 58 18 54Z" fill={SOFT} />
      <path d="M24 9H40" strokeWidth={5} />
      <rect x={18} y={34} width={28} height={13} fill={MAIN} stroke="none" />
      <circle cx={52} cy={24} r={3.5} />
      <circle cx={56} cy={12} r={2.6} />
      <circle cx={48} cy={13} r={2} />
    </>
  ),
  candle: (
    <>
      <rect x={22} y={28} width={20} height={28} rx={2} fill={SOFT} />
      <path d="M32 28V22M14 57H50" />
      <path d="M32 6Q41 15 32 21 23 15 32 6Z" fill={MAIN} />
      <path d="M50 28H56M50 37H56M50 46H56" />
    </>
  ),
  hourglass: (
    <>
      <path d="M24 48 32 40 40 48V54H24Z" fill={MAIN} stroke="none" />
      <path d="M22 18H42L32 31Z" fill={MID} stroke="none" />
      <path d="M14 7H50M14 57H50M18 7V14Q18 22 32 32 18 42 18 50V57M46 7V14Q46 22 32 32 46 42 46 50V57" />
    </>
  ),
  decay: (
    <>
      <path d="M10 10Q16 44 56 48V54H10Z" fill={SOFT} stroke="none" />
      <path d="M10 6V54H58" />
      <path d="M10 10Q16 44 56 48" strokeWidth={3.4} />
      <path d="M10 28H18M18 28V54" strokeDasharray="3 4" />
    </>
  ),
  logline: (
    <>
      <path d="M10 6V54H58" />
      <path d="M10 54 52 16" strokeWidth={3.4} />
      <path d="M26 40H40V27Z" fill={SOFT} />
      <circle cx={52} cy={16} r={4} fill={MAIN} />
    </>
  ),
  crowd: (
    <>
      {[
        [14, 16],
        [32, 12],
        [50, 17],
        [10, 34],
        [54, 35],
        [16, 52],
        [34, 55],
        [50, 52],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={6.5} fill={SOFT} />
      ))}
      <circle cx={32} cy={34} r={10} fill={MAIN} />
      <path d="M28.500 38 32 28.500 35.500 38M30 35H34" stroke="#fff" strokeWidth={2} />
    </>
  ),
  thermometer: (
    <>
      <path d="M24 12A7 7 0 0 1 38 12V38A12 12 0 1 1 24 38Z" fill="#fff" />
      <circle cx={31} cy={47} r={7.500} fill={MAIN} stroke="none" />
      <path d="M31 44V20" strokeWidth={5} />
      <path d="M45 14H51M45 22H51M45 30H51" />
    </>
  ),
  warmer: (
    <>
      <path d="M10 14A5 5 0 0 1 20 14V38A9 9 0 1 1 10 38ZM42 14A5 5 0 0 1 52 14V38A9 9 0 1 1 42 38Z" fill={SOFT} />
      <path d="M15 45V36M47 45V16" strokeWidth={4.500} />
      <path d="M26 28H36M32 23 37 28 32 33" />
    </>
  ),
  bell: (
    <>
      <path d="M40 54V35Q46 48 58 50V54Z" fill={MAIN} stroke="none" />
      <path d="M8 6V54H60" />
      <path d="M8 54Q16 52 20 26 25 2 32 22 40 48 58 50" strokeWidth={3.2} />
      <path d="M40 54V18" strokeDasharray="3 4" />
    </>
  ),
  collide: (
    <>
      <circle cx={17} cy={36} r={12} fill={SOFT} />
      <circle cx={47} cy={36} r={12} fill={MAIN} />
      <path d="M32 24V14M25 22 20 12M39 22 44 12M32 48V56M26 50 22 58M38 50 42 58" />
    </>
  ),
  hill: (
    <>
      <path d="M6 42Q18 42 24 20 30 4 36 20 42 50 58 50V56H6Z" fill={SOFT} stroke="none" />
      <path d="M6 42Q18 42 24 20 30 4 36 20 42 50 58 50" strokeWidth={3.2} />
      <circle cx={13} cy={34} r={5} fill={MAIN} />
      <path d="M50 42V14M45 19 50 13 55 19" />
    </>
  ),
  shortcut: (
    <>
      <path d="M6 46Q18 46 24 38 31 26 38 38 44 50 58 50V56H6Z" fill={SOFT} stroke="none" />
      <path d="M6 46Q18 46 24 20 31 -4 38 20 44 50 58 50" strokeDasharray="3 5" />
      <path d="M6 46Q18 46 24 38 31 26 38 38 44 50 58 50" strokeWidth={3.4} />
      <path d="M31 14V25M27 21 31 26 35 21" />
    </>
  ),
  signpost: (
    <>
      <path d="M32 6V58M22 58H42" />
      <path d="M14 12H46L54 19 46 26H14Z" fill={MAIN} />
      <path d="M50 32H20L12 39 20 46H50Z" fill={SOFT} />
      <path d="M27 19H37M32 14V24" stroke="#fff" />
      <path d="M27 39H37" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export type IconName = keyof typeof DRAWINGS;

export function SheetIcon({
  name,
  more,
  className,
}: {
  name: string;
  /** Drawings of the chapter. */
  more?: Record<string, React.ReactNode>;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke={MAIN}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {more?.[name] ?? DRAWINGS[name as IconName]}
    </svg>
  );
}

/** Shelf of solution bottles for the red tile of the studio. */
export function BottleShelf({ className }: { className?: string }) {
  const bottle = (x: number, level: number, label: string) => (
    <g transform={`translate(${x} 0)`}>
      <path
        d={`M2 ${level}H30V66Q30 70 26 70H6Q2 70 2 66Z`}
        fill="#fff"
        fillOpacity={0.45}
      />
      <path
        d="M11 14V24Q2 28 2 37V66Q2 70 6 70H26Q30 70 30 66V37Q30 28 21 24V14Z"
        fill="none"
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <rect x={8} y={6} width={16} height={8} rx={2.5} fill="#fff" />
      <rect x={6} y={43} width={20} height={14} rx={2.5} fill="#fff" />
      <text
        x={16}
        y={52.8}
        fontSize={7.6}
        fontWeight={800}
        textAnchor="middle"
        fill={BRAND}
      >
        {label}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 154 78" className={className} aria-hidden>
      {bottle(4, 46, "NaCl")}
      {bottle(42, 36, "HCl")}
      <path d="M86 52 78 65Q77 70 82 70H110Q115 70 114 65L106 52Z" fill="#fff" fillOpacity={0.45} />
      <path
        d="M89 8H103M91 8V32L78 65Q77 70 82 70H110Q115 70 114 65L101 32V8"
        fill="none"
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={91} cy={61} r={3} fill="#fff" />
      <circle cx={101} cy={56} r={2.4} fill="#fff" />
      <circle cx={96} cy={44} r={2} fill="#fff" />
      <path d="M126 40H140V58A7 7 0 0 1 126 58Z" fill="#fff" fillOpacity={0.45} />
      <path
        d="M122 12H144M126 12V62A7 7 0 0 0 140 62V12"
        fill="none"
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <path d="M0 74H154" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

const INK = "#1B1B24";
const HAND = {
  fontFamily: '"Sheet Bold", sans-serif',
  fontWeight: 800,
  textAnchor: "middle",
  stroke: "none",
} as const;

/** Left of the heading: a chemistry notebook and a bubbling flask. */
export function NotebookDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 190 140"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g transform="rotate(-11 60 74)">
        <path d="M24 28H90V118H24Z" fill="#fff" />
        <path d="M90 28 97 34V124H31L24 118" fill="#E5E7EB" />
        <path d="M24 28H90V118H24Z" fill="#FFD23F" />
        <path d="M35 40H80V62H35Z" fill="#fff" strokeWidth={2.4} />
        <text x={57.5} y={56.500} fontSize={15} fill={INK} {...HAND}>
          CHEM
        </text>
        <path d="M52 74H63M54.500 74V84L46 100Q45 104 49 104H66Q70 104 69 100L60.500 84V74" fill="#fff" strokeWidth={2.4} />
        <path d="M50.500 94H64.500L68 101Q68 103 66 103H49Q47 103 47.500 100Z" fill="#E0347D" stroke="none" />
        <path d="M18 38H30M18 50H30M18 62H30M18 74H30M18 86H30M18 98H30M18 110H30" strokeWidth={3.4} />
      </g>
      <g transform="rotate(8 150 90)">
        <path d="M135 92 122 118Q120 126 128 126H172Q180 126 178 118L165 92Z" fill="#38BDF8" stroke="none" />
        <path d="M137 56H163M141 56V80L122 118Q120 126 128 126H172Q180 126 178 118L159 80V56" />
        <circle cx={143} cy={112} r={4.500} fill="#fff" strokeWidth={2.2} />
        <circle cx={158} cy={104} r={3.500} fill="#fff" strokeWidth={2.2} />
      </g>
      <circle cx={153} cy={42} r={6} fill="#BAE6FD" strokeWidth={2.4} />
      <circle cx={167} cy={28} r={4} fill="#BAE6FD" strokeWidth={2.4} />
      <circle cx={150} cy={20} r={3} fill="#BAE6FD" strokeWidth={2.4} />
    </svg>
  );
}

/** Right of the heading: a vapour pressure graph, a salt bottle and test tubes. */
export function LabDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-10 0 190 140"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g transform="rotate(-5 46 50)">
        <path d="M18 14V78M10 70H86M13 20 18 12 23 20M80 65 88 70 80 75" />
        <path d="M18 60 72 26" stroke="#E0347D" strokeWidth={3.6} />
        <path d="M18 34 72 62" stroke="#1F7AE0" strokeWidth={3.6} />
        <text x={4} y={26} fontSize={15} fill={INK} {...HAND}>
          p
        </text>
        <text x={90} y={88} fontSize={15} fill={INK} {...HAND}>
          x
        </text>
      </g>
      <g transform="rotate(7 138 70)">
        <path d="M118 74H164V118Q164 124 158 124H124Q118 124 118 118Z" fill="#A7F3D0" stroke="none" />
        <path d="M130 28V42Q118 48 118 60V118Q118 124 124 124H158Q164 124 164 118V60Q164 48 152 42V28Z" />
        <path d="M126 16H156V28H126Z" fill="#0B9488" />
        <path d="M118 80H164V104H118Z" fill="#fff" />
        <text x={141} y={98} fontSize={16} fill={INK} {...HAND}>
          NaCl
        </text>
      </g>
      <g transform="rotate(-9 62 112)">
        <path d="M42 112H54V124A6 6 0 0 1 42 124Z" fill="#F97316" stroke="none" />
        <path d="M64 106H76V124A6 6 0 0 1 64 124Z" fill="#8B45D6" stroke="none" />
        <path d="M39 96H57M42 96V124A6 6 0 0 0 54 124V96M61 96H79M64 96V124A6 6 0 0 0 76 124V96" strokeWidth={2.6} />
      </g>
    </svg>
  );
}

/** Left of the Chemical Kinetics heading: the notebook and a stopwatch. */
export function StopwatchDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="6 0 196 140"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g transform="rotate(-11 60 74)">
        <path d="M24 28H90V118H24Z" fill="#fff" />
        <path d="M90 28 97 34V124H31L24 118" fill="#E5E7EB" />
        <path d="M24 28H90V118H24Z" fill="#7DD3FC" />
        <path d="M35 40H80V62H35Z" fill="#fff" strokeWidth={2.4} />
        <text x={57.5} y={56.500} fontSize={15} fill={INK} {...HAND}>
          CHEM
        </text>
        <path d="M38 104V74M38 104H78" strokeWidth={2.6} />
        <path d="M38 78Q44 98 76 100" stroke="#E0347D" strokeWidth={3.4} />
        <path d="M18 38H30M18 50H30M18 62H30M18 74H30M18 86H30M18 98H30M18 110H30" strokeWidth={3.4} />
      </g>
      <g transform="rotate(10 146 82)">
        <path d="M137 26H155V38H137Z" fill="#F7A600" />
        <path d="M176 50 183 43" strokeWidth={5} />
        <circle cx={146} cy={82} r={38} fill="#FFD23F" />
        <circle cx={146} cy={82} r={28} fill="#fff" />
        <path d="M146 82V54A28 28 0 0 1 172 92Z" fill="#FB6A55" stroke="none" />
        <circle cx={146} cy={82} r={28} />
        <path d="M146 82V61M146 82 163 88" strokeWidth={4} />
      </g>
    </svg>
  );
}

/** Right of the Chemical Kinetics heading: an energy hill and molecules. */
export function EnergyHillDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-6 0 190 140"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g transform="rotate(-4 60 70)">
        <path d="M16 92Q36 92 46 52 58 12 70 52 80 104 112 104V116H16Z" fill="#DDD0FB" stroke="none" />
        <path d="M14 18V116H118M9 25 14 17 19 25M111 111 119 116 111 121" />
        <path d="M16 92Q36 92 46 52 58 12 70 52 80 104 112 104" stroke="#8B45D6" strokeWidth={4} />
        <circle cx={28} cy={80} r={8} fill="#F0559B" />
        <text x={99} y={42} fontSize={17} fill={INK} {...HAND}>
          Ea
        </text>
        <path d="M78 34V88M73 40 78 33 83 40M73 82 78 89 83 82" strokeWidth={2.4} />
      </g>
      <circle cx={140} cy={84} r={15} fill="#4B9BFF" />
      <circle cx={164} cy={98} r={12} fill="#FB6A55" />
      <path d="M150 60 154 50M164 72 173 64M132 108 126 116" strokeWidth={2.6} />
    </svg>
  );
}

/** White stopwatch, energy hill and flask for the red tile of the studio. */
export function KineticsShelf({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 154 78"
      className={className}
      fill="none"
      stroke="#fff"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx={26} cy={46} r={22} fill="#fff" fillOpacity={0.3} />
      <path d="M20 12H32M26 12V24M42 28 46 24M26 46V32M26 46 36 51" />
      <path d="M58 58Q68 58 73 34 79 10 85 34 90 66 104 66V70H58Z" fill="#fff" fillOpacity={0.45} stroke="none" />
      <path d="M58 58Q68 58 73 34 79 10 85 34 90 66 104 66" />
      <circle cx={64} cy={48} r={4.500} fill="#fff" />
      <path d="M121 50 113 65Q112 70 117 70H145Q150 70 149 65L141 50Z" fill="#fff" fillOpacity={0.45} stroke="none" />
      <path d="M124 8H138M126 8V32L113 65Q112 70 117 70H145Q150 70 149 65L136 32V8" />
      <circle cx={127} cy={61} r={3} fill="#fff" />
      <circle cx={136} cy={55} r={2.400} fill="#fff" />
      <path d="M0 74H154" strokeWidth={3} />
    </svg>
  );
}

/** Three brush strokes beside the brush words of the heading. */
export function Burst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 50" className={className} fill="currentColor" aria-hidden>
      <path d="M12 4Q24 7 36 17Q33 21 29 19Q18 13 9 9Q7 4 12 4Z" />
      <path d="M3 23Q18 20 34 24Q36 28 32 29Q17 30 3 29Q0 26 3 23Z" />
      <path d="M36 35Q26 45 13 48Q8 48 9 44Q20 40 30 32Q36 31 36 35Z" />
    </svg>
  );
}

type Drawing = React.ReactNode;
const tint = (colour: string) =>
  ({
    "--c": colour,
    "--soft": `color-mix(in srgb, ${colour} 35%, #fff)`,
    "--mid": `color-mix(in srgb, ${colour} 70%, #fff)`,
  }) as React.CSSProperties;
const doodle = (children: React.ReactNode) =>
  function ChapterDoodle({ className }: { className?: string }) {
    return (
      <svg
        viewBox="0 0 190 140"
        className={className}
        fill="none"
        stroke={INK}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    );
  };

/** Left of a heading: a notebook with one drawing on it and one beside it. */
export const notebookDoodle = (
  cover: string,
  [small, smallColour]: [Drawing, string],
  [large, largeColour]: [Drawing, string],
  subject = "CHEM",
) =>
  doodle(
    <>
      <g transform="rotate(-11 60 74)" strokeWidth={3}>
        <path d="M90 28 97 34V124H31L24 118" fill="#E5E7EB" />
        <path d="M24 28H90V118H24Z" fill={cover} />
        <path d="M35 38H80V58H35Z" fill="#fff" strokeWidth={2.4} />
        <text x={57.5} y={53.5} fontSize={15} fill={INK} {...HAND}>
          {subject}
        </text>
        <g transform="translate(36 66) scale(.68)" style={tint(smallColour)}>
          {small}
        </g>
        <path d="M18 38H30M18 50H30M18 62H30M18 74H30M18 86H30M18 98H30M18 110H30" strokeWidth={3.4} />
      </g>
      <g transform="translate(104 36) rotate(8 40 40) scale(1.28)" style={tint(largeColour)}>
        {large}
      </g>
    </>,
  );

/** Right of a heading: two drawings of the chapter. */
export const pairDoodle = (
  [first, firstColour]: [Drawing, string],
  [second, secondColour]: [Drawing, string],
) =>
  doodle(
    <>
      <g transform="translate(6 12) rotate(-8 40 40) scale(1.28)" style={tint(firstColour)}>
        {first}
      </g>
      <g transform="translate(100 46) rotate(8 40 40) scale(1.24)" style={tint(secondColour)}>
        {second}
      </g>
    </>,
  );

/** Three white drawings on a shelf, for the red tile of the studio. */
export const shelf = (...drawings: [Drawing, Drawing, Drawing]) =>
  function ChapterShelf({ className }: { className?: string }) {
    return (
      <svg
        viewBox="0 0 172 72"
        className={className}
        fill="none"
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={
          {
            "--c": "#fff",
            "--soft": "rgb(255 255 255 / .3)",
            "--mid": "rgb(255 255 255 / .55)",
          } as React.CSSProperties
        }
        aria-hidden
      >
        {drawings.map((drawing, i) => (
          <g key={i} transform={`translate(${i * 58} 6) scale(.9)`}>
            {drawing}
          </g>
        ))}
        <path d="M0 69H172" strokeWidth={3} />
      </svg>
    );
  };
