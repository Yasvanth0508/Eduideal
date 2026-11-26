"use client";

import React from "react";
import { FlashCardHub } from "@/components/flash-cards";
import { flashCardGroups } from "./flash-card-groups";

export default function DAndFBlockElementsFlashCardsHub() {
  return (
    <FlashCardHub
      title="Flash Cards"
      parentTitle="d & f Block Elements"
      groups={flashCardGroups}
    />
  );
}
