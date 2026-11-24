"use client";

import React from "react";
import { FlashCardHub } from "@/components/flash-cards";
import { flashCardGroups } from "./flash-card-groups";

export default function AldehydesKetonesAcidsFlashCardsHub() {
  return (
    <FlashCardHub
      title="Flash Cards"
      parentTitle="Aldehydes, Ketones and Carboxylic Acids"
      groups={flashCardGroups}
    />
  );
}
