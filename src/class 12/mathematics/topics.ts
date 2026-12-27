import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const derivatives = {
  "rate-of-change-of-quantities": dynamic(() =>
    import("./application-of-derivatives/lesson").then((m) => m.topic(1)),
  ),
};
/** Topic pages, by chapter slug and by chapter id. */
export const mathematicsTopicPages: Record<
  string,
  Record<string, ComponentType>
> = {
  "application-of-derivatives": derivatives,
  "math-c06": derivatives,
};
