"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeftRight, Lightbulb, RotateCcw } from "lucide-react";
import { JUMPS } from "../chapters/relations-and-functions/variations-1-2";
import type { LabName } from "../chapters/relations-and-functions/ideas";
import {
  brokenChain,
  judge,
  missingLoops,
  oneWay,
  pairsWhere,
  type Pair,
} from "../lib/relation";
import type { Flag, Show, Truth } from "../lib/types";
import { Lamps } from "../ui/flags";
import { Say, Tex } from "../ui/text";
import { GraphPicture, type GraphSpec } from "./graph-picture";
import { Choose, Slide } from "./kit";
import { MapPicture } from "./map-picture";
import { RelationPicture } from "./relation-picture";
import { Chain } from "./scenes";

const names = (n: number, from = 1) =>
  Array.from({ length: n }, (_, i) => ({ label: String(i + from) }));
const flip = (pairs: Pair[], a: number, b: number): Pair[] =>
  pairs.some(([p, q]) => p === a && q === b)
    ? pairs.filter(([p, q]) => p !== a || q !== b)
    : [...pairs, [a, b]];

/** One remark under a picture, written with the red pen. */
export function Note({
  good,
  children,
}: {
  good?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      aria-live="polite"
      className={`mx-pen min-h-7 text-[20px] ${good ? "text-[var(--green)]" : "text-[var(--red)]"}`}
    >
      {children}
    </p>
  );
}
function Tool({
  onClick,
  children,
  on,
}: {
  onClick: () => void;
  children: React.ReactNode;
  on?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-semibold ${on ? "border-[var(--blue)] bg-[var(--blue-tint)] text-[var(--blue)]" : "border-[var(--line)] bg-white text-[var(--ink)]"}`}
    >
      {children}
    </button>
  );
}
const Under = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 pb-4 pt-1">
    {children}
  </div>
);
const all = (truth: Truth) => Object.keys(truth) as Flag[];

const RULES: [
  id: string,
  name: string,
  test: (a: number, b: number) => boolean,
  say: string,
][] = [
  [
    "empty",
    "a − b = 10",
    () => false,
    "No pair fits. This is the empty relation.",
  ],
  ["next", "b = a + 1", (a, b) => b === a + 1, "3 arrows of 16 possible ones."],
  ["less", "a ≤ b", (a, b) => a <= b, "10 arrows of 16 possible ones."],
  [
    "all",
    "|a − b| ≥ 0",
    () => true,
    "Every pair fits: 16 arrows. This is the universal relation.",
  ],
];
function Arrows() {
  const [id, setId] = useState("next");
  const [, , test, say] = RULES.find(([name]) => name === id)!;
  return (
    <>
      <RelationPicture
        items={names(4)}
        pairs={pairsWhere(4, (a, b) => test(a + 1, b + 1))}
      />
      <Under>
        <Choose
          label="Rule"
          options={RULES.map(([key, name]) => [key, name])}
          value={id}
          onChange={setId}
        />
        <Note good>{say}</Note>
      </Under>
    </>
  );
}

const loopsOf = (n: number) => pairsWhere(n, (a, b) => a === b);
const TASKS: Record<
  "loops" | "back" | "short",
  { flag: "r" | "s" | "t"; n: number; start: Pair[] }
> = {
  loops: {
    flag: "r",
    n: 4,
    start: [
      [0, 0],
      [2, 2],
      [0, 1],
      [1, 2],
      [3, 2],
    ],
  },
  back: {
    flag: "s",
    n: 4,
    start: [
      [0, 1],
      [1, 0],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 3],
      [2, 2],
    ],
  },
  short: {
    flag: "t",
    n: 4,
    start: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
};
/** A broken relation that the student repairs. */
function Repair({ task }: { task: keyof typeof TASKS }) {
  const { flag, n, start } = TASKS[task];
  const [pairs, setPairs] = useState(start);
  const [hint, setHint] = useState(false);
  const name = (i: number) => String(i + 1);
  const holes = missingLoops(n, pairs);
  const alone = oneWay(pairs);
  const chain = brokenChain(pairs);
  const good = flag === "r" ? !holes.length : flag === "s" ? !alone : !chain;
  const show: Show =
    !hint || good
      ? {}
      : flag === "r"
        ? { miss: holes }
        : flag === "s"
          ? { mark: [alone!], miss: [[alone![1], alone![0]]] }
          : {
              mark: [
                [chain![0], chain![1]],
                [chain![1], chain![2]],
              ],
              miss: [[chain![0], chain![2]]],
            };
  const empty = !pairs.length;
  return (
    <>
      <RelationPicture
        items={names(n)}
        pairs={pairs}
        show={show}
        onToggle={(a, b) => setPairs(flip(pairs, a, b))}
      />
      <Under>
        <Tool on={hint} onClick={() => setHint(!hint)}>
          <Lightbulb size={15} /> Show me one
        </Tool>
        <Tool onClick={() => setPairs(start)}>
          <RotateCcw size={15} /> Start again
        </Tool>
        <Note good={good}>
          {good
            ? empty
              ? "Without arrows nothing can break. True, but too easy!"
              : {
                  r: "Repaired: every element has its loop.",
                  s: "Repaired: every arrow has its way back.",
                  t: "Repaired: every chain has its short cut.",
                }[flag]
            : flag === "r"
              ? `Still missing: ${holes.map(([a]) => `(${name(a)}, ${name(a)})`).join(" and ")}`
              : flag === "s"
                ? `${name(alone![0])} → ${name(alone![1])} is still a one-way street.`
                : `${name(chain![0])} → ${name(chain![1])} → ${name(chain![2])} has no short cut yet.`}
        </Note>
      </Under>
    </>
  );
}

function Rooms() {
  const start: Pair[] = [...loopsOf(5), [0, 2], [1, 3]];
  const [pairs, setPairs] = useState(start);
  const [view, setView] = useState(false);
  const truth = { ...judge(5, pairs) };
  const good = truth.r && truth.s && truth.t;
  return (
    <>
      <RelationPicture
        items={names(5)}
        pairs={pairs}
        show={{ rooms: view && good }}
        onToggle={(a, b) => setPairs(flip(pairs, a, b))}
      />
      <Under>
        <Lamps truth={truth} settled={all(truth)} />
        <Tool
          onClick={() => {
            setPairs(start);
            setView(false);
          }}
        >
          <RotateCcw size={15} /> Start again
        </Tool>
        {good && (
          <Tool on={view} onClick={() => setView(!view)}>
            Move into the rooms
          </Tool>
        )}
        <Note good={good}>
          {good
            ? "An equivalence relation! Look at its rooms."
            : "Not yet. Which lamp is red, and why?"}
        </Note>
      </Under>
    </>
  );
}

function Remainder() {
  const [n, setN] = useState(3);
  const [split, setSplit] = useState(true);
  const pairs = useMemo(() => pairsWhere(12, (a, b) => (a - b) % n === 0), [n]);
  return (
    <>
      <RelationPicture
        items={names(12, 0)}
        pairs={pairs}
        show={{ rooms: split }}
        caption={`a R b when ${n} divides a − b`}
      />
      <Under>
        <Slide
          label="n"
          min={1}
          max={6}
          step={1}
          value={n}
          onChange={setN}
          shown={String(n)}
        />
        <Tool on={split} onClick={() => setSplit(!split)}>
          Rooms
        </Tool>
        <Note good>
          {n === 1
            ? "Every difference is a multiple of 1: one room for all."
            : `${n} rooms: ${Array.from({ length: n }, (_, i) => `[${i}]`).join(", ")}`}
        </Note>
      </Under>
    </>
  );
}

/** Two sets whose arrows can be moved. */
function Machine({ goal }: { goal: "function" | "one" | "onto" | "finite" }) {
  const [n, m, start] = {
    function: [3, 4, [0, 0, 2]],
    one: [4, 5, [0, 1, 1, 3]],
    onto: [4, 3, [0, 0, 1, 1]],
    finite: [3, 3, [0, 0, 2]],
  }[goal] as [number, number, number[]];
  const [images, setImages] = useState(start);
  const one = new Set(images).size === n;
  const onto = new Set(images).size === m;
  const twice = images.filter((b, i) => images.indexOf(b) !== i);
  const lonely = Array.from({ length: m }, (_, i) => i).filter(
    (b) => !images.includes(b),
  );
  const right = Array.from({ length: m }, (_, i) => "pqrstu"[i]);
  const show: Show =
    goal === "function"
      ? {}
      : goal === "one"
        ? { clash: [...new Set(twice)] }
        : goal === "onto"
          ? { lonely }
          : { clash: [...new Set(twice)], lonely };
  const range = right.filter((_, i) => images.includes(i));
  const text = {
    function: `Range = {${range.join(", ")}}, co-domain = {${right.join(", ")}}`,
    one: one
      ? "One-one: no two arrows meet."
      : "Two arrows meet. Move one of them.",
    onto: onto
      ? "Onto: nobody is left alone."
      : `Left alone: ${lonely.map((i) => right[i]).join(", ")}`,
    finite:
      one && onto
        ? "One-one, and so also onto."
        : `${twice.length ? "A double image" : ""} and somebody left alone: they always come together.`,
  }[goal];
  return (
    <>
      <p className="px-4 pt-3 text-[13px] text-[var(--soft)]">
        Tap an element of A, then its new image in B.
      </p>
      <MapPicture
        left={Array.from({ length: n }, (_, i) => String(i + 1))}
        right={right}
        arrows={images.map((b, i): Pair => [i, b])}
        names={goal === "finite" ? ["X", "X"] : ["A", "B"]}
        show={show}
        onSet={(a, b) => setImages(images.map((old, i) => (i === a ? b : old)))}
      />
      <Under>
        {goal !== "function" && (
          <Lamps truth={{ one, onto }} settled={["one", "onto"]} />
        )}
        <Tool onClick={() => setImages(start)}>
          <RotateCcw size={15} /> Start again
        </Tool>
        <Note
          good={
            goal === "function" ||
            (goal === "one" ? one : goal === "onto" ? onto : one && onto)
          }
        >
          {text}
        </Note>
      </Under>
    </>
  );
}

const plain = { domain: "R", codomain: "R" } as const;
const GRAPHS: [id: string, name: string, spec: GraphSpec, truth: Truth][] = [
  [
    "line",
    "2x",
    { ...plain, f: "2x", name: "2x", x: [-4, 4], y: [-5, 5] },
    { one: true, onto: true },
  ],
  [
    "square",
    "x²",
    { ...plain, f: "x^2", name: "x²", x: [-3.4, 3.4], y: [-3, 7] },
    { one: false, onto: false },
  ],
  [
    "cube",
    "x³",
    { ...plain, f: "x^3", name: "x³", x: [-2.4, 2.4], y: [-6, 6] },
    { one: true, onto: true },
  ],
  [
    "wave",
    "x³ − 3x",
    { ...plain, f: "x^3-3x", name: "x³ − 3x", x: [-3, 3], y: [-5, 5] },
    { one: false, onto: true },
  ],
  [
    "abs",
    "|x|",
    { ...plain, f: "|x|", name: "|x|", x: [-4.5, 4.5], y: [-3, 5] },
    { one: false, onto: false },
  ],
  [
    "stairs",
    "[x]",
    {
      ...plain,
      f: "floor(x)",
      name: "[x]",
      x: [-3.4, 3.9],
      y: [-3.4, 3.4],
      dots: JUMPS[0].dots,
    },
    { one: false, onto: false },
  ],
  [
    "power",
    "2ˣ",
    { ...plain, f: "2^x", name: "2ˣ", x: [-4, 3.2], y: [-3, 7] },
    { one: true, onto: false },
  ],
];
function Line() {
  const [id, setId] = useState("square");
  const [, , spec, truth] = GRAPHS.find(([name]) => name === id)!;
  return (
    <>
      <div className="px-3 pt-3">
        <Choose
          label="Function"
          options={GRAPHS.map(([key, name]) => [key, name])}
          value={id}
          onChange={setId}
        />
      </div>
      <GraphPicture key={id} spec={spec} show={{ level: 1 }} />
      <Under>
        <Lamps truth={truth} settled={["one", "onto"]} />
        <span className="text-[13px] text-[var(--soft)]">
          as f : <b>R</b> → <b>R</b>
        </span>
      </Under>
    </>
  );
}

type SetName = "R" | "H" | "Z" | "N";
type RuleName = "x^2" | "2x" | "x^3";
const SET_NAMES: [SetName, string][] = [
  ["R", "R"],
  ["H", "[0, ∞)"],
  ["Z", "Z"],
  ["N", "N"],
];
/** What happens to a rule when only its sets change. */
export function setsVerdict(rule: RuleName, from: SetName, to: SetName) {
  const whole = from === "N" || from === "Z";
  // Does every image belong to the co-domain?
  const zero = from !== "N";
  const minus = rule !== "x^2" && (from === "R" || from === "Z");
  const fits =
    to === "R" ||
    (to === "H" && !minus) ||
    (to === "Z" && whole) ||
    (to === "N" && whole && !zero);
  if (!fits)
    return {
      fits,
      one: false,
      onto: false,
      why:
        whole || to === "H"
          ? minus
            ? "Negative images are not in this co-domain. So it is not a function between these sets."
            : "The image 0 is not in N. So it is not a function between these sets."
          : "Images such as decimals are not in this co-domain. So it is not a function between these sets.",
    };
  const one = rule !== "x^2" || from === "N" || from === "H";
  const onto =
    !whole &&
    (to === "H" ? true : to === "R" && from === "R" && rule !== "x^2");
  const parts = [
    one ? "No two inputs share an image." : "2 and −2 share the image 4.",
    onto
      ? "Every element of the co-domain is reached."
      : whole
        ? rule === "2x"
          ? "The number 1 is not reached."
          : "The number 2 is not reached."
        : "Negative numbers are not reached.",
  ];
  return { fits, one, onto, why: parts.join(" ") };
}
function Sets() {
  const [rule, setRule] = useState<RuleName>("x^2");
  const [from, setFrom] = useState<SetName>("R");
  const [to, setTo] = useState<SetName>("R");
  const { fits, one, onto, why } = setsVerdict(rule, from, to);
  const high = rule === "2x" ? 8 : 9;
  const spec: GraphSpec = {
    f: rule,
    name: rule,
    domain: from === "H" ? "R" : from,
    codomain: to,
    x: from === "H" ? [0, 4] : from === "N" ? [-0.6, 4] : [-4, 4],
    y: [rule === "x^2" ? -4 : -high, high],
    floor: to === "H" ? 0 : to === "N" ? 1 : undefined,
  };
  return (
    <>
      <div className="grid grid-cols-1 gap-2 px-3 pt-3">
        {(
          [
            [
              "Rule",
              [
                ["x^2", "x²"],
                ["2x", "2x"],
                ["x^3", "x³"],
              ],
              rule,
              setRule,
            ],
            ["Domain", SET_NAMES, from, setFrom],
            ["Co-domain", SET_NAMES, to, setTo],
          ] as [string, [string, string][], string, (v: never) => void][]
        ).map(([label, options, value, change]) => (
          <div key={label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[13px] font-semibold text-[var(--soft)]">
              {label}
            </span>
            <Choose
              label={label}
              options={options}
              value={value}
              onChange={change as (v: string) => void}
            />
          </div>
        ))}
      </div>
      <GraphPicture spec={spec} show={{}} />
      <Under>
        {fits && <Lamps truth={{ one, onto }} settled={["one", "onto"]} />}
        <Note good={fits && one && onto}>
          {fits && one && onto ? `Bijective! ${why}` : why}
        </Note>
      </Under>
    </>
  );
}

function Proof() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const by = b < 0 ? `- ${-b}` : `+ ${b}`;
  const back = b < 0 ? `+ ${-b}` : `- ${b}`;
  const t = (what: string) =>
    a === 1 ? what : a === -1 ? `-${what}` : `${a}${what}`;
  const f = (what: string) => (b === 0 ? t(what) : `${t(what)} ${by}`);
  const inverse = b === 0 ? "y" : `y ${back}`;
  const x =
    a === 1 ? inverse : a === -1 ? `-(${inverse})` : `\\frac{${inverse}}{${a}}`;
  return (
    <>
      <GraphPicture
        spec={{
          ...plain,
          f: `(${a})x+(${b})`,
          name: "ax + b",
          x: [-5, 5],
          y: [-7, 7],
        }}
        show={{ level: 3 }}
      />
      <div className="grid grid-cols-1 gap-2 px-4 pb-4">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Slide
            label="a"
            min={-5}
            max={5}
            step={1}
            value={a}
            onChange={setA}
            shown={String(a).replace("-", "−")}
          />
          <Slide
            label="b"
            min={-6}
            max={6}
            step={1}
            value={b}
            onChange={setB}
            shown={String(b).replace("-", "−")}
          />
        </div>
        <Tex className="text-[var(--blue)]">{`f(x) = ${a === 0 ? b : f("x")}`}</Tex>
        {a === 0 ? (
          <Note>{`Now every x has the image ${b}. Not one-one, not onto. The proof needs a ≠ 0.`}</Note>
        ) : (
          <ol className="grid grid-cols-1 gap-1.5 text-[14.5px]">
            <li>
              <b>One-one.</b>{" "}
              <Say>{`Let $f(x_1) = f(x_2)$. Then $${f("x_1")} = ${f("x_2")}$, so ${a === 1 ? "" : `$${t("x_1")} = ${t("x_2")}$ and `}$x_1 = x_2$.`}</Say>
            </li>
            <li>
              <b>Onto.</b>{" "}
              <Say>{`Let $y \\in \\mathbf{R}$. Take $x = ${x}$. This is a real number, and $f(x) = ${a === 1 ? `(${x})` : a === -1 ? `-(${x})` : `${a} \\cdot ${x}`}${b === 0 ? "" : ` ${by}`} = y$.`}</Say>
            </li>
            <li>
              <b>So f is bijective.</b>
            </li>
          </ol>
        )}
      </div>
    </>
  );
}

const PAIRED: [
  id: string,
  name: string,
  test: (d: number) => boolean,
  say: string,
][] = [
  [
    "first",
    "R₁",
    (d) => d % 2 === 0,
    "Difference is a multiple of 2: two rooms.",
  ],
  [
    "second",
    "R₂",
    (d) => d % 3 === 0,
    "Difference is a multiple of 3: three rooms.",
  ],
  [
    "and",
    "R₁ ∩ R₂",
    (d) => d % 6 === 0,
    "In both: multiples of 6. Again an equivalence relation.",
  ],
  [
    "or",
    "R₁ ∪ R₂",
    (d) => d % 2 === 0 || d % 3 === 0,
    "1 → 3 comes from R₁, 3 → 6 comes from R₂. But 1 → 6 is in neither.",
  ],
];
function Both() {
  const [id, setId] = useState("first");
  const [, , test, say] = PAIRED.find(([name]) => name === id)!;
  const pairs = pairsWhere(7, (a, b) => test(Math.abs(a - b)));
  const truth = { ...judge(7, pairs) };
  return (
    <>
      <RelationPicture
        items={names(7)}
        pairs={pairs}
        show={
          id === "or"
            ? {
                mark: [
                  [0, 2],
                  [2, 5],
                ],
                miss: [[0, 5]],
              }
            : { rooms: true }
        }
      />
      <Under>
        <Choose
          label="Relation"
          options={PAIRED.map(([key, name]) => [key, name])}
          value={id}
          onChange={setId}
        />
        <Lamps truth={truth} settled={["r", "s", "t"]} />
        <Note good={truth.t}>{say}</Note>
      </Under>
    </>
  );
}

const KINDS = [
  ["any", "All relations"],
  ["r", "Reflexive"],
  ["s", "Symmetric"],
  ["rs", "Both"],
] as [string, string][];
function Count() {
  const [n, setN] = useState(3);
  const [kind, setKind] = useState("r");
  const [on, setOn] = useState<string[]>([]);
  const fixed = (a: number, b: number) => a === b && kind.includes("r");
  const lead = (a: number, b: number): [number, number] =>
    kind.includes("s") && a > b ? [b, a] : [a, b];
  const cells = pairsWhere(n, () => true);
  const free = new Set(
    cells.filter(([a, b]) => !fixed(a, b)).map(([a, b]) => lead(a, b).join()),
  ).size;
  const size = 200 / n;
  return (
    <>
      <svg
        viewBox="0 0 520 250"
        className="block w-full select-none"
        role="img"
        aria-label={`Table with ${n * n} squares, ${free} free switches`}
      >
        {cells.map(([a, b]) => {
          const locked = fixed(a, b);
          const key = lead(a, b).join();
          const lit = locked || on.includes(key);
          return (
            <g
              key={`${a}${b}`}
              transform={`translate(${160 + a * size} ${20 + (n - 1 - b) * size})`}
              onClick={() =>
                !locked &&
                setOn(
                  on.includes(key) ? on.filter((v) => v !== key) : [...on, key],
                )
              }
              className={locked ? undefined : "cursor-pointer"}
            >
              <rect
                width={size - 5}
                height={size - 5}
                rx="8"
                fill={locked ? "#c3cfe2" : lit ? "#2456d6" : "#fff"}
                stroke={locked ? "#7b8aa5" : "#2456d6"}
                strokeWidth="2"
              />
              <text
                x={size / 2 - 2.5}
                y={size / 2 + 3}
                textAnchor="middle"
                fontSize="15"
                fontFamily="KaTeX_Main, serif"
                fill={locked || !lit ? "#16233f" : "#fff"}
              >
                ({a + 1}, {b + 1})
              </text>
            </g>
          );
        })}
      </svg>
      <Under>
        <Choose
          label="Kind of relation"
          options={KINDS}
          value={kind}
          onChange={(next) => {
            setKind(next);
            setOn([]);
          }}
        />
        <Slide
          label="n"
          min={2}
          max={4}
          step={1}
          value={n}
          onChange={(next) => {
            setN(next);
            setOn([]);
          }}
          shown={String(n)}
        />
        <div className="w-full">
          <Tex>{`\\text{free switches: } ${free} \\quad \\Rightarrow \\quad 2^{${free}} = ${(2 ** free).toLocaleString("en-US").replaceAll(",", "{,}")} \\text{ relations}`}</Tex>
          <p className="mt-1 text-[13px] text-[var(--soft)]">
            {kind.includes("r")
              ? "Grey squares are fixed: the loops must be there. "
              : ""}
            {kind.includes("s")
              ? "A square and its mirror picture are switched together. "
              : ""}
            Tap a square.
          </p>
        </div>
      </Under>
    </>
  );
}

function Equal() {
  const [list, setList] = useState([-1, 0, 1, 2, 3]);
  const f = (v: number) => v * v - v;
  const g = (v: number) => 2 * Math.abs(v - 0.5) - 1;
  const same = list.every((v) => f(v) === g(v));
  return (
    <>
      <GraphPicture
        controls={false}
        spec={{
          f: "x^2-x",
          g: "2|x-0.5|-1",
          name: "f and g",
          domain: "list",
          list,
          codomain: "R",
          x: [-2, 4],
          y: [-1.5, 7],
        }}
      />
      <Under>
        <span className="text-[13px] font-semibold text-[var(--soft)]">
          A =
        </span>
        {[-1, 0, 1, 2, 3].map((v) => (
          <Tool
            key={v}
            on={list.includes(v)}
            onClick={() =>
              setList(
                list.includes(v)
                  ? list.filter((u) => u !== v)
                  : [...list, v].sort((p, q) => p - q),
              )
            }
          >
            {String(v).replace("-", "−")}
          </Tool>
        ))}
        <div className="w-full text-[14px]">
          <Say>{x`f (dots): $x^2 - x$, g (rings): $2|x - \frac{1}{2}| - 1$`}</Say>
        </div>
        <Note good={same && !!list.length}>
          {!list.length
            ? "Choose at least one element."
            : same
              ? "Equal: every ring sits on its dot."
              : "Not equal: at 3 we get f = 6, but g = 4."}
        </Note>
      </Under>
    </>
  );
}
const x = String.raw;

function Compose() {
  return (
    <Chain
      sets={[
        ["1", "2", "3"],
        ["p", "q", "r"],
        ["5", "6"],
      ]}
      f={[
        [0, 0],
        [1, 2],
        [2, 1],
      ]}
      g={[
        [0, 1],
        [1, 0],
        [2, 1],
      ]}
      show={{ stage: 2, trace: 0 }}
    />
  );
}

function Inverse() {
  const [images, setImages] = useState([0, 0, 1]);
  const [turned, setTurned] = useState(false);
  const right = ["p", "q", "r"];
  const good = new Set(images).size === 3;
  const twice = images.filter((b, i) => images.indexOf(b) !== i);
  const lonely = [0, 1, 2].filter((b) => !images.includes(b));
  return (
    <>
      {turned ? (
        <MapPicture
          left={right}
          right={["1", "2", "3"]}
          arrows={images.map((b, i): Pair => [b, i])}
          names={["B", "A"]}
          show={{
            mark: images.flatMap((b, i): Pair[] =>
              twice.includes(b) ? [[b, i]] : [],
            ),
          }}
        />
      ) : (
        <MapPicture
          left={["1", "2", "3"]}
          right={right}
          arrows={images.map((b, i): Pair => [i, b])}
          names={["A", "B"]}
          onSet={(a, b) =>
            setImages(images.map((old, i) => (i === a ? b : old)))
          }
        />
      )}
      <Under>
        <Tool on={turned} onClick={() => setTurned(!turned)}>
          <ArrowLeftRight size={15} /> Turn the arrows round
        </Tool>
        {!turned && (
          <span className="text-[13px] text-[var(--soft)]">
            Tap an element of A, then its new image.
          </span>
        )}
        <Note good={good}>
          {!turned
            ? good
              ? "Bijective. Turn the arrows round!"
              : "Not bijective. What happens on the way back?"
            : good
              ? "Exactly one arrow from each: this is the inverse of f."
              : `${twice.length ? `${right[twice[0]]} has more than one arrow` : ""}${lonely.length ? ` and ${right[lonely[0]]} has none` : ""}. Not a function!`}
        </Note>
      </Under>
    </>
  );
}

const LABS: Record<LabName, () => React.ReactNode> = {
  arrows: Arrows,
  loops: () => <Repair task="loops" />,
  back: () => <Repair task="back" />,
  short: () => <Repair task="short" />,
  rooms: Rooms,
  remainder: Remainder,
  function: () => <Machine goal="function" />,
  one: () => <Machine goal="one" />,
  onto: () => <Machine goal="onto" />,
  finite: () => <Machine goal="finite" />,
  line: Line,
  sets: Sets,
  proof: Proof,
  both: Both,
  count: Count,
  equal: Equal,
  chain: Compose,
  inverse: Inverse,
};
export function Lab({ name }: { name: LabName }) {
  const Inside = LABS[name];
  return <Inside />;
}
