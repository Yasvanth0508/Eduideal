"use client";

import React from "react";
import FlashCardHub from "./flash-card-hub";
import { flashCardGroups } from "./flash-card-groups";

/** Used by index.ts for per-topic routes: one deck, same viewer */
export function FlashCardGroupPage({ slug }: { slug: string }) {
  const group = flashCardGroups.find((g) => g.slug === slug);
  if (!group) return null;
  return (
    <FlashCardHub
      title={group.title}
      subtitle={group.description}
      parentTitle="Chemical Kinetics"
      groups={[group]}
    />
  );
}