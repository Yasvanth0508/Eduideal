import type { Way } from "./exercises";
import type { Story } from "./frames";

/** Gives every step a place on the slider. */
export function spread(story: Story, ways: Way[]): Way[] {
  const { min, max } = story.control;
  const put = <S extends { at?: number }>(list: S[]): S[] =>
    list.map((step, i) => ({
      ...step,
      at:
        step.at ??
        Number(
          (
            min +
            (max - min) *
              (list.length > 1 ? 0.15 + (0.7 * i) / (list.length - 1) : 0.5)
          ).toFixed(3),
        ),
    }));
  return ways.map((way) => ({
    ...way,
    steps: put(way.steps),
    detail: way.detail && { ...way.detail, steps: put(way.detail.steps) },
  }));
}
