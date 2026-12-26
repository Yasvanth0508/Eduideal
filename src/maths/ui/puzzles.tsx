"use client";

import React, { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { puzzles, slips } from "../chapters/relations-and-functions/extras";
import { finish } from "../lib/progress";
import { dice } from "../lib/random";
import type { Puzzle, Slip } from "../lib/types";
import { Tick } from "./marks";
import { Say } from "./text";

/** Lines of a proof in a wrong order that never equals the right one. */
export function mixed(puzzle: Puzzle, round = 1) {
  const d = dice(puzzle.id.length * 7 + round);
  const order = puzzle.lines.map((_, i) => i);
  for (;;) {
    const next = d.shuffle(order);
    if (next.some((v, i) => v !== i) && next[0] !== 0) return next;
  }
}

function Order({ puzzle }: { puzzle: Puzzle }) {
  const [round, setRound] = useState(1);
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const order = mixed(puzzle, round);
  const done = placed === puzzle.lines.length;
  const take = (i: number) => {
    // Two lines may have the same words; then either of them is right.
    if (puzzle.lines[i] === puzzle.lines[placed]) {
      setWrong(null);
      setPlaced(placed + 1);
      if (placed + 1 === puzzle.lines.length) finish(`puzzle:${puzzle.id}`);
    } else setWrong(i);
  };
  return (
    <div>
      <p className="text-[16.5px] leading-8">
        <b>Prove: </b>
        <Say>{puzzle.prove}</Say>
      </p>
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ol className="mx-squares mx-margin min-h-40 rounded-xl border border-[var(--line)] py-3 pr-3">
          {puzzle.lines.slice(0, placed).map((line, i) => (
            <li key={i} className="mx-rise py-1 text-[15.5px] leading-8">
              <Say>{line}</Say>
            </li>
          ))}
          {!done && (
            <li className="mx-pen py-1 text-[20px] text-[var(--soft)]">
              Which line comes {placed ? "next" : "first"}?
            </li>
          )}
        </ol>
        <div>
          {done ? (
            <div className="mx-rise rounded-xl bg-[var(--green-tint)] p-4">
              <p className="mx-pen text-[24px] text-[var(--green)]">
                The proof is complete.
              </p>
              <p className="mt-1 text-[15.5px] leading-7">
                <Say>{puzzle.after}</Say>
              </p>
              <button
                type="button"
                onClick={() => {
                  setPlaced(0);
                  setRound(round + 1);
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--blue)]"
              >
                <RotateCcw size={15} /> Do it once more
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {order
                .filter((i) => i >= placed)
                .map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => take(i)}
                    className={`rounded-lg border-2 px-3.5 py-2 text-left text-[15.5px] leading-7 ${wrong === i ? "border-[var(--red)] bg-[var(--red-tint)]" : "border-[var(--line)] bg-white hover:border-[var(--blue)]"}`}
                  >
                    <Say>{puzzle.lines[i]}</Say>
                  </button>
                ))}
              <p
                aria-live="polite"
                className="mx-pen min-h-7 text-[20px] text-[var(--red)]"
              >
                {wrong === null
                  ? ""
                  : "Not yet. What do you know at this point?"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Find({ slip }: { slip: Slip }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const found = chosen === slip.wrong;
  return (
    <div>
      <p className="text-[16.5px] leading-8">
        <b>Claim: </b>
        <Say>{slip.claim}</Say>
      </p>
      <p className="mt-1 text-[14.5px] text-[var(--soft)]">
        One line is wrong. Tap the first wrong line.
      </p>
      <ol className="mx-squares mx-margin mt-3 rounded-xl border border-[var(--line)] py-2.5 pr-3">
        {slip.lines.map((line, i) => {
          const tone =
            found && i === slip.wrong
              ? "bg-[var(--red-tint)] text-[var(--red)]"
              : chosen === i
                ? "bg-[#fff7d6]"
                : "hover:bg-[var(--blue-tint)]";
          return (
            <li key={i}>
              <button
                type="button"
                disabled={found}
                onClick={() => {
                  setChosen(i);
                  if (i === slip.wrong) finish(`slip:${slip.id}`);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-[15.5px] leading-8 ${tone}`}
              >
                <span>
                  <Say>{line}</Say>
                </span>
                {found && i === slip.wrong && (
                  <X size={19} strokeWidth={3} className="shrink-0" />
                )}
                {found && i < slip.wrong && (
                  <Check size={17} className="shrink-0 text-[var(--green)]" />
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <p
        aria-live="polite"
        className="mx-pen mt-1.5 min-h-7 text-[20px] text-[var(--red)]"
      >
        {chosen !== null && !found
          ? chosen < slip.wrong
            ? "This line is fine. Look further down."
            : "The mistake comes earlier."
          : ""}
      </p>
      {found && (
        <div className="mx-rise grid grid-cols-1 gap-3 sm:grid-cols-2">
          <p className="rounded-xl bg-[var(--red-tint)] p-4 text-[15.5px] leading-7">
            <b>What went wrong: </b>
            <Say>{slip.why}</Say>
          </p>
          <p className="rounded-xl bg-[var(--green-tint)] p-4 text-[15.5px] leading-7">
            <b>Correct: </b>
            <Say>{slip.repair}</Say>
          </p>
        </div>
      )}
    </div>
  );
}

/** Row of names above, the chosen one below. */
function Pager<T extends { id: string; title: string }>({
  list,
  kind,
  children,
}: {
  list: T[];
  kind: string;
  children: (item: T) => React.ReactNode;
}) {
  const [at, setAt] = useState(0);
  return (
    <div>
      <div
        className="mb-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Choose"
      >
        {list.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`flex items-center gap-1.5 rounded-lg border-2 px-3.5 py-1.5 text-[14.5px] font-semibold ${i === at ? "border-[var(--blue)] bg-[var(--blue-tint)] text-[var(--blue)]" : "border-[var(--line)] bg-white text-[var(--soft)]"}`}
          >
            {item.title} <Tick id={`${kind}:${item.id}`} />
          </button>
        ))}
      </div>
      <React.Fragment key={at}>{children(list[at])}</React.Fragment>
      {at < list.length - 1 && (
        <button
          type="button"
          onClick={() => setAt(at + 1)}
          className="mt-5 text-[15px] font-semibold text-[var(--blue)]"
        >
          Next one →
        </button>
      )}
    </div>
  );
}
export const Puzzles = () => (
  <Pager list={puzzles} kind="puzzle">
    {(puzzle) => <Order puzzle={puzzle} />}
  </Pager>
);
export const Slips = () => (
  <Pager list={slips} kind="slip">
    {(slip) => <Find slip={slip} />}
  </Pager>
);
