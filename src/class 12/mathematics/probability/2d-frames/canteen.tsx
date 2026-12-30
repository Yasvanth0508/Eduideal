"use client";

import React from "react";
import { useLook } from "../../shared/device";
import { Person, px, type Story } from "../../shared/frames";

/* Ten students at the school canteen. E: the student has a samosa.
   F: the student has a juice. The numbers are those of the question:
   P(E) = 0.6, P(F) = 0.3 and P(E ∩ F) = 0.2. */

export const SAMOSA = "#B45309";
export const JUICE = "#7C3AED";
export const COUNTED = "#15803D";
interface Student {
  samosa: boolean;
  juice: boolean;
}
/** 4 only samosa (s), 1 only juice (j), 2 both (b), 3 nothing. Nobody stands
   directly to the right of a juice, so that the things do not touch. */
const STUDENTS: Student[] = [...("sb-ss" + "b-j-s")].map((kind) => ({
  samosa: kind === "s" || kind === "b",
  juice: kind === "j" || kind === "b",
}));
type Test = (student: Student) => boolean;
const all: Test = () => true;
const none: Test = () => false;
const samosa: Test = (student) => student.samosa;
const juice: Test = (student) => student.juice;
const both: Test = (student) => student.samosa && student.juice;
const countOf = (test: Test) => STUDENTS.filter(test).length;

interface Scene {
  /** Students who are still in the picture. */
  group: Test;
  counted: Test;
  color: string;
  board: string;
  chance: string;
  caption: string;
}
const [ALL, S, J, B] = [all, samosa, juice, both].map(countOf);
const SCENES: Scene[] = [
  {
    group: all,
    counted: none,
    color: COUNTED,
    board: "School canteen",
    chance: "not counted yet",
    caption: `${ALL} students come out of the school canteen.`,
  },
  {
    group: all,
    counted: samosa,
    color: SAMOSA,
    board: `E: has a samosa. ${S} of ${ALL}`,
    chance: `P(E) = ${S}/${ALL} = 0.6`,
    caption: `Count the samosas: ${S} of ${ALL} students. So P(E) = 0.6.`,
  },
  {
    group: all,
    counted: juice,
    color: JUICE,
    board: `F: has a juice. ${J} of ${ALL}`,
    chance: `P(F) = ${J}/${ALL} = 0.3`,
    caption: `Count the juices: ${J} of ${ALL} students. So P(F) = 0.3.`,
  },
  {
    group: all,
    counted: both,
    color: COUNTED,
    board: `E and F: has both. ${B} of ${ALL}`,
    chance: `P(E ∩ F) = ${B}/${ALL} = 0.2`,
    caption: `Count those with both: ${B} of ${ALL} students. So P(E ∩ F) = 0.2.`,
  },
  {
    group: juice,
    counted: none,
    color: JUICE,
    board: `F is given: ${J} students`,
    chance: "count next",
    caption: `We know: the student has a juice. So only these ${J} students are left.`,
  },
  {
    group: juice,
    counted: both,
    color: COUNTED,
    board: `P(E | F) = ${B}/${J}`,
    chance: `P(E | F) = ${B}/${J}`,
    caption: `${B} of these ${J} students also have a samosa. So P(E | F) = ${B}/${J}.`,
  },
  {
    group: samosa,
    counted: none,
    color: SAMOSA,
    board: `E is given: ${S} students`,
    chance: "count next",
    caption: `We know: the student has a samosa. So only these ${S} students are left.`,
  },
  {
    group: samosa,
    counted: both,
    color: COUNTED,
    board: `P(F | E) = ${B}/${S} = 1/3`,
    chance: `P(F | E) = ${B}/${S} = 1/3`,
    caption: `${B} of these ${S} students also have a juice. So P(F | E) = ${B}/${S} = 1/3.`,
  },
];
const LAST = SCENES.length - 1;
/** The picture that is shown at v. */
const sceneAt = (v: number) => Math.min(LAST, Math.max(0, Math.ceil(v - 0.02)));

interface Place {
  x: number;
  y: number;
  size: number;
  seen: number;
}
/** Where every student stands in a scene. */
function places({ group }: Scene, phone: boolean): Place[] {
  const n = countOf(group);
  const [W, H] = phone ? [360, 360] : [640, 380];
  const cols = n === ALL ? 5 : 3;
  const rows = Math.ceil(n / cols);
  const size = phone ? (n === ALL ? 0.56 : 0.8) : n < 4 ? 1.45 : 0.84;
  const wide = Math.min((W - 8) / cols, 190 * size);
  const front = n < 4 ? H - (phone ? 70 : 32) : H - 22;
  const deep = 148 * size + 14;
  let k = 0;
  return STUDENTS.map((student, i) => {
    if (!group(student))
      // They walk away to the side.
      return {
        x: i % 5 < 2 ? -70 : W + 70,
        y: H - 60,
        size: size * 0.8,
        seen: 0,
      };
    const at = k++;
    const row = Math.floor(at / cols);
    return {
      x: W / 2 + ((at % cols) - (cols - 1) / 2) * wide,
      y: front - (rows - 1 - row) * deep,
      size,
      seen: 1,
    };
  });
}
const GIRLS = [1, 2, 4, 7, 8];
const SHIRTS = ["#7DD3FC", "#93C5FD", "#A5B4FC"];
const HAIRS = ["#2B211C", "#1F2937", "#4A2C1D"];
const SKINS = ["#E0A878", "#C68656", "#F0C6A0", "#D79A6B"];

