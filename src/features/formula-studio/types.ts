import React from "react";

export interface FormulaItem {
  slug: string;
  title: string;
  description?: string;
  formula?: string;
  category?: string;
  component: React.ComponentType;
}

export interface FormulaStudioViewProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  initialFormulaSlug?: string | null;
}
