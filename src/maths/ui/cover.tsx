"use client";

import React, { useEffect, useState } from "react";
import { pairsWhere } from "../lib/relation";
import { RelationPicture } from "../visuals/relation-picture";

const items = Array.from({ length: 12 }, (_, i) => ({ label: String(i) }));
const pairs = pairsWhere(12, (a, b) => (a - b) % 3 === 0);

/** Twelve numbers that walk into three rooms. */
export function CoverPicture() {
  const [rooms, setRooms] = useState(false);
  useEffect(() => {
    const wait = window.setTimeout(() => setRooms(true), 1300);
    return () => window.clearTimeout(wait);
  }, []);
  return (
    <button
      type="button"
      onClick={() => setRooms(!rooms)}
      className="block w-full text-left"
      aria-label="Sort the numbers by their remainder after division by 3"
    >
      <div inert>
        <RelationPicture
          items={items}
          pairs={pairs}
          show={{ rooms }}
          fixedView
        />
      </div>
      <span className="mx-pen block pb-2 text-center text-[20px] text-[var(--red)]">
        {rooms
          ? "sorted by their remainder: 0, 1, 2"
          : "linked when 3 divides a − b"}
      </span>
    </button>
  );
}
