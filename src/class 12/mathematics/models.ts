import type { Model3DItem } from "../chemistry/aldehydes-ketones-acids/3d-models";
import { probability3DModels } from "./probability/3d-models";
import { vector3DModels } from "./vector-algebra/3d-models";
import { equation3DModels } from "./differential-equations/3d-models";
import { integration3DModels } from "./integrals/3d-models";
import { continuity3DModels } from "./continuity-and-differentiability/3d-models";
import { determinants3DModels } from "./determinants/3d-models";
import { matrices3DModels } from "./matrices/3d-models";
import { inverse3DModels } from "./inverse-trigonometric-functions/3d-models";
import { relations3DModels } from "./relations-and-functions/3d-models";
import { derivatives3DModels } from "./application-of-derivatives/3d-models";
import { integrals3DModels } from "./application-of-integrals/3d-models";
import { geometry3DModels } from "./three-dimensional-geometry/3d-models";
import { programming3DModels } from "./linear-programming/3d-models";

/** 3D models, by chapter slug and by chapter id. */
export const mathematics3DModels: Record<string, Model3DItem[]> = {
  probability: probability3DModels,
  "math-c13": probability3DModels,
  "vector-algebra": vector3DModels,
  "math-c10": vector3DModels,
  "differential-equations": equation3DModels,
  "math-c09": equation3DModels,
  integrals: integration3DModels,
  "math-c07": integration3DModels,
  "continuity-and-differentiability": continuity3DModels,
  "math-c05": continuity3DModels,
  determinants: determinants3DModels,
  "math-c04": determinants3DModels,
  matrices: matrices3DModels,
  "math-c03": matrices3DModels,
  "inverse-trigonometric-functions": inverse3DModels,
  "math-c02": inverse3DModels,
  "relations-and-functions": relations3DModels,
  "math-c01": relations3DModels,
  "application-of-derivatives": derivatives3DModels,
  "math-c06": derivatives3DModels,
  "application-of-integrals": integrals3DModels,
  "math-c08": integrals3DModels,
  "three-dimensional-geometry": geometry3DModels,
  "math-c11": geometry3DModels,
  "linear-programming": programming3DModels,
  "math-c12": programming3DModels,
};
