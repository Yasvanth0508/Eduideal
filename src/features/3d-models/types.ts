import React from "react";
import type { Model3DItem } from "@/class 12/model-resolver";

export type { Model3DItem };

export interface ThreeDModelsViewProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  initialModelSlug?: string | null;
}
