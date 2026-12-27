import { none5, solve12, triple4 } from "../2d-frames/boards";
import type { Control, Story } from "../../shared/frames";

/** The model has its own slider. */
const own = (
  story: Story,
  control: Omit<Control, "id" | "min" | "initial">,
  readouts: Story["readouts"],
): Story => ({
  ...story,
  control: { id: "part", min: 0, initial: 0, ...control },
  readouts,
});
const step = (v: number) => Math.min(3, 1 + Math.floor(v + 1e-6));
export const boxes = {
  cube: own(
    triple4,
    {
      label: "Make all edges longer",
      max: 2,
      step: 0.02,
      display: (v) => `${step(v)} times`,
    },
    (v) => {
      const k = step(v);
      return [
        ["Edges", `${k} times as long`],
        ["Boxes", `${k} × ${k} × ${k} = ${k ** 3}`],
        ["Volume", `${k ** 3} · |A| = ${4 * k ** 3}`],
      ];
    },
  ),
};
const planes = (story: Story, end: string) =>
  own(
    story,
    {
      label: "Add one plane after the other",
      max: 4,
      step: 0.05,
      display: (v) =>
        v <= 3 ? `${Math.max(1, Math.ceil(v - 1e-6))} of 3` : "together",
    },
    (v) => [
      ["Planes", String(Math.min(3, Math.ceil(v - 1e-6)))],
      ["Common point", v > 3.5 ? end : "?"],
    ],
  );
export const flats = {
  point: planes(solve12, "(2, −1, 1)"),
  gap: planes(none5, "none"),
};
