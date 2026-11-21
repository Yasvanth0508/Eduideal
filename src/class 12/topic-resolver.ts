import React from "react";
import { chemicalKineticsTopicPages } from "./chemistry/chemical-kinetics";

const TOPIC_REGISTRY: Record<string, Record<string, Record<string, React.ComponentType>>> = {
  chemistry: {
    "chemical-kinetics": chemicalKineticsTopicPages,
  },
};

/**
 * Resolves the independent React page component for a given topic.
 * Returns null if no custom page is registered.
 */
export function getTopicPageComponent(
  subjectSlug: string,
  chapterSlug: string,
  topicSlug: string
): React.ComponentType | null {
  const sub = subjectSlug.toLowerCase();
  const ch = chapterSlug.toLowerCase();
  const top = topicSlug.toLowerCase();

  return TOPIC_REGISTRY[sub]?.[ch]?.[top] || null;
}
