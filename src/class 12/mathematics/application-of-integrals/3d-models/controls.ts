import {
  ellipse169,
  ellipse49,
  cubeCurve,
  sineWave,
  strips,
} from "../2d-frames/regions";

/** Sliders and numbers of the 2D frames, used again by the 3D models. */
export const loaf = { strips };
export const plate = { wide: ellipse169, high: ellipse49 };
export const waves = { sine: sineWave, cube: cubeCurve };
