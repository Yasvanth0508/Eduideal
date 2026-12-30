"use client";

import React from "react";
import { BoardPracticeView } from "@/features/practice-arena/components/board-practice-view";
import type { TopicListItem } from "@/features/subjects/types";
import { solutionsQuizPool } from "../quiz/questions";
import { solutionsBoardQuestions } from "./index";

export function SolutionsPracticeView({
  chapterName,
  topics,
}: {
  chapterName: string;
  topics: TopicListItem[];
}) {
  return (
    <BoardPracticeView
      chapterName={chapterName}
      topics={topics}
      questionsByTopic={solutionsBoardQuestions}
      quizPool={solutionsQuizPool}
    />
  );
}
