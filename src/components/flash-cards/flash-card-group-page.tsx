"use client";

import React from "react";
import FlashCardHub from "./flash-card-hub";
import type { FlashCardGroup } from "./flash-card-types";

export interface FlashCardGroupPageProps {
  slug: string;
  groups: FlashCardGroup[];
  parentTitle?: string;
}

/** Used for per-topic routes: one deck, same viewer */
export function FlashCardGroupPage({
  slug,
  groups,
  parentTitle,
}: FlashCardGroupPageProps) {
  const group = groups.find((g) => g.slug === slug);
  if (!group) return null;
  return (
    <FlashCardHub
      title={group.title}
      subtitle={group.description}
      parentTitle={parentTitle}
      groups={[group]}
    />
  );
}

export default FlashCardGroupPage;
