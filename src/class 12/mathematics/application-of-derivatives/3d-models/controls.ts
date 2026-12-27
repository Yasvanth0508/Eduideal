import { num, type Control } from "../../shared/frames";

/** Sliders shared by the 3D models and the question pages. */
export const cube: Record<"edge" | "volume", Control> = {
  edge: {
    id: "x",
    label: "Edge of the cube",
    unit: "cm",
    min: 2,
    max: 14,
    step: 0.1,
    initial: 5,
  },
  volume: {
    id: "w",
    label: "Edge of the cube",
    unit: "cm",
    min: 2,
    max: 14,
    step: 0.1,
    initial: 5,
  },
};
export const balloon: Record<"pump" | "skin" | "bubble" | "stretch", Control> =
  {
    pump: {
      id: "r",
      label: "Radius of the balloon",
      unit: "cm",
      min: 4,
      max: 20,
      step: 0.1,
      initial: 6,
    },
    skin: {
      id: "s",
      label: "Radius of the balloon",
      unit: "cm",
      min: 3,
      max: 12,
      step: 0.1,
      initial: 5,
    },
    bubble: {
      id: "b",
      label: "Radius of the bubble",
      unit: "cm",
      min: 0.3,
      max: 2.6,
      step: 0.05,
      initial: 0.6,
    },
    stretch: {
      id: "x",
      label: "Value of x",
      min: 0,
      max: 3,
      step: 0.05,
      initial: 0.5,
    },
  };
export const cone: Control = {
  id: "h",
  label: "Height of the sand cone",
  unit: "cm",
  min: 1,
  max: 6,
  step: 0.05,
  initial: 2,
};

type Row = [label: string, value: string];
const PI = Math.PI;
export const cubeRows = {
  edge: (x: number): Row[] => [
    ["Volume V = x³", `${num(x ** 3, 0)} cm³`],
    ["Edge grows", "3 cm/s"],
    ["dV/dt = 3x² × 3", `${num(9 * x * x, 0)} cm³/s`],
  ],
  volume: (x: number): Row[] => [
    ["Volume grows", "8 cm³/s"],
    ["Surface S = 6x²", `${num(6 * x * x, 0)} cm²`],
    ["dS/dt = 32/x", `${num(32 / x, 2)} cm²/s`],
  ],
};
export const balloonRows = {
  pump: (r: number): Row[] => [
    ["Gas pumped in", "900 cm³/s"],
    ["Volume (4/3)πr³", `${num((4 / 3) * PI * r ** 3, 0)} cm³`],
    ["dr/dt = 225/(πr²)", `${num(225 / (PI * r * r), 2)} cm/s`],
  ],
  skin: (r: number): Row[] => [
    ["Volume (4/3)πr³", `${num((4 / 3) * PI * r ** 3, 0)} cm³`],
    ["dV/dr = 4πr²", `${num(4 * r * r, 0)}π cm³/cm`],
  ],
  bubble: (r: number): Row[] => [
    ["Radius grows", "0.5 cm/s"],
    ["dV/dt = 4πr² × ½", `${num(2 * r * r, 2)}π cm³/s`],
  ],
  stretch: (x: number): Row[] => [
    ["Diameter 3(2x + 1)/2", num(1.5 * (2 * x + 1), 2)],
    ["Radius 3(2x + 1)/4", num(0.75 * (2 * x + 1), 2)],
    ["dV/dx = 27π(2x + 1)²/8", `${num((27 / 8) * (2 * x + 1) ** 2, 2)}π`],
  ],
};
export const coneRows = (h: number): Row[] => [
  ["Radius r = 6h", `${num(6 * h, 1)} cm`],
  ["Sand poured in", "12 cm³/s"],
  ["dh/dt = 1/(3πh²)", `${num(1 / (3 * PI * h * h), 4)} cm/s`],
];
