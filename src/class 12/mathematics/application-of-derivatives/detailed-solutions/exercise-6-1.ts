import { CHAIN, POWER, PRODUCT, T } from "../../shared/detail-parts";
import { detail, type Details } from "../../shared/exercises";

const x = String.raw;
const CIRCLE: [string, string] = [
  x`A = \pi r^2`,
  "Area of a circle: pi times radius times radius.",
];
const SPHERE: [string, string] = [
  x`V = \frac43\pi r^3`,
  "Volume of a sphere (a ball).",
];
const R: [string, string] = ["r", "the radius: from the middle to the edge"];
const A: [string, string] = ["A", "the area"];
const V: [string, string] = ["V", "the volume: how much fits inside"];
const RATE = (letter: string, what: string): [string, string] => [
  x`\frac{d${letter}}{dt}`,
  `how fast ${what} changes in one second`,
];

export const details61: Details = {
  "1": [
    detail(
      [CIRCLE, POWER],
      [
        R,
        A,
        [
          x`\frac{dA}{dr}`,
          "how much area comes when the radius grows a little",
        ],
        [x`\pi`, "a fixed number, about 3.14"],
      ],
      [
        "What do we need?",
        "Make a chapati a little larger. How much new dough area do we get? That is the **rate of change of the area with respect to the radius**.",
        1,
      ],
      ["Write the area", x`$$A = \pi r^2$$`, 2],
      [
        "Which part changes?",
        x`$\pi$ is a fixed number, like 3.14. It only waits in front. Only $r^2$ changes.`,
        2.5,
      ],
      [
        "Differentiate r²",
        x`Bring the power 2 down. Then make the power one smaller: $2-1 = 1$.
$$\frac{d}{dr}\left(r^2\right) = 2r$$`,
        3,
      ],
      [
        "Put π back",
        x`$$\frac{dA}{dr} = \pi\times 2r = 2\pi r$$
This is also the length of the edge. The new dough is a thin ring along the edge!`,
        3,
      ],
      [
        "(a) The radius is 3 cm",
        x`$$2\times\pi\times 3 = 6\pi$$
So the rate is $6\pi$ cm² for each cm.`,
        3,
      ],
      [
        "(b) The radius is 4 cm",
        x`$$2\times\pi\times 4 = 8\pi$$
So the rate is $8\pi$ cm² for each cm. A larger circle has a longer edge, so it wins more area.`,
        4,
      ],
    ),
  ],
  "2": [
    detail(
      [
        ["V = x^3", "Volume of a cube: edge times edge times edge."],
        ["S = 6x^2", "Surface of a cube: six equal squares."],
        POWER,
        CHAIN,
      ],
      [
        ["x", "the edge of the cube"],
        V,
        ["S", "the surface: the area of all six faces"],
        RATE("V", "the volume"),
        RATE("x", "the edge"),
        RATE("S", "the surface"),
      ],
      [
        "What do we know?",
        x`The cube gets 8 cm³ larger in each second. The edge is 12 cm now.
$$\frac{dV}{dt} = 8$$
$$x = 12$$`,
        6,
      ],
      [
        "What do we need?",
        x`We want to know how fast the surface grows: $\dfrac{dS}{dt}$. We do not know it yet. But volume and surface both depend on the **edge**. So the edge is our bridge: volume → edge → surface.`,
        8,
      ],
      [
        "Differentiate the volume",
        x`$V = x^3$. Bring the 3 down, the power becomes 2. The edge itself changes with time, so we multiply by $\dfrac{dx}{dt}$.
$$\frac{dV}{dt} = 3x^2\cdot\frac{dx}{dt}$$`,
        10,
      ],
      [
        "Square the edge",
        x`$$x^2 = 12\times 12 = 144$$
$$3x^2 = 3\times 144 = 432$$`,
        12,
      ],
      [
        "How fast does the edge grow?",
        x`$$8 = 432\cdot\frac{dx}{dt}$$
Divide both sides by 432, then by 8 at the top and at the bottom.
$$\frac{dx}{dt} = \frac{8}{432} = \frac{1}{54}$$`,
        12,
      ],
      [
        "Differentiate the surface",
        x`$S = 6x^2$. The 6 waits. The derivative of $x^2$ is $2x$.
$$\frac{dS}{dt} = 6\times 2x\cdot\frac{dx}{dt} = 12x\cdot\frac{dx}{dt}$$`,
        12,
      ],
      [
        "Put the numbers",
        x`$$\frac{dS}{dt} = 12\times 12\times\frac{1}{54}$$
$$= \frac{144}{54} = \frac83$$
The surface grows by $\dfrac83$ cm² in each second. That is about 2.67 cm².`,
        12,
      ],
    ),
    detail(
      [
        ["V = x^3,\\quad S = 6x^2", "Volume and surface of a cube."],
        [
          x`x = V^{\frac13}`,
          "The edge is the cube root of the volume: the number that gives V when you take it three times.",
        ],
        POWER,
      ],
      [["x", "the edge"], V, ["S", "the surface"]],
      [
        "The idea",
        "We know the rate of the **volume**. So we write the surface with the volume only. Then the edge is gone, and one derivative is enough.",
        6,
      ],
      [
        "Write the edge with V",
        x`$V = x\times x\times x$. So $x$ is the cube root of $V$.
$$x = V^{\frac13}$$`,
        7,
      ],
      [
        "Write the surface with V",
        x`$$S = 6x^2 = 6\left(V^{\frac13}\right)^2$$
Power of a power: multiply, $\dfrac13\times 2 = \dfrac23$.
$$S = 6V^{\frac23}$$`,
        8,
      ],
      [
        "Differentiate",
        x`Bring $\dfrac23$ down. The new power is $\dfrac23-1 = -\dfrac13$.
$$\frac{dS}{dt} = 6\times\frac23\,V^{-\frac13}\cdot\frac{dV}{dt}$$
$$= 4\,V^{-\frac13}\cdot\frac{dV}{dt}$$`,
        9,
      ],
      [
        "Make it simple",
        x`A minus in the power means: write it below the line. And $V^{\frac13}$ is again the edge $x$.
$$\frac{dS}{dt} = \frac4x\cdot\frac{dV}{dt}$$`,
        11,
      ],
      [
        "Put the numbers",
        x`$x = 12$ and $\dfrac{dV}{dt} = 8$.
$$\frac{dS}{dt} = \frac{4}{12}\times 8 = \frac{32}{12} = \frac83$$`,
        12,
      ],
    ),
  ],
  "3": [
    detail(
      [CIRCLE, POWER, CHAIN],
      [R, A, T, RATE("r", "the radius"), RATE("A", "the area")],
      [
        "What do we know?",
        x`Paint spreads on the floor in a circle. The radius grows 3 cm in each second. Now it is 10 cm.
$$\frac{dr}{dt} = 3$$
$$r = 10$$`,
        4,
      ],
      [
        "What do we need?",
        x`How much **area** comes in one second? This is $\dfrac{dA}{dt}$.`,
        5,
      ],
      ["Write the area", x`$$A = \pi r^2$$`, 6],
      [
        "First rate: area for each cm",
        x`Bring the 2 down.
$$\frac{dA}{dr} = 2\pi r$$`,
        7,
      ],
      [
        "Second rate: cm for each second",
        x`This one is given: $\dfrac{dr}{dt} = 3$. Multiply both rates. This is the chain rule.
$$\frac{dA}{dt} = 2\pi r\times\frac{dr}{dt}$$`,
        8,
      ],
      [
        "Put the numbers",
        x`$$\frac{dA}{dt} = 2\pi\times 10\times 3$$
$$2\times 10\times 3 = 60$$
So the area grows by $60\pi$ cm² in each second. That is about 188 cm².`,
        10,
      ],
    ),
  ],
  "4": [
    detail(
      [
        ["V = x^3", "Volume of a cube: edge times edge times edge."],
        POWER,
        CHAIN,
      ],
      [["x", "the edge of the cube"], V, T, RATE("x", "the edge")],
      [
        "What do we know?",
        x`Each edge gets 3 cm longer in each second. Now it is 10 cm.
$$\frac{dx}{dt} = 3$$
$$x = 10$$`,
        5,
      ],
      ["Write the volume", x`$$V = x^3$$`, 6],
      [
        "Differentiate x³",
        x`Bring the 3 down. The power becomes 2.
$$\frac{dV}{dx} = 3x^2$$
Look at the picture: three faces get a new layer, and each face has the area $x^2$.`,
        7,
      ],
      [
        "Join it with the time",
        x`Multiply by the speed of the edge.
$$\frac{dV}{dt} = 3x^2\cdot\frac{dx}{dt}$$`,
        8,
      ],
      ["Square the edge first", x`$$x^2 = 10\times 10 = 100$$`, 10],
      [
        "Multiply",
        x`$$3\times 100\times 3 = 900$$
The volume grows by 900 cm³ in each second.`,
        10,
      ],
    ),
  ],
  "5": [
    detail(
      [CIRCLE, POWER, CHAIN],
      [R, A, T, RATE("r", "the radius of the wave")],
      [
        "Picture the question",
        x`A stone falls into water. A round wave runs outwards, 5 cm in each second. So the radius grows 5 cm in each second.
$$\frac{dr}{dt} = 5$$`,
        3,
      ],
      [
        "What do we need?",
        x`At the moment when $r = 8$ cm: how fast does the area **inside** the wave grow? This is $\dfrac{dA}{dt}$.`,
        5,
      ],
      ["Write the area", x`$$A = \pi r^2$$`, 5],
      [
        "Differentiate",
        x`$\pi$ waits in front. The derivative of $r^2$ is $2r$.
$$\frac{dA}{dr} = 2\pi r$$`,
        6,
      ],
      [
        "Join it with the time",
        x`$$\frac{dA}{dt} = 2\pi r\cdot\frac{dr}{dt}$$`,
        7,
      ],
      [
        "Put the numbers",
        x`$$2\times 8\times 5 = 80$$
$$\frac{dA}{dt} = 80\pi$$
The area grows by $80\pi$ cm² in each second.`,
        8,
      ],
    ),
  ],
  "6": [
    detail(
      [
        [x`C = 2\pi r`, "Length of the edge of a circle."],
        [x`\frac{dC}{dt} = 2\pi\cdot\frac{dr}{dt}`, "Its rate of change."],
      ],
      [
        R,
        ["C", "the circumference: the length of the edge"],
        RATE("r", "the radius"),
      ],
      [
        "What do we know?",
        x`The radius grows 0.7 cm in each second.
$$\frac{dr}{dt} = 0.7$$`,
        3,
      ],
      [
        "What do we need?",
        x`How fast does the edge of the circle get longer? This is $\dfrac{dC}{dt}$. No radius is given. Do not worry, we will see why.`,
        4,
      ],
      ["Write the edge", x`$$C = 2\pi r$$`, 5],
      [
        "Differentiate",
        x`$2\pi$ is a fixed number. The power of $r$ is 1, so $r$ becomes 1.
$$\frac{dC}{dr} = 2\pi$$
There is no $r$ left! So the size of the circle does not matter.`,
        7,
      ],
      [
        "Put the number",
        x`$$2\times 0.7 = 1.4$$
$$\frac{dC}{dt} = 1.4\pi$$
The edge gets $1.4\pi$ cm longer in each second.`,
        10,
      ],
    ),
  ],
  "7": [
    detail(
      [
        ["P = 2(x+y)", "Perimeter: the way around the rectangle."],
        ["A = x\\,y", "Area: length times width."],
        PRODUCT,
      ],
      [
        ["x", "the length. It gets shorter"],
        ["y", "the width. It gets longer"],
        ["P", "the perimeter"],
        A,
      ],
      [
        "What do we know?",
        x`Getting smaller means **minus**. Getting larger means **plus**.
$$\frac{dx}{dt} = -5$$
$$\frac{dy}{dt} = +4$$
Now $x = 8$ and $y = 6$.`,
        -0.6,
      ],
      [
        "(a) Write the perimeter",
        x`Walk around the rectangle: two lengths and two widths.
$$P = 2(x+y)$$`,
        -0.4,
      ],
      [
        "(a) Differentiate",
        x`Every letter becomes its own rate.
$$\frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)$$`,
        -0.2,
      ],
      [
        "(a) Put the numbers",
        x`$$2\times(-5+4) = 2\times(-1) = -2$$
Minus means: the perimeter gets 2 cm **shorter** in each minute.`,
        0,
      ],
      ["(b) Write the area", x`$$A = x\,y$$`, 0],
      [
        "(b) Two things change",
        x`$x$ and $y$ both change. So we need the product rule: length times new width, plus width times new length.
$$\frac{dA}{dt} = x\cdot\frac{dy}{dt}+y\cdot\frac{dx}{dt}$$`,
        0,
      ],
      [
        "(b) Put the numbers",
        x`$$8\times 4 = 32$$
$$6\times(-5) = -30$$
$$32-30 = 2$$
Plus means: the area gets 2 cm² **larger** in each minute.`,
        0,
      ],
    ),
    detail(
      [
        ["P = 2(x+y),\\quad A = x\\,y", "Perimeter and area of a rectangle."],
        POWER,
      ],
      [
        ["t", "minutes after this moment. Now it is $t = 0$"],
        ["x, y", "the two sides"],
      ],
      [
        "The idea",
        "We write both sides as numbers that change with the time. Then the perimeter and the area are simple expressions of $t$.",
        0,
      ],
      [
        "Write the sides",
        x`Each minute takes 5 away from $x$ and adds 4 to $y$.
$$x = 8-5t$$
$$y = 6+4t$$`,
        0,
      ],
      [
        "(a) Add the sides",
        x`$$x+y = 8+6-5t+4t = 14-t$$
$$P = 2(14-t) = 28-2t$$`,
        0.2,
      ],
      [
        "(a) Read the rate",
        x`28 is fixed. $-2t$ loses 2 in each minute.
$$\frac{dP}{dt} = -2$$`,
        0.2,
      ],
      [
        "(b) Multiply the sides",
        x`Each part of the first bracket with each part of the second one.
$$8\times 6 = 48$$
$$8\times 4t-5t\times 6 = 32t-30t = 2t$$
$$-5t\times 4t = -20t^2$$
$$A = 48+2t-20t^2$$`,
        0.3,
      ],
      [
        "(b) Differentiate and put t = 0",
        x`$$\frac{dA}{dt} = 2-40t$$
$$2-40\times 0 = 2$$
The area grows by 2 cm² in each minute.`,
        0,
      ],
    ),
  ],
  "8": [
    detail(
      [SPHERE, POWER, CHAIN],
      [R, V, T, RATE("V", "the volume"), RATE("r", "the radius")],
      [
        "Picture the question",
        x`Somebody pumps gas into a round balloon: 900 cm³ in each second. All this gas stays inside, so it is the rate of the volume.
$$\frac{dV}{dt} = 900$$
$$r = 15$$`,
        6,
      ],
      [
        "What do we need?",
        x`How fast does the **radius** grow? This is $\dfrac{dr}{dt}$.`,
        8,
      ],
      ["Write the volume", x`$$V = \frac43\pi r^3$$`, 9],
      [
        "Differentiate",
        x`Bring the 3 down. It cancels with the 3 below the line.
$$\frac43\times 3 = 4$$
$$\frac{dV}{dt} = 4\pi r^2\cdot\frac{dr}{dt}$$`,
        12,
      ],
      [
        "Square the radius",
        x`$$15\times 15 = 225$$
$$4\times 225 = 900$$`,
        15,
      ],
      [
        "Put the numbers",
        x`$$900 = 900\pi\cdot\frac{dr}{dt}$$
Divide both sides by $900\pi$.
$$\frac{dr}{dt} = \frac{900}{900\pi} = \frac1\pi$$
The radius grows by $\dfrac1\pi$ cm in each second. That is about 0.32 cm.`,
        15,
      ],
    ),
  ],
  "9": [
    detail(
      [SPHERE, POWER],
      [
        R,
        V,
        [
          x`\frac{dV}{dr}`,
          "how much volume comes when the radius grows a little",
        ],
      ],
      [
        "Read the question carefully",
        x`“Increasing **with the radius**” means: we look at volume and radius only. There is no time here. We need $\dfrac{dV}{dr}$.`,
        5,
      ],
      ["Write the volume", x`$$V = \frac43\pi r^3$$`, 6],
      [
        "Differentiate r³",
        x`Bring the 3 down. The power becomes 2.
$$\frac{d}{dr}\left(r^3\right) = 3r^2$$`,
        7,
      ],
      [
        "Put the number in front",
        x`$$\frac43\times 3 = 4$$
$$\frac{dV}{dr} = 4\pi r^2$$
This is the surface of the balloon. The new volume is a thin skin on it.`,
        8,
      ],
      [
        "Put r = 10",
        x`$$10\times 10 = 100$$
$$4\times 100 = 400$$
So the rate is $400\pi$ cm³ for each cm.`,
        10,
      ],
    ),
  ],
  "10": [
    detail(
      [
        [
          "x^2+y^2 = 5^2",
          "Pythagoras: in a right triangle, the squares of the two short sides give the square of the long side.",
        ],
        POWER,
      ],
      [
        ["x", "how far the foot is from the wall"],
        ["y", "how high the top is"],
        RATE("x", "the distance of the foot"),
        RATE("y", "the height"),
      ],
      [
        "Picture the question",
        x`A ladder leans on a wall. Somebody pulls its foot away, 2 cm in each second. The top slides down. How fast?
$$\frac{dx}{dt} = 2$$
$$x = 4$$`,
        2,
      ],
      [
        "Find the triangle",
        x`Wall, ground and ladder make a right triangle. The ladder is the long side. It always stays 5 m.
$$x^2+y^2 = 25$$`,
        3,
      ],
      [
        "How high is the top now?",
        x`Put $x = 4$.
$$4^2 = 16$$
$$y^2 = 25-16 = 9$$
$$y = \sqrt9 = 3$$`,
        4,
      ],
      [
        "Differentiate the rule",
        x`$x^2$ becomes $2x\cdot\dfrac{dx}{dt}$, and $y^2$ becomes $2y\cdot\dfrac{dy}{dt}$. The number 25 never changes, so it becomes 0.
$$2x\cdot\frac{dx}{dt}+2y\cdot\frac{dy}{dt} = 0$$`,
        4,
      ],
      [
        "Put the numbers",
        x`$$2\times 4\times 2 = 16$$
$$2\times 3 = 6$$
$$16+6\cdot\frac{dy}{dt} = 0$$`,
        4,
      ],
      [
        "Solve",
        x`$$6\cdot\frac{dy}{dt} = -16$$
$$\frac{dy}{dt} = -\frac{16}{6} = -\frac83$$
Minus means: the height gets **smaller**. The top slides down $\dfrac83$ cm in each second.`,
        4,
      ],
    ),
    detail(
      [
        [
          x`y = \sqrt{25-x^2}`,
          "Height of the top. It comes from the rule of Pythagoras.",
        ],
        [
          x`\frac{d}{dx}\sqrt u = \frac{1}{2\sqrt u}\cdot\frac{du}{dx}`,
          "Derivative of a root: one over two times the root, times the derivative of the inside.",
        ],
      ],
      [
        ["x", "how far the foot is from the wall"],
        ["y", "how high the top is"],
      ],
      [
        "The idea",
        x`We write the height with $x$ only. Then we use the chain rule.`,
        2,
      ],
      [
        "Write the height",
        x`$$x^2+y^2 = 25$$
$$y^2 = 25-x^2$$
$$y = \sqrt{25-x^2}$$`,
        2.5,
      ],
      [
        "Differentiate the root",
        x`The inside is $25-x^2$. Its derivative is $-2x$.
$$\frac{dy}{dx} = \frac{-2x}{2\sqrt{25-x^2}}$$
Cancel the 2.
$$\frac{dy}{dx} = \frac{-x}{\sqrt{25-x^2}}$$`,
        3,
      ],
      [
        "Put x = 4",
        x`$$\sqrt{25-16} = \sqrt9 = 3$$
$$\frac{dy}{dx} = -\frac43$$
One cm at the foot costs $\dfrac43$ cm at the top.`,
        4,
      ],
      [
        "Join it with the time",
        x`The foot moves 2 cm in each second.
$$-\frac43\times 2 = -\frac83$$
The height gets $\dfrac83$ cm smaller in each second.`,
        4,
      ],
    ),
  ],
  "11": [
    detail(
      [
        ["6y = x^3+2", "The curve of the question."],
        [
          x`\frac{dy}{dt} = 8\cdot\frac{dx}{dt}`,
          "“y changes 8 times as fast as x”, written in maths.",
        ],
        POWER,
      ],
      [
        ["x, y", "the coordinates of the moving point"],
        RATE("x", "the $x$-coordinate"),
        RATE("y", "the $y$-coordinate"),
      ],
      [
        "Picture the question",
        "A small car runs on the curve. It moves to the right and also up. On some places it goes up much faster than to the right. We look for the places where it is **exactly 8 times** as fast.",
        1,
      ],
      [
        "Differentiate both sides",
        x`$6y$ becomes $6\cdot\dfrac{dy}{dt}$. $x^3$ becomes $3x^2\cdot\dfrac{dx}{dt}$. The 2 is fixed, so it goes away.
$$6\cdot\frac{dy}{dt} = 3x^2\cdot\frac{dx}{dt}$$`,
        2,
      ],
      [
        "Use “8 times as fast”",
        x`Write $8\cdot\dfrac{dx}{dt}$ in place of $\dfrac{dy}{dt}$.
$$6\times 8 = 48$$
$$48\cdot\frac{dx}{dt} = 3x^2\cdot\frac{dx}{dt}$$
$\dfrac{dx}{dt}$ is on both sides. Cancel it.
$$48 = 3x^2$$`,
        3,
      ],
      [
        "Find x",
        x`$$x^2 = \frac{48}{3} = 16$$
Which number times itself gives 16? There are two: $4$ and $-4$.`,
        4,
      ],
      [
        "Find y for x = 4",
        x`$$4\times 4\times 4 = 64$$
$$6y = 64+2 = 66$$
$$y = \frac{66}{6} = 11$$
First point: $(4,\ 11)$.`,
        4,
      ],
      [
        "Find y for x = −4",
        x`Minus three times stays minus.
$$(-4)\times(-4)\times(-4) = -64$$
$$6y = -64+2 = -62$$
$$y = \frac{-62}{6} = -\frac{31}{3}$$`,
        -4,
      ],
      [
        "Say the result",
        x`There are two points: $(4,\ 11)$ and $\left(-4,\ -\dfrac{31}{3}\right)$.`,
        4,
      ],
    ),
    detail(
      [
        [
          x`\frac{dy}{dx} = 8`,
          "“8 times as fast” means that the curve climbs 8 for each 1 to the right. So its slope is 8.",
        ],
        POWER,
      ],
      [
        ["x, y", "the coordinates of the point"],
        [x`\frac{dy}{dx}`, "the slope of the curve"],
      ],
      [
        "The idea",
        "If $y$ changes 8 times as fast as $x$, then one step to the right means 8 steps up. This is a slope of 8. So we look for places with the slope 8.",
        1,
      ],
      [
        "Write y alone",
        x`Divide both sides by 6.
$$y = \frac{x^3+2}{6}$$`,
        2,
      ],
      [
        "Find the slope",
        x`$x^3$ becomes $3x^2$, and 2 goes away.
$$\frac{dy}{dx} = \frac{3x^2}{6} = \frac{x^2}{2}$$`,
        3,
      ],
      [
        "The slope must be 8",
        x`$$\frac{x^2}{2} = 8$$
$$x^2 = 16$$
$$x = 4\ \text{ or }\ x = -4$$`,
        4,
      ],
      [
        "Find both y",
        x`$$\frac{64+2}{6} = \frac{66}{6} = 11$$
$$\frac{-64+2}{6} = \frac{-62}{6} = -\frac{31}{3}$$
The points are $(4,\ 11)$ and $\left(-4,\ -\dfrac{31}{3}\right)$.`,
        -4,
      ],
    ),
  ],
  "12": [
    detail(
      [SPHERE, POWER, CHAIN],
      [R, V, T, RATE("r", "the radius")],
      [
        "What do we know?",
        x`An air bubble under water gets larger. Its radius grows half a cm in each second.
$$\frac{dr}{dt} = \frac12$$
$$r = 1$$`,
        0.5,
      ],
      [
        "What do we need?",
        x`How fast does its **volume** grow? This is $\dfrac{dV}{dt}$.`,
        0.6,
      ],
      ["Write the volume", x`$$V = \frac43\pi r^3$$`, 0.7],
      [
        "Differentiate",
        x`Bring the 3 down. It cancels with the 3 below.
$$\frac{dV}{dt} = 4\pi r^2\cdot\frac{dr}{dt}$$`,
        0.85,
      ],
      [
        "Put the numbers",
        x`$$1\times 1 = 1$$
$$4\times 1\times\frac12 = 2$$
$$\frac{dV}{dt} = 2\pi$$
The volume grows by $2\pi$ cm³ in each second.`,
        1,
      ],
    ),
  ],
  "13": [
    detail(
      [
        SPHERE,
        [
          x`r = \frac{\text{diameter}}{2}`,
          "The radius is half of the diameter.",
        ],
        [
          x`\frac{d}{dx}(2x+1)^3 = 3(2x+1)^2\times 2`,
          "Power down, one smaller, times the derivative of the inside.",
        ],
      ],
      [
        ["x", "the number that decides the size of the balloon"],
        R,
        V,
        [x`\frac{dV}{dx}`, "how fast the volume changes when $x$ changes"],
      ],
      [
        "What do we know?",
        x`The diameter is $\dfrac32(2x+1)$. We need the rate “with respect to $x$”, so $\dfrac{dV}{dx}$.`,
        0.5,
      ],
      [
        "Find the radius",
        x`Half of the diameter:
$$\frac12\times\frac32 = \frac34$$
$$r = \frac34(2x+1)$$`,
        0.8,
      ],
      [
        "Take the radius three times",
        x`$$\left(\frac34\right)^3 = \frac{27}{64}$$
$$r^3 = \frac{27}{64}(2x+1)^3$$`,
        1,
      ],
      [
        "Write the volume with x",
        x`$$\frac43\times\frac{27}{64} = \frac{108}{192} = \frac{9}{16}$$
$$V = \frac{9\pi}{16}(2x+1)^3$$`,
        1.2,
      ],
      [
        "Differentiate the bracket",
        x`Bring the 3 down. The inside $2x+1$ gives one more 2.
$$3(2x+1)^2\times 2 = 6(2x+1)^2$$`,
        1.6,
      ],
      [
        "Multiply the numbers",
        x`$$\frac{9}{16}\times 6 = \frac{54}{16} = \frac{27}{8}$$
$$\frac{dV}{dx} = \frac{27\pi}{8}(2x+1)^2$$`,
        2,
      ],
    ),
    detail(
      [
        SPHERE,
        [
          x`\frac{dV}{dx} = \frac{dV}{dr}\cdot\frac{dr}{dx}`,
          "Chain rule: volume for each radius, times radius for each x.",
        ],
      ],
      [["x", "the number that decides the size"], R, V],
      [
        "The idea",
        "We go in two small jumps: from $x$ to the radius, and from the radius to the volume. Then we multiply the two rates.",
        0.5,
      ],
      [
        "Radius",
        x`$$\frac12\times\frac32 = \frac34$$
$$r = \frac34(2x+1)$$`,
        0.8,
      ],
      [
        "First jump: dr/dx",
        x`$2x+1$ becomes 2.
$$\frac34\times 2 = \frac32$$
$$\frac{dr}{dx} = \frac32$$`,
        1,
      ],
      ["Second jump: dV/dr", x`$$\frac{dV}{dr} = 4\pi r^2$$`, 1.2],
      [
        "Multiply",
        x`$$4\times\frac32 = 6$$
$$\frac{dV}{dx} = 6\pi r^2$$`,
        1.6,
      ],
      [
        "Write it with x",
        x`$$r^2 = \frac{9}{16}(2x+1)^2$$
$$6\times\frac{9}{16} = \frac{54}{16} = \frac{27}{8}$$
$$\frac{dV}{dx} = \frac{27\pi}{8}(2x+1)^2$$`,
        2,
      ],
    ),
  ],
  "14": [
    detail(
      [
        [x`V = \frac13\pi r^2h`, "Volume of a cone."],
        ["r = 6h", "The height is one-sixth of the radius."],
        POWER,
      ],
      [
        ["r", "the radius of the base"],
        ["h", "the height of the sand cone"],
        V,
        RATE("h", "the height"),
      ],
      [
        "Picture the question",
        x`Sand falls from a pipe and makes a flat cone. In each second 12 cm³ of sand come.
$$\frac{dV}{dt} = 12$$
$$h = 4$$`,
        2,
      ],
      [
        "Two letters are too many",
        x`The volume has $r$ and $h$. But we want only $h$. The question helps: the height is one-sixth of the radius. So the radius is 6 times the height.
$$r = 6h$$`,
        2.5,
      ],
      [
        "Write the volume with h only",
        x`$$r^2 = 6h\times 6h = 36h^2$$
$$V = \frac13\pi\times 36h^2\times h$$
$$V = 12\pi h^3$$`,
        3,
      ],
      [
        "Differentiate",
        x`Bring the 3 down.
$$12\times 3 = 36$$
$$\frac{dV}{dt} = 36\pi h^2\cdot\frac{dh}{dt}$$`,
        3.5,
      ],
      [
        "Square the height",
        x`$$4\times 4 = 16$$
$$36\times 16 = 576$$`,
        4,
      ],
      [
        "Put the numbers",
        x`$$12 = 576\pi\cdot\frac{dh}{dt}$$
Divide by $576\pi$. Then divide top and bottom by 12.
$$\frac{dh}{dt} = \frac{12}{576\pi} = \frac{1}{48\pi}$$`,
        4,
      ],
      [
        "Is this possible?",
        x`$\dfrac{1}{48\pi}$ is about 0.007 cm in each second. That is very slow. But the cone is already 48 cm wide, so the sand makes only a thin layer.`,
        4,
      ],
    ),
  ],
  "15": [
    detail(
      [
        [
          x`MC = \frac{dC}{dx}`,
          "Marginal cost: what about one more unit costs.",
        ],
        POWER,
      ],
      [
        ["x", "the number of units that are made"],
        ["C(x)", "the total cost in rupees"],
        ["MC", "the marginal cost"],
      ],
      [
        "What does marginal cost mean?",
        "A factory has made 17 toys. How much does **one more** toy cost? This is the marginal cost. It is the derivative of the total cost.",
        6,
      ],
      [
        "Differentiate the first part",
        x`Bring the 3 down.
$$0.007\times 3 = 0.021$$
$0.007x^3$ becomes $0.021x^2$.`,
        8,
      ],
      [
        "Differentiate the second part",
        x`Bring the 2 down.
$$0.003\times 2 = 0.006$$
$-0.003x^2$ becomes $-0.006x$.`,
        10,
      ],
      [
        "The last two parts",
        x`$15x$ becomes 15. The number 4000 never changes, so it becomes 0.
$$MC = 0.021x^2-0.006x+15$$`,
        12,
      ],
      ["Square 17", x`$$17\times 17 = 289$$`, 17],
      [
        "Calculate each part",
        x`$$0.021\times 289 = 6.069$$
$$0.006\times 17 = 0.102$$`,
        17,
      ],
      [
        "Put them together",
        x`$$6.069-0.102+15 = 20.967$$
One more unit costs about ₹ 20.97.`,
        17,
      ],
    ),
  ],
  "16": [
    detail(
      [
        [
          x`MR = \frac{dR}{dx}`,
          "Marginal revenue: the money that about one more unit brings.",
        ],
        POWER,
      ],
      [
        ["x", "the number of units that are sold"],
        ["R(x)", "the total revenue: all money that comes in"],
      ],
      [
        "What does marginal revenue mean?",
        "A shop has sold 7 toys. How much money does **one more** toy bring? This is the marginal revenue. It is the derivative of the total revenue.",
        3,
      ],
      [
        "Differentiate the first part",
        x`Bring the 2 down.
$$13\times 2 = 26$$
$13x^2$ becomes $26x$.`,
        4,
      ],
      [
        "The other parts",
        x`$26x$ becomes 26. The number 15 becomes 0.
$$MR = 26x+26$$`,
        5,
      ],
      ["Put x = 7", x`$$26\times 7 = 182$$`, 7],
      [
        "Add",
        x`$$182+26 = 208$$
One more unit brings about ₹ 208.`,
        7,
      ],
    ),
  ],
  "17": [
    detail(
      [CIRCLE, POWER],
      [R, A, [x`\frac{dA}{dr}`, "area for each cm of radius"]],
      [
        "What do we need?",
        x`“With respect to its radius” means: find $\dfrac{dA}{dr}$. There is no time here.`,
        3,
      ],
      ["Write the area", x`$$A = \pi r^2$$`, 4],
      [
        "Differentiate",
        x`Bring the 2 down. $\pi$ waits in front.
$$\frac{dA}{dr} = 2\pi r$$`,
        5,
      ],
      [
        "Put r = 6",
        x`$$2\times 6 = 12$$
The rate is $12\pi$. Look at the options: this is (B).`,
        6,
      ],
    ),
  ],
  "18": [
    detail(
      [
        [
          x`MR = \frac{dR}{dx}`,
          "Marginal revenue: the money that about one more unit brings.",
        ],
        POWER,
      ],
      [
        ["x", "the number of units that are sold"],
        ["R(x)", "the total revenue in rupees"],
      ],
      [
        "What do we need?",
        x`Marginal revenue means the derivative of the revenue. We need it at $x = 15$.`,
        5,
      ],
      [
        "Differentiate each part",
        x`$3x^2$ becomes $6x$, because $3\times 2 = 6$. $36x$ becomes 36. The 5 becomes 0.
$$MR = 6x+36$$`,
        8,
      ],
      ["Put x = 15", x`$$6\times 15 = 90$$`, 15],
      [
        "Add",
        x`$$90+36 = 126$$
Look at the options: this is (D).`,
        15,
      ],
    ),
  ],
};
