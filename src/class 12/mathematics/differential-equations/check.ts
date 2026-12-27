import type { Line, Way } from "../shared/exercises";
import { detail, solve } from "../shared/exercises";
import { lines, type Pair, type Step } from "./ways";

/** Shows that a function is a solution: derivative first, then compare. */
export function check({
  equation,
  derive,
  left,
  right,
  used = [],
  letters = [],
  extra = [],
}: {
  /** The differential equation. */
  equation: string;
  /** Derivatives, one after the other. */
  derive: Step[];
  /** Both sides with the derivatives put in. */
  left: string;
  right: string;
  used?: Pair[];
  letters?: Pair[];
  extra?: Step[];
}): Way {
  return solve(
    "Put it into the equation",
    "Find the derivatives. Then compare both sides.",
    [
      ["Derivatives", derive.map(([, text]) => text).join("\n")],
      ["Left side", lines(left)],
      [
        "Compare",
        `${lines(right)}\nBoth sides are equal. So it is a solution.`,
      ],
    ],
    detail(
      [
        [
          "y = f(x)",
          "The function belongs to the equation, if both sides are equal for every x.",
        ],
        ...used,
      ],
      [
        ["y'", "first derivative: the slope"],
        ["y''", "second derivative: the slope of the slope"],
        ...letters,
      ],
      [
        "What do we have to show?",
        `Put the function and its derivatives into the equation. Then both sides must be equal:\n${lines(equation)}`,
      ],
      ...derive,
      ["Left side of the equation", lines(left)],
      ["Right side of the equation", lines(right)],
      ...(extra as Line[]),
      [
        "Compare",
        "Both sides are equal at every place. So the function is a solution.",
      ],
    ),
  );
}
