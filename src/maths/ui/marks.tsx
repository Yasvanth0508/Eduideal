"use client";

import React from "react";
import { Check } from "lucide-react";
import { useProgress } from "../lib/progress";

/** Green tick for a finished part. */
export function Tick({ id }: { id: string }) {
  const { done } = useProgress();
  return done.includes(id) ? (
    <Check
      size={16}
      strokeWidth={3}
      className="inline shrink-0 text-[var(--green)]"
      aria-label="Done"
    />
  ) : null;
}
/** "5 of 16" with a thin line. */
export function Bar({ ids, unit }: { ids: string[]; unit: string }) {
  const { done } = useProgress();
  const count = ids.filter((id) => done.includes(id)).length;
  return (
    <div className="mt-3">
      <div className="h-1.5 overflow-hidden rounded-full bg-[#e4ebf6]">
        <div
          className="h-full rounded-full bg-[var(--green)]"
          style={{ width: `${(count / ids.length) * 100}%` }}
        />
      </div>
      <p className="mt-1 text-[12.5px] text-[var(--soft)]">
        {count} of {ids.length} {unit}
      </p>
    </div>
  );
}
export function Solved({ ids, unit }: { ids: string[]; unit: string }) {
  const { score } = useProgress();
  const total = ids.reduce((sum, id) => sum + (score[id] ?? 0), 0);
  return (
    <p className="mt-3 text-[12.5px] text-[var(--soft)]">
      {ids.length} variations, {total} {unit}
    </p>
  );
}
