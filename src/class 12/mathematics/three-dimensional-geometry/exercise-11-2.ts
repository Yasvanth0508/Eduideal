import { way, type Exercise } from "../shared/exercises";
import * as picture from "./2d-frames/lines";
import * as models from "./3d-models/stories";
import { sheet112 } from "./formula-sheet";

const x = String.raw;
const PRODUCT =
  "Multiply the numbers in pairs and add them. If the sum is zero, the lines are perpendicular.";
const COSINE =
  "The angle depends only on the directions. Put both directions into the formula for $\\cos\\theta$.";
const GAP =
  "Read $\\vec a_1, \\vec b_1, \\vec a_2, \\vec b_2$ from the two lines and use the formula for skew lines.";
const RULE = x`$$d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|$$`;

export const exercise112: Exercise = {
  id: "11.2",
  title: "Exercise 11.2",
  about: "Lines in space, angles and shortest distance",
  sheet: sheet112,
  questions: [
    {
      n: 1,
      ask: x`Show that the three lines with direction cosines $\dfrac{12}{13},\dfrac{-3}{13},\dfrac{-4}{13}$; $\dfrac{4}{13},\dfrac{12}{13},\dfrac{3}{13}$; $\dfrac{3}{13},\dfrac{-4}{13},\dfrac{12}{13}$ are mutually perpendicular.`,
      topic: "Right angles",
      story: picture.perpendicularThree,
      ways: [
        way(
          "Sum of products",
          PRODUCT,
          [
            "The test",
            x`Two lines are perpendicular if
$$l_1l_2+m_1m_2+n_1n_2 = 0$$
“Mutually” means: test each of the three pairs.`,
            0,
          ],
          [
            "Line 1 and line 2",
            x`$$\frac{12\cdot 4+(-3)\cdot 12+(-4)\cdot 3}{169}$$
$$= \frac{48-36-12}{169} = 0$$`,
            0,
          ],
          [
            "Line 2 and line 3",
            x`$$\frac{4\cdot 3+12\cdot(-4)+3\cdot 12}{169}$$
$$= \frac{12-48+36}{169} = 0$$`,
            0.5,
          ],
          [
            "Line 3 and line 1",
            x`$$\frac{3\cdot 12+(-4)\cdot(-3)+12\cdot(-4)}{169}$$
$$= \frac{36+12-48}{169} = 0$$
All three sums are zero.`,
            1,
          ],
        ),
      ],
      answer: "The three lines are mutually perpendicular. (Proved)",
    },
    {
      n: 2,
      ask: x`Show that the line through the points $(1,-1,2),\ (3,4,-2)$ is perpendicular to the line through the points $(0,3,2)$ and $(3,5,6)$.`,
      topic: "Right angle",
      story: picture.perpendicularPair,
      ways: [
        way(
          "Sum of products",
          PRODUCT,
          [
            "Direction ratios of the first line",
            x`$$3-1,\ 4-(-1),\ -2-2$$
$$= 2,\ 5,\ -4$$`,
            0,
          ],
          [
            "Direction ratios of the second line",
            x`$$3-0,\ 5-3,\ 6-2$$
$$= 3,\ 2,\ 4$$`,
            0.5,
          ],
          [
            "Test",
            x`$$a_1a_2+b_1b_2+c_1c_2$$
$$= 2\cdot 3+5\cdot 2+(-4)\cdot 4$$
$$= 6+10-16 = 0$$`,
            1,
          ],
        ),
      ],
      answer: "The two lines are perpendicular. (Proved)",
    },
    {
      n: 3,
      ask: x`Show that the line through the points $(4,7,8),\ (2,3,4)$ is parallel to the line through the points $(-1,-2,1),\ (1,2,5)$.`,
      topic: "Parallel",
      story: picture.parallelPair,
      ways: [
        way(
          "Compare the ratios",
          "Parallel lines have proportional direction ratios.",
          [
            "Direction ratios of the first line",
            x`$$2-4,\ 3-7,\ 4-8$$
$$= -2,\ -4,\ -4$$`,
            0,
          ],
          [
            "Direction ratios of the second line",
            x`$$1+1,\ 2+2,\ 5-1$$
$$= 2,\ 4,\ 4$$`,
            0.5,
          ],
          [
            "Compare",
            x`$$\frac{-2}{2} = \frac{-4}{4} = \frac{-4}{4} = -1$$
The ratios are equal. So the lines are parallel.`,
            1,
          ],
        ),
      ],
      answer: "The two lines are parallel. (Proved)",
    },
    {
      n: 4,
      ask: x`Find the equation of the line which passes through the point $(1,2,3)$ and is parallel to the vector $3\hat i+2\hat j-2\hat k$.`,
      topic: "Equation of a line",
      story: picture.run4,
      solid: models.run4,
      ways: [
        way(
          "Point and direction",
          "A line needs one point $\\vec a$ and one direction $\\vec b$.",
          [
            "Read a and b",
            x`$$\vec a = \hat i+2\hat j+3\hat k$$
$$\vec b = 3\hat i+2\hat j-2\hat k$$`,
            0,
          ],
          [
            "Put them into the equation",
            x`$$\vec r = \vec a+\lambda\vec b$$
$$\vec r = (\hat i+2\hat j+3\hat k)+\lambda(3\hat i+2\hat j-2\hat k)$$`,
            1,
          ],
          [
            "What λ does",
            x`$\lambda = 0$ gives the point $A(1,2,3)$. $\lambda = 1$ gives $(4,4,1)$. Each real number $\lambda$ gives one point of the line.`,
            1.5,
          ],
        ),
      ],
      answer: x`$\vec r = \hat i+2\hat j+3\hat k+\lambda(3\hat i+2\hat j-2\hat k)$`,
    },
    {
      n: 5,
      ask: x`Find the equation of the line in vector and in cartesian form that passes through the point with position vector $2\hat i-\hat j+4\hat k$ and is in the direction $\hat i+2\hat j-\hat k$.`,
      topic: "Two forms",
      story: picture.run5,
      solid: models.run5,
      ways: [
        way(
          "Point and direction",
          "First write the vector form. Then read $x, y, z$ and remove $\\lambda$.",
          [
            "Vector form",
            x`$$\vec a = 2\hat i-\hat j+4\hat k,\qquad \vec b = \hat i+2\hat j-\hat k$$
$$\vec r = (2\hat i-\hat j+4\hat k)+\lambda(\hat i+2\hat j-\hat k)$$`,
            0,
          ],
          [
            "Write x, y and z",
            x`$$x = 2+\lambda$$
$$y = -1+2\lambda$$
$$z = 4-\lambda$$`,
            1,
          ],
          [
            "Remove λ",
            x`Solve each line for $\lambda$ and put them equal.
$$\frac{x-2}{1} = \frac{y+1}{2} = \frac{z-4}{-1}$$`,
            2,
          ],
        ),
      ],
      answer: x`$\vec r = 2\hat i-\hat j+4\hat k+\lambda(\hat i+2\hat j-\hat k)$ and $\dfrac{x-2}{1} = \dfrac{y+1}{2} = \dfrac{z-4}{-1}$`,
    },
    {
      n: 6,
      ask: x`Find the cartesian equation of the line which passes through the point $(-2,4,-5)$ and parallel to the line given by $\dfrac{x+3}{3} = \dfrac{y-4}{5} = \dfrac{z+8}{6}$.`,
      topic: "Parallel line",
      story: picture.run6,
      ways: [
        way(
          "Same direction",
          "Parallel lines have the same direction ratios. Only the point is new.",
          [
            "Read the direction",
            x`The numbers below the lines are the direction ratios.
$$3,\ 5,\ 6$$`,
            0,
          ],
          [
            "Use the new point",
            x`$$\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}$$
Put $(x_1,y_1,z_1) = (-2,4,-5)$.
$$\frac{x+2}{3} = \frac{y-4}{5} = \frac{z+5}{6}$$`,
            1,
          ],
        ),
      ],
      answer: x`$\dfrac{x+2}{3} = \dfrac{y-4}{5} = \dfrac{z+5}{6}$`,
    },
    {
      n: 7,
      ask: x`The cartesian equation of a line is $\dfrac{x-5}{3} = \dfrac{y+4}{7} = \dfrac{z-6}{2}$. Write its vector form.`,
      topic: "Vector form",
      story: picture.run7,
      ways: [
        way(
          "Read point and direction",
          "The point stands above the line, with the opposite sign. The direction stands below the line.",
          [
            "Read the point",
            x`Compare with $\dfrac{x-x_1}{a}$. For $y+4$ we have $y_1 = -4$.
$$\vec a = 5\hat i-4\hat j+6\hat k$$`,
            0,
          ],
          ["Read the direction", x`$$\vec b = 3\hat i+7\hat j+2\hat k$$`, 1],
          [
            "Write the vector form",
            x`$$\vec r = \vec a+\lambda\vec b$$
$$= (5\hat i-4\hat j+6\hat k)+\lambda(3\hat i+7\hat j+2\hat k)$$`,
            1.2,
          ],
        ),
      ],
      answer: x`$\vec r = (5\hat i-4\hat j+6\hat k)+\lambda(3\hat i+7\hat j+2\hat k)$`,
    },
    {
      n: 8,
      ask: "Find the angle between the following pairs of lines:",
      topic: "Angle",
      parts: [
        {
          label: "(i)",
          ask: x`$\vec r = 2\hat i-5\hat j+\hat k+\lambda(3\hat i+2\hat j+6\hat k)$ and $\vec r = 7\hat i-6\hat k+\mu(\hat i+2\hat j+2\hat k)$`,
          story: picture.angle8a,
          solid: models.angle8a,
          ways: [
            way(
              "Formula for cos θ",
              COSINE,
              [
                "Read the directions",
                x`$$\vec b_1 = 3\hat i+2\hat j+6\hat k$$
$$\vec b_2 = \hat i+2\hat j+2\hat k$$`,
                0,
              ],
              [
                "Dot product",
                x`$$\vec b_1\cdot\vec b_2 = 3\cdot 1+2\cdot 2+6\cdot 2$$
$$= 3+4+12 = 19$$`,
                0.4,
              ],
              [
                "Lengths",
                x`$$|\vec b_1| = \sqrt{9+4+36} = 7$$
$$|\vec b_2| = \sqrt{1+4+4} = 3$$`,
                0.7,
              ],
              [
                "Find the angle",
                x`$$\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1||\vec b_2|}\right| = \frac{19}{7\times 3} = \frac{19}{21}$$
$$\theta = \cos^{-1}\left(\frac{19}{21}\right) \approx 25.2^\circ$$`,
                1,
              ],
            ),
          ],
          answer: x`$\theta = \cos^{-1}\left(\dfrac{19}{21}\right)$`,
        },
        {
          label: "(ii)",
          ask: x`$\vec r = 3\hat i+\hat j-2\hat k+\lambda(\hat i-\hat j-2\hat k)$ and $\vec r = 2\hat i-\hat j-56\hat k+\mu(3\hat i-5\hat j-4\hat k)$`,
          story: picture.angle8b,
          ways: [
            way(
              "Formula for cos θ",
              COSINE,
              [
                "Read the directions",
                x`$$\vec b_1 = \hat i-\hat j-2\hat k$$
$$\vec b_2 = 3\hat i-5\hat j-4\hat k$$`,
                0,
              ],
              ["Dot product", x`$$\vec b_1\cdot\vec b_2 = 3+5+8 = 16$$`, 0.4],
              [
                "Lengths",
                x`$$|\vec b_1| = \sqrt{1+1+4} = \sqrt6$$
$$|\vec b_2| = \sqrt{9+25+16} = \sqrt{50} = 5\sqrt2$$`,
                0.7,
              ],
              [
                "Find the angle",
                x`$$\cos\theta = \frac{16}{\sqrt6\cdot 5\sqrt2} = \frac{16}{5\sqrt{12}}$$
$$= \frac{16}{10\sqrt3} = \frac{8}{5\sqrt3}$$
$$\theta = \cos^{-1}\left(\frac{8}{5\sqrt3}\right) \approx 22.5^\circ$$`,
                1,
              ],
            ),
          ],
          answer: x`$\theta = \cos^{-1}\left(\dfrac{8}{5\sqrt3}\right)$`,
        },
      ],
    },
    {
      n: 9,
      ask: "Find the angle between the following pair of lines:",
      topic: "Angle",
      parts: [
        {
          label: "(i)",
          ask: x`$\dfrac{x-2}{2} = \dfrac{y-1}{5} = \dfrac{z+3}{-3}$ and $\dfrac{x+2}{-1} = \dfrac{y-4}{8} = \dfrac{z-5}{4}$`,
          story: picture.angle9a,
          ways: [
            way(
              "Formula for cos θ",
              COSINE,
              [
                "Read the direction ratios",
                x`They stand below the lines.
$$2,\ 5,\ -3\quad\text{and}\quad -1,\ 8,\ 4$$`,
                0,
              ],
              [
                "Sum of products",
                x`$$2(-1)+5(8)+(-3)(4)$$
$$= -2+40-12 = 26$$`,
                0.4,
              ],
              [
                "Lengths",
                x`$$\sqrt{4+25+9} = \sqrt{38}$$
$$\sqrt{1+64+16} = \sqrt{81} = 9$$`,
                0.7,
              ],
              [
                "Find the angle",
                x`$$\cos\theta = \frac{26}{9\sqrt{38}}$$
$$\theta = \cos^{-1}\left(\frac{26}{9\sqrt{38}}\right) \approx 62.1^\circ$$`,
                1,
              ],
            ),
          ],
          answer: x`$\theta = \cos^{-1}\left(\dfrac{26}{9\sqrt{38}}\right)$`,
        },
        {
          label: "(ii)",
          ask: x`$\dfrac{x}{2} = \dfrac{y}{2} = \dfrac{z}{1}$ and $\dfrac{x-5}{4} = \dfrac{y-2}{1} = \dfrac{z-3}{8}$`,
          story: picture.angle9b,
          ways: [
            way(
              "Formula for cos θ",
              COSINE,
              [
                "Read the direction ratios",
                x`$$2,\ 2,\ 1\quad\text{and}\quad 4,\ 1,\ 8$$`,
                0,
              ],
              ["Sum of products", x`$$2\cdot 4+2\cdot 1+1\cdot 8 = 18$$`, 0.4],
              [
                "Lengths",
                x`$$\sqrt{4+4+1} = 3$$
$$\sqrt{16+1+64} = \sqrt{81} = 9$$`,
                0.7,
              ],
              [
                "Find the angle",
                x`$$\cos\theta = \frac{18}{3\times 9} = \frac23$$
$$\theta = \cos^{-1}\left(\frac23\right) \approx 48.2^\circ$$`,
                1,
              ],
            ),
          ],
          answer: x`$\theta = \cos^{-1}\left(\dfrac23\right)$`,
        },
      ],
    },
    {
      n: 10,
      ask: x`Find the values of $p$ so that the lines $\dfrac{1-x}{3} = \dfrac{7y-14}{2p} = \dfrac{z-3}{2}$ and $\dfrac{7-7x}{3p} = \dfrac{y-5}{1} = \dfrac{6-z}{5}$ are at right angles.`,
      topic: "Find p",
      story: picture.searchP,
      solid: models.searchP,
      ways: [
        way(
          "Standard form first",
          "Above the lines there must be $x-x_1,\\ y-y_1,\\ z-z_1$ without any number before the letter. Only then you can read the ratios.",
          [
            "First line",
            x`$$\frac{1-x}{3} = \frac{x-1}{-3},\qquad \frac{7y-14}{2p} = \frac{y-2}{\frac{2p}{7}}$$
Direction ratios: $-3,\ \dfrac{2p}{7},\ 2$`,
            2,
          ],
          [
            "Second line",
            x`$$\frac{7-7x}{3p} = \frac{x-1}{-\frac{3p}{7}},\qquad \frac{6-z}{5} = \frac{z-6}{-5}$$
Direction ratios: $-\dfrac{3p}{7},\ 1,\ -5$`,
            4,
          ],
          [
            "Condition for a right angle",
            x`$$(-3)\left(-\frac{3p}{7}\right)+\frac{2p}{7}\cdot 1+2(-5) = 0$$
$$\frac{9p}{7}+\frac{2p}{7} = 10$$`,
            5.5,
          ],
          [
            "Solve",
            x`$$\frac{11p}{7} = 10$$
$$p = \frac{70}{11}$$`,
            6.36,
          ],
        ),
      ],
      answer: x`$p = \dfrac{70}{11}$`,
    },
    {
      n: 11,
      ask: x`Show that the lines $\dfrac{x-5}{7} = \dfrac{y+2}{-5} = \dfrac{z}{1}$ and $\dfrac{x}{1} = \dfrac{y}{2} = \dfrac{z}{3}$ are perpendicular to each other.`,
      topic: "Right angle",
      story: picture.angle11,
      ways: [
        way(
          "Sum of products",
          PRODUCT,
          [
            "Read the direction ratios",
            x`$$7,\ -5,\ 1\quad\text{and}\quad 1,\ 2,\ 3$$`,
            0,
          ],
          [
            "Test",
            x`$$7\cdot 1+(-5)\cdot 2+1\cdot 3$$
$$= 7-10+3 = 0$$
So the lines are perpendicular.`,
            1,
          ],
        ),
      ],
      answer: "The lines are perpendicular to each other. (Proved)",
    },
    {
      n: 12,
      ask: x`Find the shortest distance between the lines $\vec r = (\hat i+2\hat j+\hat k)+\lambda(\hat i-\hat j+\hat k)$ and $\vec r = 2\hat i-\hat j-\hat k+\mu(2\hat i+\hat j+2\hat k)$`,
      topic: "Shortest distance",
      story: picture.gap12,
      solid: models.gap12,
      ways: [
        way(
          "Formula",
          GAP,
          [
            "Read the vectors",
            x`$$\vec a_1 = \hat i+2\hat j+\hat k,\quad \vec b_1 = \hat i-\hat j+\hat k$$
$$\vec a_2 = 2\hat i-\hat j-\hat k,\quad \vec b_2 = 2\hat i+\hat j+2\hat k$$
$$\vec a_2-\vec a_1 = \hat i-3\hat j-2\hat k$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 1 & -1 & 1\\ 2 & 1 & 2\end{vmatrix}$$
$$= -3\hat i+0\hat j+3\hat k$$
$$|\vec b_1\times\vec b_2| = \sqrt{9+0+9} = 3\sqrt2$$`,
            0.4,
          ],
          [
            "Dot product",
            x`$$(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)$$
$$= (-3)(1)+0(-3)+3(-2) = -9$$`,
            0.7,
          ],
          [
            "Use the formula",
            x`${RULE}
$$= \left|\frac{-9}{3\sqrt2}\right| = \frac{3}{\sqrt2} = \frac{3\sqrt2}{2}$$`,
            1,
          ],
        ),
        way(
          "Find both end points",
          "The shortest way meets both lines at right angles. This gives two equations for $\\lambda$ and $\\mu$.",
          [
            "Write PQ",
            x`$$P(1+\lambda,\ 2-\lambda,\ 1+\lambda)$$
$$Q(2+2\mu,\ -1+\mu,\ -1+2\mu)$$
The parts of $PQ$ are
$$1+2\mu-\lambda,\ \ -3+\mu+\lambda,\ \ -2+2\mu-\lambda$$`,
            0,
          ],
          [
            "Two right angles",
            x`$$PQ\cdot\vec b_1 = 0:\quad 2+3\mu-3\lambda = 0$$
$$PQ\cdot\vec b_2 = 0:\quad -5+9\mu-3\lambda = 0$$
Subtract the first line from the second one.
$$-7+6\mu = 0\ \Rightarrow\ \mu = \frac76,\ \ \lambda = \frac{11}{6}$$`,
            0.5,
          ],
          [
            "Length of PQ",
            x`$$PQ = \left(\frac32,\ 0,\ -\frac32\right)$$
$$d = \sqrt{\frac94+0+\frac94} = \frac{3}{\sqrt2} = \frac{3\sqrt2}{2}$$`,
            1,
          ],
        ),
      ],
      answer: x`Shortest distance $= \dfrac{3\sqrt2}{2}$ units`,
    },
    {
      n: 13,
      ask: x`Find the shortest distance between the lines $\dfrac{x+1}{7} = \dfrac{y+1}{-6} = \dfrac{z+1}{1}$ and $\dfrac{x-3}{1} = \dfrac{y-5}{-2} = \dfrac{z-7}{1}$`,
      topic: "Shortest distance",
      story: picture.gap13,
      ways: [
        way(
          "Formula",
          GAP,
          [
            "Read the vectors",
            x`$$\vec a_1 = (-1,-1,-1),\quad \vec b_1 = (7,-6,1)$$
$$\vec a_2 = (3,5,7),\quad \vec b_2 = (1,-2,1)$$
$$\vec a_2-\vec a_1 = (4,6,8)$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 7 & -6 & 1\\ 1 & -2 & 1\end{vmatrix}$$
$$= -4\hat i-6\hat j-8\hat k$$
$$|\vec b_1\times\vec b_2| = \sqrt{16+36+64}$$
$$= \sqrt{116} = 2\sqrt{29}$$`,
            0.4,
          ],
          [
            "Dot product",
            x`$$(-4)(4)+(-6)(6)+(-8)(8)$$
$$= -16-36-64 = -116$$`,
            0.7,
          ],
          [
            "Use the formula",
            x`${RULE}
$$= \frac{116}{2\sqrt{29}} = \frac{58}{\sqrt{29}} = 2\sqrt{29}$$`,
            1,
          ],
        ),
      ],
      answer: x`Shortest distance $= 2\sqrt{29}$ units`,
    },
    {
      n: 14,
      ask: x`Find the shortest distance between the lines whose vector equations are $\vec r = (\hat i+2\hat j+3\hat k)+\lambda(\hat i-3\hat j+2\hat k)$ and $\vec r = 4\hat i+5\hat j+6\hat k+\mu(2\hat i+3\hat j+\hat k)$`,
      topic: "Shortest distance",
      story: picture.gap14,
      ways: [
        way(
          "Formula",
          GAP,
          [
            "Read the vectors",
            x`$$\vec b_1 = \hat i-3\hat j+2\hat k,\quad \vec b_2 = 2\hat i+3\hat j+\hat k$$
$$\vec a_2-\vec a_1 = (4-1)\hat i+(5-2)\hat j+(6-3)\hat k$$
$$= 3\hat i+3\hat j+3\hat k$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 1 & -3 & 2\\ 2 & 3 & 1\end{vmatrix}$$
$$= -9\hat i+3\hat j+9\hat k$$
$$|\vec b_1\times\vec b_2| = \sqrt{81+9+81}$$
$$= \sqrt{171} = 3\sqrt{19}$$`,
            0.4,
          ],
          [
            "Dot product",
            x`$$(-9)(3)+3(3)+9(3)$$
$$= -27+9+27 = 9$$`,
            0.7,
          ],
          [
            "Use the formula",
            x`${RULE}
$$= \frac{9}{3\sqrt{19}} = \frac{3}{\sqrt{19}}$$`,
            1,
          ],
        ),
      ],
      answer: x`Shortest distance $= \dfrac{3}{\sqrt{19}}$ units`,
    },
    {
      n: 15,
      ask: x`Find the shortest distance between the lines whose vector equations are $\vec r = (1-t)\hat i+(t-2)\hat j+(3-2t)\hat k$ and $\vec r = (s+1)\hat i+(2s-1)\hat j-(2s+1)\hat k$`,
      topic: "Shortest distance",
      story: picture.gap15,
      ways: [
        way(
          "Formula",
          "First put each line into the form $\\vec a+t\\vec b$. Then use the formula for skew lines.",
          [
            "Separate the numbers and the letters",
            x`$$\vec r = (\hat i-2\hat j+3\hat k)+t(-\hat i+\hat j-2\hat k)$$
$$\vec r = (\hat i-\hat j-\hat k)+s(\hat i+2\hat j-2\hat k)$$
$$\vec a_2-\vec a_1 = 0\hat i+\hat j-4\hat k$$`,
            0,
          ],
          [
            "Cross product",
            x`$$\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ -1 & 1 & -2\\ 1 & 2 & -2\end{vmatrix}$$
$$= 2\hat i-4\hat j-3\hat k$$
$$|\vec b_1\times\vec b_2| = \sqrt{4+16+9} = \sqrt{29}$$`,
            0.4,
          ],
          [
            "Dot product",
            x`$$2(0)+(-4)(1)+(-3)(-4)$$
$$= 0-4+12 = 8$$`,
            0.7,
          ],
          [
            "Use the formula",
            x`${RULE}
$$= \frac{8}{\sqrt{29}}$$`,
            1,
          ],
        ),
      ],
      answer: x`Shortest distance $= \dfrac{8}{\sqrt{29}}$ units`,
    },
  ],
};
