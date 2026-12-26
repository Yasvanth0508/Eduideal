"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Say } from "./text";

export interface Spot {
  ask: string;
  /** Id of the variation and the reason. */
  right: string;
  clue: string;
}
/** Which variation is it? Only recognise, do not solve. */
export function Spotter({
  list,
  names,
}: {
  list: Spot[];
  names: { id: string; name: string }[];
}) {
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [good, setGood] = useState(0);
  const item = list[at % list.length];
  const next = () => {
    setAt(at + 1);
    setChosen(null);
  };
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#a9bbd9] bg-white p-4 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="mx-pen text-[27px] text-[var(--blue)]">
          Which variation is it?
        </h2>
        <span className="text-[13.5px] font-semibold text-[var(--soft)]">
          {good} found
        </span>
      </div>
      <p className="text-[14.5px] text-[var(--soft)]">
        Do not solve. Only recognise the type.
      </p>
      <p className="mt-3 text-[16px] leading-8">
        <Say>{item.ask}</Say>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {names.map(({ id, name }) => {
          const tone =
            chosen === null
              ? "border-[var(--line)] hover:border-[var(--blue)]"
              : id === item.right
                ? "border-[var(--green)] bg-[var(--green-tint)] text-[var(--green)]"
                : id === chosen
                  ? "border-[var(--red)] bg-[var(--red-tint)] text-[var(--red)]"
                  : "border-[var(--line)] opacity-60";
          return (
            <button
              key={id}
              type="button"
              disabled={chosen !== null}
              onClick={() => {
                setChosen(id);
                if (id === item.right) setGood(good + 1);
              }}
              className={`rounded-lg border-2 px-3.5 py-1.5 text-[14.5px] font-semibold ${tone}`}
            >
              <Say>{name}</Say>
            </button>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="mx-rise mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] leading-7">
            <b>{chosen === item.right ? "Right. " : "Look at the clue. "}</b>
            <Say>{item.clue}</Say>
          </p>
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-4 py-2 text-[14.5px] font-semibold text-white"
          >
            Next question <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
