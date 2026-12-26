"use client";

import React from "react";
import { Check, X } from "lucide-react";
import type { Flag, Truth } from "../lib/types";

export const FLAGS: Record<Flag, string> = {
  r: "Reflexive",
  s: "Symmetric",
  t: "Transitive",
  one: "One-one",
  onto: "Onto",
};
const ORDER: Flag[] = ["r", "s", "t", "one", "onto"];
export const flagsOf = (truth: Truth) => ORDER.filter((flag) => flag in truth);

/** Lamps that switch on when a property is settled. */
export function Lamps({ truth, settled }: { truth: Truth; settled: Flag[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Properties">
      {flagsOf(truth).map((flag) => {
        const known = settled.includes(flag);
        const yes = truth[flag];
        return (
          <li
            key={flag}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-semibold ${
              !known
                ? "border-dashed border-[#b9c6dc] text-[var(--soft)]"
                : yes
                  ? "border-[var(--green)] bg-[var(--green-tint)] text-[var(--green)]"
                  : "border-[var(--red)] bg-[var(--red-tint)] text-[var(--red)]"
            }`}
          >
            {known ? (
              yes ? (
                <Check size={15} />
              ) : (
                <X size={15} />
              )
            ) : (
              <span>?</span>
            )}
            {FLAGS[flag]}
            <span className="sr-only">
              {known ? (yes ? "yes" : "no") : "not known yet"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Yes or no for every property. */
export function FlagInput({
  truth,
  value,
  onChange,
  checked,
}: {
  truth: Truth;
  value: Truth;
  onChange: (next: Truth) => void;
  checked: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-2">
      {flagsOf(truth).map((flag) => (
        <div key={flag} className="flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold">{FLAGS[flag]}?</span>
          <span className="flex gap-1.5" role="group" aria-label={FLAGS[flag]}>
            {[true, false].map((answer) => {
              const chosen = value[flag] === answer;
              const right = truth[flag] === answer;
              return (
                <button
                  key={String(answer)}
                  type="button"
                  aria-pressed={chosen}
                  disabled={checked}
                  onClick={() => onChange({ ...value, [flag]: answer })}
                  className={`min-w-16 rounded-lg border-2 px-3 py-1.5 text-[14px] font-semibold ${
                    checked && right
                      ? "border-[var(--green)] bg-[var(--green-tint)] text-[var(--green)]"
                      : checked && chosen
                        ? "border-[var(--red)] bg-[var(--red-tint)] text-[var(--red)]"
                        : chosen
                          ? "border-[var(--blue)] bg-[var(--blue-tint)] text-[var(--blue)]"
                          : "border-[var(--line)] bg-white text-[var(--soft)]"
                  }`}
                >
                  {answer ? "Yes" : "No"}
                </button>
              );
            })}
          </span>
        </div>
      ))}
    </div>
  );
}
