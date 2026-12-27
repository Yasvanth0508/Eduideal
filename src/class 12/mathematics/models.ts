import type { Model3DItem } from "../chemistry/aldehydes-ketones-acids/3d-models";
import { derivatives3DModels } from "./application-of-derivatives/3d-models";
import { integrals3DModels } from "./application-of-integrals/3d-models";
import { geometry3DModels } from "./three-dimensional-geometry/3d-models";

/** 3D models, by chapter slug and by chapter id. */
export const mathematics3DModels: Record<string, Model3DItem[]> = {
  "application-of-derivatives": derivatives3DModels,
  "math-c06": derivatives3DModels,
  "application-of-integrals": integrals3DModels,
  "math-c08": integrals3DModels,
  "three-dimensional-geometry": geometry3DModels,
  "math-c11": geometry3DModels,
};