const Samosa = () => (
  <g transform="translate(-52 -76)">
    <path
      d="M0 -17Q3 -17 5 -13L18 9Q20 14 14 14H-14Q-20 14 -18 9L-5 -13Q-3 -17 0 -17Z"
      fill="#E9A23B"
      stroke="#9A4F0B"
      strokeWidth="2.2"
    />
    <path
      d="M-10 9Q0 3 10 9M0 -10L-4 0M6 -4L4 3"
      fill="none"
      stroke="#9A4F0B"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </g>
);
const Juice = () => (
  <g transform="translate(52 -78)">
    <path d="M3 -12L8 -28H15" fill="none" stroke="#C0222E" strokeWidth="3" />
    <path
      d="M-12 -14H12L9 17H-9Z"
      fill="#fff"
      stroke="#64748B"
      strokeWidth="2"
    />
    <path d="M-10.4 -5H10.4L8.4 15.5H-8.4Z" fill={JUICE} />
    <path d="M-6 -1L-5 10" stroke="#fff" strokeWidth="2" opacity="0.6" />
  </g>
);

function Canteen({ v }: { v: number }) {
  const { phone } = useLook();
  const [W, H] = phone ? [360, 360] : [640, 380];
  const k = sceneAt(v);
  const { counted, color, board } = SCENES[k];
  const from = places(SCENES[Math.max(0, k - 1)], phone);
  const to = places(SCENES[k], phone);
  // First everybody walks to the new place, then there is time to look.
  const t = k === 0 ? 1 : Math.min(1, Math.max(0, (v - k + 1) / 0.5));
  const walk = t * t * (3 - 2 * t);
  const mix = (a: number, b: number) => a + (b - a) * walk;
  const wall = phone ? 172 : 190;
  const stripes = phone ? 12 : 20;
  const font = phone ? 15 : 18;
  let number = 0;
  return (
    <>
      <rect width={W} height={H} fill="#FFF7E6" />
      <rect y={wall} width={W} height={H - wall} fill="#E7DDCB" />
      <rect y={wall - 5} width={W} height="5" fill="#C8B79A" />
      {Array.from({ length: stripes }, (_, i) => {
        const wide = W / stripes;
        return (
          <path
            key={i}
            d={`M${px(i * wide)} 0H${px((i + 1) * wide)}V14a${px(wide / 2)} 9 0 0 1 ${px(-wide)} 0Z`}
            fill={i % 2 ? "#fff" : "#DC2626"}
          />
        );
      })}
      <rect
        x={W / 2 - (phone ? 150 : 190)}
        y="32"
        width={phone ? 300 : 380}
        height="38"
        rx="8"
        fill="#1F2937"
        stroke="#92400E"
        strokeWidth="3"
      />
      <text
        x={W / 2}
        y={51 + font * 0.36}
        textAnchor="middle"
        fontSize={font}
        fontWeight="700"
        fill="#fff"
      >
        {board}
      </text>
      {STUDENTS.map((student, i) => {
        const seen = mix(from[i].seen, to[i].seen);
        if (seen < 0.02) return null;
        const hit = counted(student) && to[i].seen > 0;
        if (hit) number++;
        const quiet = k > 0 && k < 4 && !hit;
        return (
          <g
            key={i}
            opacity={px(seen * (quiet ? 1 - 0.68 * walk : 1))}
            transform={`translate(${px(mix(from[i].x, to[i].x))} ${px(mix(from[i].y, to[i].y))}) scale(${px(mix(from[i].size, to[i].size))})`}
          >
            {hit && (
              <rect
                x="-46"
                y="-137"
                width="92"
                height="146"
                rx="22"
                fill={color}
                fillOpacity={px(0.16 * walk)}
                stroke={color}
                strokeOpacity={px(walk)}
                strokeWidth="3.5"
              />
            )}
            <Person
              x={0}
              y={0}
              girl={GIRLS.includes(i)}
              shirt={SHIRTS[i % 3]}
              hair={HAIRS[(i * 2) % 3]}
              skin={SKINS[i % 4]}
              pants="#1E3A8A"
              left={student.samosa ? 62 : 14}
              right={student.juice ? 62 : 14}
            />
            {student.samosa && <Samosa />}
            {student.juice && <Juice />}
            {hit && (
              <g opacity={px(walk)} transform="translate(32 -128)">
                <circle r="14" fill={color} stroke="#fff" strokeWidth="2.5" />
                <text
                  y="6"
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="800"
                  fill="#fff"
                >
                  {number}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </>
  );
}

export const canteen: Story = {
  title: "Students with a samosa and a juice at the school canteen",
  seconds: 24,
  control: {
    id: "scene",
    label: "Go through the story",
    min: 0,
    max: LAST,
    step: 1,
    initial: 0,
    display: (v) => `${sceneAt(v) + 1} of ${SCENES.length}`,
  },
  readouts: (v) => {
    const { group, counted, chance } = SCENES[sceneAt(v)];
    return [
      ["Students we look at", String(countOf(group))],
      [
        "Students we count",
        counted === none ? "none yet" : String(countOf(counted)),
      ],
      ["Chance", chance],
    ];
  },
  phone: { view: [0, 0, 360, 360] },
  scene: Canteen,
  caption: (v) => SCENES[sceneAt(v)].caption,
};
