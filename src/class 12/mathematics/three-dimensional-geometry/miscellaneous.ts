import { way, type Exercise } from "../shared/exercises";
import * as picture from "./2d-frames/lines";
import * as models from "./3d-models/stories";
import { sheetMisc } from "./formula-sheet";

const x = String.raw;

export const miscellaneous11: Exercise = {
  id: "miscellaneous",
  title: "Miscellaneous Exercise",
  about: "Mixed questions of chapter 11",
  sheet: sheetMisc,
  questions: [
    {
      n: 1,
      ask: x`Find the angle between the lines whose direction ratios are $a,\ b,\ c$ and $b-c,\ c-a,\ a-b$.`,
      topic: "Angle",
      story: picture.angleM1,
      ways: [
        way(
          "Sum of products",
          "Multiply the numbers in pairs and add them.",
          ["Write the sum", x`$$a(b-c)+b(c-a)+c(a-b)$$`, 0],
          [
            "Open the brackets",
            x`$$= ab-ac+bc-ab+ca-bc$$
Each product comes once with plus and once with minus.
$$= 0$$`,
            0.5,
          ],
          [
            "Read the angle",
            x`$$\cos\theta = 0\ \Rightarrow\ \theta = 90^\circ$$
This is true for all numbers $a, b, c$. The picture shows one example.`,
            1,
          ],
        ),
      ],
      answer: x`$\theta = 90^\circ$`,
    },
    {
      n: 2,
      ask: x`Find the equation of a line parallel to $x$-axis and passing through the origin.`,
      topic: "Equation of a line",
      story: picture.runAxis,
      ways: [
        way(
          "Point and direction",
          "The point is the origin. The direction is the direction of the $x$-axis.",
          [
            "Point and direction",
            x`The line goes through $(0,0,0)$. The $x$-axis has the direction ratios
$$1,\ 0,\ 0$$`,
            0,
          ],
          [
            "Write the equation",
            x`$$\frac{x-0}{1} = \frac{y-0}{0} = \frac{z-0}{0}$$
$$\frac{x}{1} = \frac{y}{0} = \frac{z}{0}$$
A zero below the line only means that $y$ and $z$ do not change. In vector form: $\vec r = \lambda\hat i$.`,
            2,
          ],
        ),
      ],
      answer: x`$\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$, that is $\vec r = \lambda\hat i$ (the $x$-axis itself)`,
    },
    {
      n: 3,
      ask: x`If the lines $\dfrac{x-1}{-3} = \dfrac{y-2}{2k} = \dfrac{z-3}{2}$ and $\dfrac{x-1}{3k} = \dfrac{y-1}{1} = \dfrac{z-6}{-5}$ are perpendicular, find the value of $k$.`,
      topic: "Find k",
      story: picture.searchK,
      ways: [
        way(
          "Condition for a right angle",
          "For perpendicular lines the sum of the products of the direction ratios is zero.",
          [
            "Read the direction ratios",
            x`$$-3,\ 2k,\ 2\quad\text{and}\quad 3k,\ 1,\ -5$$`,
            -3.5,
          ],
          [
            "Write the condition",
            x`$$(-3)(3k)+(2k)(1)+(2)(-5) = 0$$
$$-9k+2k-10 = 0$$`,
            -2.5,
          ],
          [
            "Solve",
            x`$$-7k = 10$$
$$k = -\frac{10}{7}$$`,
            -1.42,
          ],
        ),
      ],
      answer: x`$k = -\dfrac{10}{7}$`,
    },
    {
      n: 4,
      ask: x`Find the shortest distance between lines $\vec r = 6\hat i+2\hat j+2\hat k+\lambda(\hat i-2\hat j+2\hat k)$ and $\vec r = -4\hat i-\hat k+\mu(3\hat i-2\hat j-2\hat k)$.`,
      topic: "Shortest distance",
      story: picture.gapM4,
      solid: models.gapM4,
      ways: [
        way(
          "Formula",
          "Read $\\vec a_1, \\vec b_1, \\vec a_2, \\vec b_2$ from the two lines and use the formula for skew lines.",
          [
            "Read the vectors",
            x`$$\vec b_1 = \hat i-2\hat j+2\hat k,\quad \vec b_2 = 3\hat i-2\hat j-2\hat k$$
$$\vec a_2-\vec a_1$$
$$= (-4-6)\hat i+(0-2)\hat j+(-1-2)\hat k$$
$$= -10\hat i-2\hat j-3\hat k$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 1 & -2 & 2\\ 3 & -2 & -2\end{vmatrix}$$
$$= 8\hat i+8\hat j+4\hat k$$
$$|\vec b_1\times\vec b_2| = \sqrt{64+64+16} = \sqrt{144} = 12$$`,
            0.4,
          ],
          [
            "Dot product",
            x`$$8(-10)+8(-2)+4(-3)$$
$$= -80-16-12 = -108$$`,
            0.7,
          ],
          [
            "Use the formula",
            x`$$d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|$$
$$= \left|\frac{-108}{12}\right| = 9$$`,
            1,
          ],
        ),
      ],
      answer: x`Shortest distance $= 9$ units`,
    },
    {
      n: 5,
      ask: x`Find the vector equation of the line passing through the point $(1,2,-4)$ and perpendicular to the two lines: $\dfrac{x-8}{3} = \dfrac{y+19}{-16} = \dfrac{z-10}{7}$ and $\dfrac{x-15}{3} = \dfrac{y-29}{8} = \dfrac{z-5}{-5}$.`,
      topic: "Right angle to both",
      story: picture.bothPerpendicular,
      ways: [
        way(
          "Cross product",
          "The cross product of two directions is at right angles to both of them.",
          [
            "Read the directions",
            x`$$\vec b_1 = 3\hat i-16\hat j+7\hat k$$
$$\vec b_2 = 3\hat i+8\hat j-5\hat k$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 3 & -16 & 7\\ 3 & 8 & -5\end{vmatrix}$$
$$= (80-56)\hat i+(15+21)\hat j$$
$$+\ (24+48)\hat k$$
$$= 24\hat i+36\hat j+72\hat k$$`,
            0.4,
          ],
          [
            "Make it simple",
            x`Only the direction matters. Divide by 12.
$$\vec b = 2\hat i+3\hat j+6\hat k$$`,
            0.7,
          ],
          [
            "Write the line",
            x`$$\vec r = (\hat i+2\hat j-4\hat k)+\lambda(2\hat i+3\hat j+6\hat k)$$`,
            1,
          ],
        ),
        way(
          "Two equations",
          "Let the direction ratios be $a, b, c$. Each right angle gives one equation.",
          [
            "Write the conditions",
            x`$$3a-16b+7c = 0$$
$$3a+8b-5c = 0$$`,
            0,
          ],
          [
            "Subtract",
            x`$$-24b+12c = 0\ \Rightarrow\ c = 2b$$
Put it into the second equation.
$$3a+8b-10b = 0\ \Rightarrow\ a = \frac{2b}{3}$$`,
            0.5,
          ],
          [
            "Choose b = 3",
            x`$$a = 2,\quad b = 3,\quad c = 6$$
$$\vec r = (\hat i+2\hat j-4\hat k)+\lambda(2\hat i+3\hat j+6\hat k)$$`,
            1,
          ],
        ),
      ],
      answer: x`$\vec r = \hat i+2\hat j-4\hat k+\lambda(2\hat i+3\hat j+6\hat k)$`,
    },
  ],
};
