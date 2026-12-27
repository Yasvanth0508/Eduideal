import { blackboard } from "../../shared/blackboard";

const below: string[][] = [
  ["l", "m", "n"],
  ["a", "b", "c"],
];
const row = (s: string) => [`f${s}(x)`, `g${s}(x)`, `h${s}(x)`];
const work = (s: string): [string, string][] => [
  [`f${s} · (mc − nb)`, `f${s}(mc − nb)`],
  [`− g${s} · (lc − na)`, `−g${s}(lc − na)`],
  [`h${s} · (lb − ma)`, `h${s}(lb − ma)`],
  [s ? "All parts together" : "Sum of the three parts", s ? "y′" : "y"],
];
/** Only the first row changes when we take the derivative. */
export const determinant21 = blackboard({
  title: "Only the first row depends on x",
  kid: 4,
  start:
    "The numbers l, m, n, a, b, c are fixed. Only f, g and h change with x.",
  stages: [
    {
      kind: "expand",
      m: [row(""), ...below],
      name: "y",
      along: ["row", 0],
      work: work(""),
    },
    {
      kind: "expand",
      m: [row("′"), ...below],
      name: "y′",
      along: ["row", 0],
      work: work("′"),
    },
  ],
  end: "In every part only f, g or h was changed to f′, g′ or h′. So only the first row changes.",
});
