import { way, type Exercise } from "../shared/exercises";
import * as picture from "./2d-frames/lines";
import * as models from "./3d-models/stories";
import { sheet111 } from "./formula-sheet";

const x = String.raw;

export const exercise111: Exercise = {
  id: "11.1",
  title: "Exercise 11.1",
  about: "Direction cosines and direction ratios",
  sheet: sheet111,
  questions: [
    {
      n: 1,
      ask: x`If a line makes angles $90^\circ,\ 135^\circ,\ 45^\circ$ with the $x,\ y$ and $z$-axes respectively, find its direction cosines.`,
      topic: "Three angles",
      story: picture.threeAngles,
      solid: models.threeAngles,
      ways: [
        way(
          "Use the definition",
          "Direction cosines are the cosines of the angles that the line makes with the three axes.",
          [
            "What is given",
            x`$$\alpha = 90^\circ,\qquad \beta = 135^\circ,\qquad \gamma = 45^\circ$$
They are the angles with the $x$-axis, the $y$-axis and the $z$-axis.`,
            0,
          ],
          [
            "Take the cosines",
            x`$$l = \cos 90^\circ = 0$$
$$m = \cos 135^\circ = -\cos 45^\circ = -\frac{1}{\sqrt2}$$
$$n = \cos 45^\circ = \frac{1}{\sqrt2}$$`,
            1,
          ],
          [
            "Check",
            x`The squares must add up to 1.
$$l^2+m^2+n^2 = 0+\frac12+\frac12 = 1$$`,
            1,
          ],
        ),
      ],
      answer: x`$0,\ -\dfrac{1}{\sqrt2},\ \dfrac{1}{\sqrt2}$`,
    },
    {
      n: 2,
      ask: "Find the direction cosines of a line which makes equal angles with the coordinate axes.",
      topic: "Equal angles",
      story: picture.equalAngles,
      solid: models.equalAngles,
      ways: [
        way(
          "Use l² + m² + n² = 1",
          "Equal angles mean equal cosines. So only one unknown number is left.",
          [
            "Write the condition",
            x`Let each angle be $\alpha$.
$$l = m = n = \cos\alpha$$`,
            0,
          ],
          [
            "Put it into the relation",
            x`$$l^2+m^2+n^2 = 1$$
$$3\cos^2\alpha = 1$$
$$\cos^2\alpha = \frac13$$`,
            0.5,
          ],
          [
            "Solve",
            x`$$\cos\alpha = \pm\frac{1}{\sqrt3}$$
The plus sign and the minus sign belong to the two opposite directions of the same line. It is the long diagonal of a cube.`,
            1,
          ],
        ),
      ],
      answer: x`$\pm\dfrac{1}{\sqrt3},\ \pm\dfrac{1}{\sqrt3},\ \pm\dfrac{1}{\sqrt3}$ (all plus or all minus)`,
    },
    {
      n: 3,
      ask: x`If a line has the direction ratios $-18,\ 12,\ -4$, then what are its direction cosines?`,
      topic: "Ratios to cosines",
      story: picture.fromRatios,
      solid: models.fromRatios,
      ways: [
        way(
          "Divide by the length",
          "Direction ratios can have any size. Divide them by the length of the vector, and you get the direction cosines.",
          [
            "Find the length",
            x`$$a = -18,\qquad b = 12,\qquad c = -4$$
$$\sqrt{a^2+b^2+c^2} = \sqrt{324+144+16}$$
$$= \sqrt{484} = 22$$`,
            0,
          ],
          [
            "Divide each ratio by 22",
            x`$$l = \frac{-18}{22} = -\frac{9}{11}$$
$$m = \frac{12}{22} = \frac{6}{11}$$
$$n = \frac{-4}{22} = -\frac{2}{11}$$`,
            1,
          ],
          ["Check", x`$$\frac{81+36+4}{121} = \frac{121}{121} = 1$$`, 1],
        ),
      ],
      answer: x`$-\dfrac{9}{11},\ \dfrac{6}{11},\ -\dfrac{2}{11}$`,
    },
    {
      n: 4,
      ask: x`Show that the points $(2,3,4),\ (-1,-2,1),\ (5,8,7)$ are collinear.`,
      topic: "One line",
      story: picture.collinear,
      ways: [
        way(
          "Direction ratios",
          "If AB and BC have proportional direction ratios and share the point B, all three points lie on one line.",
          [
            "Direction ratios of AB",
            x`Let $A(2,3,4),\ B(-1,-2,1),\ C(5,8,7)$. Subtract the coordinates.
$$AB:\ -1-2,\ -2-3,\ 1-4$$
$$= -3,\ -5,\ -3$$`,
            0,
          ],
          [
            "Direction ratios of BC",
            x`$$BC:\ 5+1,\ 8+2,\ 7-1$$
$$= 6,\ 10,\ 6$$`,
            0.5,
          ],
          [
            "Compare",
            x`$$\frac{6}{-3} = \frac{10}{-5} = \frac{6}{-3} = -2$$
The ratios are proportional, so $AB$ is parallel to $BC$. Both contain the point $B$. So $A,\ B$ and $C$ lie on one line.`,
            1,
          ],
        ),
        way(
          "Distances",
          "On one line the two short distances add up to the long one.",
          [
            "Find the three distances",
            x`$$AB = \sqrt{9+25+9} = \sqrt{43}$$
$$BC = \sqrt{36+100+36} = \sqrt{172} = 2\sqrt{43}$$
$$AC = \sqrt{9+25+9} = \sqrt{43}$$`,
            0.5,
          ],
          [
            "Add",
            x`$$AB+AC = \sqrt{43}+\sqrt{43} = 2\sqrt{43} = BC$$
So $A$ lies on the line between $B$ and $C$.`,
            0.5,
          ],
        ),
      ],
      answer: "The three points are collinear. (Proved)",
    },
    {
      n: 5,
      ask: x`Find the direction cosines of the sides of the triangle whose vertices are $(3,5,-4),\ (-1,1,2)$ and $(-5,-5,-2)$.`,
      topic: "Triangle",
      story: picture.triangle,
      ways: [
        way(
          "Ratios, then length",
          "For each side: subtract the coordinates, find the length, and divide.",
          [
            "Side AB",
            x`Let $A(3,5,-4),\ B(-1,1,2),\ C(-5,-5,-2)$.
$$AB:\ -4,\ -4,\ 6$$
$$\text{length} = \sqrt{16+16+36} = \sqrt{68} = 2\sqrt{17}$$
$$\frac{-2}{\sqrt{17}},\ \frac{-2}{\sqrt{17}},\ \frac{3}{\sqrt{17}}$$`,
            0,
          ],
          [
            "Side BC",
            x`$$BC:\ -4,\ -6,\ -4$$
$$\text{length} = \sqrt{16+36+16} = \sqrt{68} = 2\sqrt{17}$$
$$\frac{-2}{\sqrt{17}},\ \frac{-3}{\sqrt{17}},\ \frac{-2}{\sqrt{17}}$$`,
            0.5,
          ],
          [
            "Side CA",
            x`$$CA:\ 8,\ 10,\ -2$$
$$\text{length} = \sqrt{64+100+4}$$
$$= \sqrt{168} = 2\sqrt{42}$$
$$\frac{4}{\sqrt{42}},\ \frac{5}{\sqrt{42}},\ \frac{-1}{\sqrt{42}}$$`,
            1,
          ],
        ),
      ],
      answer: x`AB: $\dfrac{-2}{\sqrt{17}},\ \dfrac{-2}{\sqrt{17}},\ \dfrac{3}{\sqrt{17}}$; BC: $\dfrac{-2}{\sqrt{17}},\ \dfrac{-3}{\sqrt{17}},\ \dfrac{-2}{\sqrt{17}}$; CA: $\dfrac{4}{\sqrt{42}},\ \dfrac{5}{\sqrt{42}},\ \dfrac{-1}{\sqrt{42}}$`,
    },
  ],
};
