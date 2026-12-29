import { track } from "../../shared/track";

const x = String.raw;
/** A nail in a wheel that rolls below a rail. */
export const wheel = track({
  title: "A wheel rolls below a rail (a = 1)",
  kind: "wheel",
  letter: "θ",
  label: "Angle θ",
  path: [x`a(\theta-\sin\theta)`, x`a(1+\cos\theta)`],
  speeds: [x`a(1-\cos\theta)`, x`-a\sin\theta`],
  slope: x`-\cot\frac{\theta}{2}`,
  rest: { a: 1 },
  t: [0.15, 6.1],
  view: { x: [-1.4, 7.7], y: [-1, 3] },
  tall: { x: [-1.2, 7.5], y: [-3, 5] },
  end: "One turn of the wheel is finished. The nail is at the rail again.",
});
/** The end of a thread that comes off a spool. */
export const thread = track({
  title: "A thread comes off a spool (a = 1)",
  kind: "spool",
  letter: "θ",
  label: "Angle θ",
  path: [x`a(\cos\theta+\theta\sin\theta)`, x`a(\sin\theta-\theta\cos\theta)`],
  speeds: [x`a\theta\cos\theta`, x`a\theta\sin\theta`],
  slope: x`\tan\theta`,
  rest: { a: 1 },
  t: [0.1, 5],
  first: 1.8,
  view: { x: [-7, 5.4], y: [-3.4, 4.4] },
  tall: { x: [-5.4, 3], y: [-3.6, 4.8] },
  end: "The slope is tan θ.",
});
