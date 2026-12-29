import { withDetails, type Exercise } from "../shared/exercises";
import { details111 } from "./detailed-solutions/exercise-11-1";
import { details112 } from "./detailed-solutions/exercise-11-2";
import { detailsMisc11 } from "./detailed-solutions/miscellaneous";
import { exercise111 } from "./exercise-11-1";
import { exercise112 } from "./exercise-11-2";
import { miscellaneous11 } from "./miscellaneous";
import { patterns111, patterns112, patternsMisc11 } from "./patterns";

export const geometryExercises: Exercise[] = [
  { ...withDetails(exercise111, details111), patterns: patterns111 },
  { ...withDetails(exercise112, details112), patterns: patterns112 },
  { ...withDetails(miscellaneous11, detailsMisc11), patterns: patternsMisc11 },
];
