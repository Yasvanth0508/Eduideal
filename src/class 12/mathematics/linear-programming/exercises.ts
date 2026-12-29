import {
  way,
  withDetails,
  type Exercise,
  type Line,
} from "../shared/exercises";
import * as picture from "./2d-frames/regions";
import * as models from "./3d-models/stories";
import { details121 } from "./detailed-solutions";
import { sheet121 } from "./formula-sheet";
import { patterns121 } from "./patterns";

const x = String.raw;
const corner = (...lines: Line[]) =>
  way(
    "Corner Point Method",
    "Draw the feasible region, find its corner points, and compare the values of $Z$ there.",
    ...lines,
  );
const moving = (...lines: Line[]) =>
  way(
    "Move the line Z",
    "All points with the same $Z$ lie on one line. Move this line parallel to itself, until it touches the region for the last time.",
    ...lines,
  );

const book: Exercise[] = [
  {
    id: "12.1",
    title: "Exercise 12.1",
    about: "Linear programming with graphs",
    sheet: sheet121,
    questions: [
      {
        n: 1,
        ask: x`Maximise $Z = 3x+4y$ subject to the constraints: $x+y \le 4$, $x \ge 0$, $y \ge 0$.`,
        topic: "Maximum",
        story: picture.region1,
        solid: models.roof1,
        ways: [
          corner(
            [
              "Draw the line x + y = 4",
              x`Two points are enough.
- $x = 0$ gives $y = 4$: point $(0,4)$
- $y = 0$ gives $x = 4$: point $(4,0)$`,
              4,
            ],
            [
              "Find the feasible region",
              x`Test the origin: $0+0 \le 4$ is true. So we take the side of the origin. With $x \ge 0$ and $y \ge 0$ we get the green triangle.`,
              8,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = 3x+4y$ |
|---|---|
| $(0,0)$ | $0$ |
| $(4,0)$ | $12$ |
| $(0,4)$ | $16$, the largest |`,
              12,
            ],
            [
              "Result",
              x`The region is closed. So the largest corner value is the maximum: $Z = 16$ at $(0,4)$.`,
              16,
            ],
          ),
          moving(
            [
              "Lines with the same Z",
              x`All points with $3x+4y = 4$ have $Z = 4$. For a larger $Z$ the line moves away from the origin, but its direction stays the same.`,
              4,
            ],
            [
              "Move it outwards",
              x`Up to $Z = 16$ the line still has points in common with the region.`,
              12,
            ],
            [
              "The last point",
              x`At $Z = 16$ only the corner $(0,4)$ is left. For a larger $Z$ the line has left the region.`,
              16,
            ],
          ),
        ],
        answer: x`Maximum $Z = 16$ at $(0,4)$`,
      },
      {
        n: 2,
        ask: x`Minimise $Z = -3x+4y$ subject to $x+2y \le 8$, $3x+2y \le 12$, $x \ge 0$, $y \ge 0$.`,
        topic: "Minimum",
        story: picture.region2,
        ways: [
          corner(
            [
              "Draw both lines",
              x`- $x+2y = 8$ goes through $(0,4)$ and $(8,0)$.
- $3x+2y = 12$ goes through $(0,6)$ and $(4,0)$.
The origin satisfies both rules. So we take the side of the origin twice.`,
              8,
            ],
            [
              "Where do the lines meet?",
              x`Subtract the first equation from the second one.
$$(3x+2y)-(x+2y) = 12-8$$
$$2x = 4\ \Rightarrow\ x = 2,\ y = 3$$
The corner point is $(2,3)$.`,
              6,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = -3x+4y$ |
|---|---|
| $(0,0)$ | $0$ |
| $(4,0)$ | $-12$, the smallest |
| $(2,3)$ | $6$ |
| $(0,4)$ | $16$ |`,
              0,
            ],
            [
              "Result",
              x`The region is closed. So the smallest corner value is the minimum: $Z = -12$ at $(4,0)$.`,
              -12,
            ],
          ),
        ],
        answer: x`Minimum $Z = -12$ at $(4,0)$`,
      },
      {
        n: 3,
        ask: x`Maximise $Z = 5x+3y$ subject to $3x+5y \le 15$, $5x+2y \le 10$, $x \ge 0$, $y \ge 0$.`,
        topic: "Maximum",
        story: picture.region3,
        ways: [
          corner(
            [
              "Draw both lines",
              x`- $3x+5y = 15$ goes through $(0,3)$ and $(5,0)$.
- $5x+2y = 10$ goes through $(0,5)$ and $(2,0)$.
The origin satisfies both rules.`,
              3,
            ],
            [
              "Where do the lines meet?",
              x`Multiply the first equation by 2 and the second one by 5. Then subtract.
$$25x+10y = 50$$
$$6x+10y = 30$$
$$19x = 20\ \Rightarrow\ x = \frac{20}{19}$$
$$2y = 10-\frac{100}{19} = \frac{90}{19}\ \Rightarrow\ y = \frac{45}{19}$$`,
              8,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = 5x+3y$ |
|---|---|
| $(0,0)$ | $0$ |
| $(2,0)$ | $10$ |
| $\left(\frac{20}{19},\frac{45}{19}\right)$ | $\frac{100+135}{19} = \frac{235}{19}$, the largest |
| $(0,3)$ | $9$ |`,
              10,
            ],
            [
              "Result",
              x`The region is closed. So the maximum is
$$Z = \frac{235}{19} \approx 12.37$$`,
              12.35,
            ],
          ),
        ],
        answer: x`Maximum $Z = \dfrac{235}{19}$ at $\left(\dfrac{20}{19},\dfrac{45}{19}\right)$`,
      },
      {
        n: 4,
        ask: x`Minimise $Z = 3x+5y$ such that $x+3y \ge 3$, $x+y \ge 2$, $x, y \ge 0$.`,
        topic: "Open region",
        story: picture.region4,
        ways: [
          corner(
            [
              "Draw both lines",
              x`- $x+3y = 3$ goes through $(0,1)$ and $(3,0)$.
- $x+y = 2$ goes through $(0,2)$ and $(2,0)$.
Test the origin: $0 \ge 3$ and $0 \ge 2$ are false. So we take the sides away from the origin. The region is open.`,
              13,
            ],
            [
              "Where do the lines meet?",
              x`$$(x+3y)-(x+y) = 3-2$$
$$2y = 1\ \Rightarrow\ y = \frac12,\ x = \frac32$$`,
              11,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = 3x+5y$ |
|---|---|
| $(3,0)$ | $9$ |
| $\left(\frac32,\frac12\right)$ | $\frac92+\frac52 = 7$, the smallest |
| $(0,2)$ | $10$ |`,
              9,
            ],
            [
              "Extra test for an open region",
              x`Draw $3x+5y < 7$. This half plane lies below the line $Z = 7$. It has no point in common with the region. So 7 is really the minimum.`,
              7,
            ],
          ),
        ],
        answer: x`Minimum $Z = 7$ at $\left(\dfrac32,\dfrac12\right)$`,
      },
      {
        n: 5,
        ask: x`Maximise $Z = 3x+2y$ subject to $x+2y \le 10$, $3x+y \le 15$, $x, y \ge 0$.`,
        topic: "Maximum",
        story: picture.region5,
        solid: models.roof5,
        ways: [
          corner(
            [
              "Draw both lines",
              x`- $x+2y = 10$ goes through $(0,5)$ and $(10,0)$.
- $3x+y = 15$ goes through $(0,15)$ and $(5,0)$.
The origin satisfies both rules.`,
              6,
            ],
            [
              "Where do the lines meet?",
              x`From the second line $y = 15-3x$. Put it into the first one.
$$x+2(15-3x) = 10$$
$$-5x = -20\ \Rightarrow\ x = 4,\ y = 3$$`,
              12,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = 3x+2y$ |
|---|---|
| $(0,0)$ | $0$ |
| $(5,0)$ | $15$ |
| $(4,3)$ | $18$, the largest |
| $(0,5)$ | $10$ |`,
              15,
            ],
            [
              "Result",
              x`The region is closed. So the maximum is $Z = 18$ at $(4,3)$.`,
              18,
            ],
          ),
          moving(
            [
              "Start inside the region",
              x`The line $3x+2y = 6$ cuts the region. All its points have $Z = 6$.`,
              6,
            ],
            [
              "Move it outwards",
              x`At $Z = 10$ it goes through $(0,5)$, at $Z = 15$ through $(5,0)$. There are still points of the region behind it.`,
              15,
            ],
            [
              "The last point",
              x`At $Z = 18$ the line only touches the corner $(4,3)$. So 18 is the maximum.`,
              18,
            ],
          ),
        ],
        answer: x`Maximum $Z = 18$ at $(4,3)$`,
      },
      {
        n: 6,
        ask: x`Minimise $Z = x+2y$ subject to $2x+y \ge 3$, $x+2y \ge 6$, $x, y \ge 0$. Show that the minimum of $Z$ occurs at more than two points.`,
        topic: "Many solutions",
        story: picture.region6,
        ways: [
          corner(
            [
              "Draw both lines",
              x`- $2x+y = 3$ goes through $(0,3)$ and $\left(\frac32,0\right)$.
- $x+2y = 6$ goes through $(0,3)$ and $(6,0)$.
The origin does not satisfy the rules. So the region lies on the far side, and it is open.`,
              11,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = x+2y$ |
|---|---|
| $(6,0)$ | $6$ |
| $(0,3)$ | $6$ |
Both values are equal. The smallest value is 6.`,
              8,
            ],
            [
              "Extra test for an open region",
              x`The half plane $x+2y < 6$ has no point in common with the region. So 6 is the minimum.`,
              5,
            ],
            [
              "More than two points",
              x`The line $Z = 6$ is the same as the boundary line $x+2y = 6$. So every point of the edge from $(6,0)$ to $(0,3)$ gives $Z = 6$, for example $(2,2)$ and $(4,1)$.`,
              6,
            ],
          ),
        ],
        answer: x`Minimum $Z = 6$ at all points of the line segment joining $(6,0)$ and $(0,3)$. These are more than two points. (Shown)`,
      },
      {
        n: 7,
        ask: x`Minimise and Maximise $Z = 5x+10y$ subject to $x+2y \le 120$, $x+y \ge 60$, $x-2y \ge 0$, $x, y \ge 0$.`,
        topic: "Both",
        story: picture.region7,
        solid: models.roof7,
        ways: [
          corner(
            [
              "Draw the three lines",
              x`- $x+2y = 120$ goes through $(0,60)$ and $(120,0)$. The origin side is right.
- $x+y = 60$ goes through $(0,60)$ and $(60,0)$. We need the far side.
- $x = 2y$ goes through $(0,0)$ and $(40,20)$. We need the side below it, where $x \ge 2y$.`,
              450,
            ],
            [
              "Where do the lines meet?",
              x`Put $x = 2y$ into the other two equations.
$$2y+y = 60\ \Rightarrow\ y = 20,\ x = 40$$
$$2y+2y = 120\ \Rightarrow\ y = 30,\ x = 60$$`,
              400,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = 5x+10y$ |
|---|---|
| $(60,0)$ | $300$, the smallest |
| $(120,0)$ | $600$, the largest |
| $(40,20)$ | $400$ |
| $(60,30)$ | $600$, the largest |`,
              300,
            ],
            [
              "Result",
              x`The region is closed. The minimum is 300 at $(60,0)$. The maximum 600 comes at two corners. So every point of the edge between them gives 600.`,
              600,
            ],
          ),
        ],
        answer: x`Minimum $Z = 300$ at $(60,0)$. Maximum $Z = 600$ at all points of the line segment joining $(120,0)$ and $(60,30)$.`,
      },
      {
        n: 8,
        ask: x`Minimise and Maximise $Z = x+2y$ subject to $x+2y \ge 100$, $2x-y \le 0$, $2x+y \le 200$; $x, y \ge 0$.`,
        topic: "Both",
        story: picture.region8,
        ways: [
          corner(
            [
              "Draw the three lines",
              x`- $x+2y = 100$ goes through $(0,50)$ and $(100,0)$. We need the far side.
- $2x-y = 0$, that is $y = 2x$. We need the side above it, where $y \ge 2x$.
- $2x+y = 200$ goes through $(0,200)$ and $(100,0)$. The origin side is right.`,
              250,
            ],
            [
              "Where do the lines meet?",
              x`Put $y = 2x$ into the other two equations.
$$x+4x = 100\ \Rightarrow\ x = 20,\ y = 40$$
$$2x+2x = 200\ \Rightarrow\ x = 50,\ y = 100$$`,
              200,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = x+2y$ |
|---|---|
| $(20,40)$ | $100$, the smallest |
| $(0,50)$ | $100$, the smallest |
| $(50,100)$ | $250$ |
| $(0,200)$ | $400$, the largest |`,
              100,
            ],
            [
              "Result",
              x`The region is closed. The minimum 100 comes at two corners, so it comes at every point of the edge between them. The maximum is 400 at $(0,200)$.`,
              400,
            ],
          ),
        ],
        answer: x`Minimum $Z = 100$ at all points of the line segment joining $(0,50)$ and $(20,40)$. Maximum $Z = 400$ at $(0,200)$.`,
      },
      {
        n: 9,
        ask: x`Maximise $Z = -x+2y$, subject to the constraints: $x \ge 3$, $x+y \ge 5$, $x+2y \ge 6$, $y \ge 0$.`,
        topic: "No maximum",
        story: picture.region9,
        ways: [
          corner(
            [
              "Draw the lines",
              x`- $x = 3$ is an upright line. We need its right side.
- $x+y = 5$ goes through $(0,5)$ and $(5,0)$. We need the far side.
- $x+2y = 6$ goes through $(0,3)$ and $(6,0)$. We need the far side.
The region is open.`,
              -4,
            ],
            [
              "Where do the lines meet?",
              x`$$x = 3,\ x+y = 5\ \Rightarrow\ (3,2)$$
$$x+y = 5,\ x+2y = 6\ \Rightarrow\ (4,1)$$`,
              -2,
            ],
            [
              "Corner points and Z",
              x`| Corner point | $Z = -x+2y$ |
|---|---|
| $(6,0)$ | $-6$ |
| $(4,1)$ | $-2$ |
| $(3,2)$ | $1$, the largest |`,
              1,
            ],
            [
              "Extra test for an open region",
              x`Look at $-x+2y > 1$. This half plane **has** points in common with the region, for example $(3,5)$ with $Z = 7$.
So 1 is not the maximum. $Z$ grows without end.`,
              7,
            ],
          ),
        ],
        answer: x`$Z$ has no maximum value.`,
      },
      {
        n: 10,
        ask: x`Maximise $Z = x+y$, subject to $x-y \le -1$, $-x+y \le 0$, $x, y \ge 0$.`,
        topic: "No region",
        story: picture.region10,
        ways: [
          corner(
            [
              "Read the first rule",
              x`$$x-y \le -1\ \Rightarrow\ y \ge x+1$$
We need the points on or above the line $y = x+1$.`,
              3,
            ],
            [
              "Read the second rule",
              x`$$-x+y \le 0\ \Rightarrow\ y \le x$$
We need the points on or below the line $y = x$.`,
              5,
            ],
            [
              "Is there a common part?",
              x`Both lines have the slope 1, so they are parallel. $y$ would have to be at least $x+1$ and at most $x$ at the same time. This is impossible.
There is no feasible region. So there is no maximum.`,
              7,
            ],
          ),
        ],
        answer: x`There is no feasible region, so $Z$ has no maximum value.`,
      },
    ],
  },
];
export const programmingExercises: Exercise[] = [
  { ...withDetails(book[0], details121), patterns: patterns121 },
];
