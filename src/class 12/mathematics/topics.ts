import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const lesson = (topic: number) =>
  dynamic(() =>
    import("./application-of-derivatives/lesson").then((m) => m.topic(topic)),
  );
const derivatives = {
  "rate-of-change-of-quantities": lesson(1),
  "increasing-and-decreasing-functions": lesson(2),
  "maxima-and-minima": lesson(3),
};
const integralsLesson = (topic: number) =>
  dynamic(() =>
    import("./application-of-integrals/lesson").then((m) => m.topic(topic)),
  );
const integrals = {
  "area-under-simple-curves": integralsLesson(1),
  "curves-that-cross-the-axis": integralsLesson(2),
};
/** Topic pages, by chapter slug and by chapter id. */
export const mathematicsTopicPages: Record<
  string,
  Record<string, ComponentType>
> = {
  "application-of-derivatives": derivatives,
  "math-c06": derivatives,
  "application-of-integrals": integrals,
  "math-c08": integrals,
};
