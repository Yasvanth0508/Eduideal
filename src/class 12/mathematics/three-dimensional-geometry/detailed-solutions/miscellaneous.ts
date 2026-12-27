import { detail, type Details } from "../../shared/exercises";
import {
  crossLines,
  gapDetail,
  readVector,
  RIGHT_ANGLE,
  RATIOS,
} from "./steps";

const x = String.raw;
const LINE_FORM: [string, string] = [
  x`\vec r = \vec a+\lambda\vec b`,
  "Start at the point a, then go along the direction b.",
];

export const detailsMisc11: Details = {
  "1": [
    detail(
      [
        [
          x`\cos\theta = \left|\frac{a_1a_2+b_1b_2+c_1c_2}{\sqrt{a_1^2+b_1^2+c_1^2}\,\sqrt{a_2^2+b_2^2+c_2^2}}\right|`,
          "Sum of the products, divided by the two lengths.",
        ],
        RIGHT_ANGLE,
      ],
      [
        [x`\theta`, "the angle between the two lines (say: theta)"],
        ["a, b, c", "any three numbers. They are the ratios of line 1"],
        ["b-c,\\ c-a,\\ a-b", "the ratios of line 2"],
      ],
      [
        "Do not fear the letters",
        "The letters $a,\\ b,\\ c$ only stand for numbers. We do the same work as with numbers: multiply in pairs, then add.",
        0,
      ],
      [
        "Multiply in pairs",
        x`First with first, second with second, third with third.
$$a\times(b-c) = ab-ac$$
$$b\times(c-a) = bc-ab$$
$$c\times(a-b) = ac-bc$$
Remember: $ba$ is the same as $ab$, and $ca$ is the same as $ac$.`,
        0.3,
      ],
      [
        "Add the three results",
        x`$$ab-ac+bc-ab+ac-bc$$
Look for friends that cancel each other.
$$ab-ab = 0$$
$$ac-ac = 0$$
$$bc-bc = 0$$
Everything is gone. The sum is $0$.`,
        0.6,
      ],
      [
        "Find the angle",
        x`The top of the formula is $0$. And $0$ divided by a number is $0$.
$$\cos\theta = 0$$
Which angle has the cosine $0$?
$$\theta = 90^\circ$$`,
        0.85,
      ],
      [
        "Check with numbers",
        x`Take $a = 3,\ b = 1,\ c = 2$. Line 1 has $3, 1, 2$. Line 2 has $1-2,\ 2-3,\ 3-1$, that is $-1, -1, 2$.
$$3\times(-1)+1\times(-1)+2\times 2$$
$$= -3-1+4 = 0$$
It works. The picture shows these two lines.`,
        1,
      ],
    ),
  ],
  "2": [
    detail(
      [
        [
          x`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`,
          "Point above the line, direction below the line.",
        ],
        LINE_FORM,
      ],
      [
        ["(x_1, y_1, z_1)", "a point of the line. Here it is the origin"],
        ["a, b, c", "direction ratios of the line"],
        [x`\lambda`, "any real number. It moves the point along the line"],
      ],
      [
        "What do we need?",
        "For the equation of a line we need only two things: **one point** and **one direction**.",
        -2,
      ],
      [
        "The point",
        "The line goes through the origin. The origin is the place where the three axes meet.\n$$x_1 = 0,\\quad y_1 = 0,\\quad z_1 = 0$$",
        0,
      ],
      [
        "The direction",
        "The line is parallel to the $x$-axis. If you walk along the $x$-axis, only $x$ changes. So: one step along $x$, no step along $y$, no step along $z$.\n$$a = 1,\\quad b = 0,\\quad c = 0$$",
        1,
      ],
      [
        "Put them into the formula",
        x`$$\frac{x-0}{1} = \frac{y-0}{0} = \frac{z-0}{0}$$
$$\frac{x}{1} = \frac{y}{0} = \frac{z}{0}$$`,
        2,
      ],
      [
        "Is a zero below allowed?",
        x`We never really divide here. The $0$ below $y$ is only a short way to say: $y$ does not change. So $y = 0$ and $z = 0$ for every point of the line.`,
        2.5,
      ],
      [
        "The same line as a vector",
        x`Here $\vec a = \vec 0$ and $\vec b = \hat i$.
$$\vec r = \vec 0+\lambda\hat i = \lambda\hat i$$
For $\lambda = 3$ we get the point $(3,0,0)$. It lies on the $x$-axis. Right!`,
        3,
      ],
    ),
  ],
  "3": [
    detail(
      [RIGHT_ANGLE],
      [["k", "the unknown number that we want"], ...RATIOS],
      [
        "What do we know?",
        "The two lines are perpendicular. That means they make a right angle. For a right angle there is a rule: the sum of the products is $0$. We use this rule to find $k$.",
        -4,
      ],
      [
        "Read the ratios of line 1",
        x`The numbers below the fraction lines are the direction ratios. Above we have $x-1,\ y-2,\ z-3$, so nothing must be changed.
$$a_1 = -3,\quad b_1 = 2k,\quad c_1 = 2$$`,
        -3.5,
      ],
      [
        "Read the ratios of line 2",
        x`$$a_2 = 3k,\quad b_2 = 1,\quad c_2 = -5$$`,
        -3,
      ],
      [
        "Multiply in pairs",
        x`$$(-3)\times 3k = -9k$$
$$2k\times 1 = 2k$$
$$2\times(-5) = -10$$`,
        -2.5,
      ],
      [
        "Add and write = 0",
        x`$$-9k+2k-10 = 0$$
Put the two parts with $k$ together: $-9k+2k = -7k$.
$$-7k-10 = 0$$`,
        -2,
      ],
      [
        "Find k",
        x`Add $10$ on both sides.
$$-7k = 10$$
Divide both sides by $-7$.
$$k = \frac{10}{-7} = -\frac{10}{7}$$`,
        -1.42,
      ],
      [
        "Check the answer",
        x`$$-7\times\left(-\frac{10}{7}\right)-10$$
$$= 10-10 = 0$$
The sum is $0$. So the lines make a right angle.`,
        -1.42,
      ],
    ),
  ],
  "4": [
    gapDetail({
      a1: [6, 2, 2],
      b1: [1, -2, 2],
      a2: [-4, 0, -1],
      b2: [3, -2, -2],
      read: [
        readVector(0, [6, 2, 2], [1, -2, 2], x`\lambda`, 0.05),
        readVector(
          1,
          [-4, 0, -1],
          [3, -2, -2],
          x`\mu`,
          0.1,
          x`There is no $\hat j$ in the point of this line. So its number is $0$.`,
        ),
      ],
      end: x`$$\frac{108}{12} = 9$$
because $12\times 9 = 108$. The shortest distance is $9$ units.`,
    }),
  ],
  "5": [
    detail(
      [
        [
          x`\vec b = \vec b_1\times\vec b_2`,
          "The cross product is at right angles to both directions.",
        ],
        LINE_FORM,
      ],
      [
        [x`\vec b_1,\ \vec b_2`, "directions of the two given lines"],
        [x`\vec b`, "direction of the new line. We must find it"],
        [x`\vec a`, "the given point $(1,2,-4)$ as a vector"],
        [x`\lambda`, "any real number. It moves the point along the line"],
      ],
      [
        "What do we need?",
        "For a line we need **a point** and **a direction**. The point is given: $(1,2,-4)$. The direction is not given. But we know that it makes a right angle with two other lines.",
        0,
      ],
      [
        "Read the two directions",
        x`They stand below the fraction lines.
$$\vec b_1 = 3\hat i-16\hat j+7\hat k$$
$$\vec b_2 = 3\hat i+8\hat j-5\hat k$$`,
        0.1,
      ],
      [
        "Which tool gives a right angle to both?",
        "Put two pencils on a table. A third pencil that stands straight up is at a right angle to both. The **cross product** finds this third direction.",
        0.2,
      ],
      ...crossLines([3, -16, 7], [3, 8, -5], [0.3, 0.6]),
      [
        "Make the direction simple",
        x`Only the direction counts, not the length. All three numbers can be divided by $12$.
$$24\div 12 = 2$$
$$36\div 12 = 3$$
$$72\div 12 = 6$$
$$\vec b = 2\hat i+3\hat j+6\hat k$$`,
        0.75,
      ],
      [
        "Write the line",
        x`The point is $\vec a = \hat i+2\hat j-4\hat k$. Put $\vec a$ and $\vec b$ into $\vec r = \vec a+\lambda\vec b$.
$$\vec r = (\hat i+2\hat j-4\hat k)+\lambda(2\hat i+3\hat j+6\hat k)$$`,
        0.9,
      ],
      [
        "Check the right angles",
        x`With line 1:
$$3\times 2+(-16)\times 3+7\times 6$$
$$= 6-48+42 = 0$$
With line 2:
$$3\times 2+8\times 3+(-5)\times 6$$
$$= 6+24-30 = 0$$
Both sums are $0$. So the answer is right.`,
        1,
      ],
    ),
    detail(
      [RIGHT_ANGLE, LINE_FORM],
      [
        ["a, b, c", "direction ratios of the new line. We must find them"],
        [x`\vec a`, "the given point $(1,2,-4)$ as a vector"],
        [x`\lambda`, "any real number. It moves the point along the line"],
      ],
      [
        "Give the direction a name",
        "We do not know the direction of the new line. So we call its direction ratios $a,\\ b,\\ c$. We have two right angles. Each one gives us one equation.",
        0,
      ],
      [
        "Right angle with line 1",
        x`Line 1 has the ratios $3,\ -16,\ 7$. Multiply in pairs, add and write $= 0$.
$$3a-16b+7c = 0$$`,
        0.15,
      ],
      [
        "Right angle with line 2",
        x`Line 2 has the ratios $3,\ 8,\ -5$.
$$3a+8b-5c = 0$$`,
        0.3,
      ],
      [
        "Remove a",
        x`Both equations have $3a$. Subtract the first equation from the second one. Then $3a$ goes away.
$$8b-(-16b) = 24b$$
$$-5c-7c = -12c$$
$$24b-12c = 0$$
$$c = 2b$$`,
        0.5,
      ],
      [
        "Find a",
        x`Put $c = 2b$ into the second equation.
$$3a+8b-5\times 2b = 0$$
$$3a+8b-10b = 0$$
$$3a-2b = 0$$
$$a = \frac{2b}{3}$$`,
        0.65,
      ],
      [
        "Choose an easy number",
        x`Only the direction counts, so we may choose $b$. Take $b = 3$, because then the fraction goes away.
$$a = \frac{2\times 3}{3} = 2$$
$$b = 3$$
$$c = 2\times 3 = 6$$`,
        0.8,
      ],
      [
        "Write the line",
        x`Point $(1,2,-4)$, direction $2, 3, 6$.
$$\vec r = (\hat i+2\hat j-4\hat k)+\lambda(2\hat i+3\hat j+6\hat k)$$`,
        1,
      ],
    ),
  ],
};
