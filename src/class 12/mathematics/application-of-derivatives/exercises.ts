import { withDetails, type Exercise } from "../shared/exercises";
import { details61 } from "./detailed-solutions/exercise-6-1";
import { details62 } from "./detailed-solutions/exercise-6-2";
import { details63 } from "./detailed-solutions/exercise-6-3";
import { detailsMisc6 } from "./detailed-solutions/miscellaneous";
import { exercise61 } from "./exercise-6-1";
import { exercise62 } from "./exercise-6-2";
import { exercise63 } from "./exercise-6-3";
import { miscellaneous6 } from "./miscellaneous";
import { patterns61, patterns62, patterns63, patternsMisc6 } from "./patterns";

export const derivativesExercises: Exercise[] = [
  { ...withDetails(exercise61, details61), patterns: patterns61 },
  { ...withDetails(exercise62, details62), patterns: patterns62 },
  { ...withDetails(exercise63, details63), patterns: patterns63 },
  { ...withDetails(miscellaneous6, detailsMisc6), patterns: patternsMisc6 },
];
