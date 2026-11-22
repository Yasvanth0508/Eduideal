"use client";

import React from "react";
import FlashCardHub from "./flash-card-hub";
import { flashCardGroups } from "./flash-card-groups";

export default function ChemicalKineticsFlashCardsHub() {
  return (
    <FlashCardHub
      title="Flash Cards"
      parentTitle="Chemical Kinetics"
      groups={flashCardGroups}
    />
  );
}
