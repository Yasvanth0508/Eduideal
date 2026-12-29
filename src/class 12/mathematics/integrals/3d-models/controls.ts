import { num, type Story } from "../../shared/frames";

const share = (x: number) => {
  const [s, c] = [Math.sqrt(Math.sin(x)), Math.sqrt(Math.max(0, Math.cos(x)))];
  return s / (s + c);
};
/** Water below the line y = x + 1, from −1 to 1. */
export const ramp: Story = {
  title: "f(x) = x + 1, from −1 to 1",
  control: {
    id: "ramp",
    label: "Let the water flow",
    min: -1,
    max: 1,
    step: 0.02,
    initial: 0.4,
    display: (v) => `x = ${num(v, 2)}`,
  },
  readouts: (v) => [
    ["Flow x + 1", num(v + 1, 2)],
    ["Water so far", num((v + 1) ** 2 / 2, 2)],
    ["At the end", "2"],
  ],
};
/** Two parts of a rectangle: the orange part turns onto the blue one. */
export const halves: Story = {
  title: "Two equal parts of a rectangle",
  control: {
    id: "halves",
    label: "Turn the orange part",
    min: 0,
    max: 180,
    step: 2,
    initial: 0,
    display: (v) => `${Math.round(v)}°`,
  },
  readouts: () => [
    ["Rectangle", "π/2 · 1"],
    ["Blue part", "π/4"],
    ["Orange part", "π/4"],
  ],
};
export const blue = share;
/** The road F(x) = x²/4 + C. */
export const roads: Story = {
  title: "Many roads with the same slope",
  control: {
    id: "roads",
    label: "Height C",
    min: 0,
    max: 3,
    step: 0.05,
    initial: 1,
    display: (v) => `C = ${num(v, 2)}`,
  },
  readouts: (v) => [
    ["f(x)", "2x"],
    ["Road F(x)", `x² + ${num(v, 2)}`],
    ["Slope at x = 1", "2"],
  ],
};
