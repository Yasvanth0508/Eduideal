"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Check, Eye, RefreshCw, X } from "lucide-react";
import { variation as find } from "../chapters/relations-and-functions";
import { rule, show as write } from "../lib/expr";
import { score, useProgress } from "../lib/progress";
import { judge, type Pair } from "../lib/relation";
import type { Flag, Input, Show, Truth } from "../lib/types";
import { Picture } from "../visuals/picture";
import { RelationPicture } from "../visuals/relation-picture";
import { FlagInput, flagsOf, Lamps } from "./flags";
import { Say, Tex } from "./text";

/** Reads "0.5", "-3" or "1/2". */
export function number(text: string) {
  const clean = text.trim().replace(",", ".").replace("−", "-");
  const parts = /^(-?\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?$/.exec(clean);
  if (!parts) return NaN;
  return Number(parts[1]) / (parts[2] ? Number(parts[2]) : 1);
}
/** Do these numbers break the property? */
export function breaks(
  input: Extract<Input, { is: "break" }>,
  values: number[],
) {
  const test = rule(input.rule);
  const [a, b, c] = values;
  return input.property === "r"
    ? !test(a, a)
    : input.property === "s"
      ? test(a, b) && !test(b, a)
      : test(a, b) && test(b, c) && !test(a, c);
}
const LETTERS = ["a", "b", "c"];
const box =
  "w-full rounded-lg border-2 border-[var(--line)] bg-white px-3 py-2 text-[17px] focus:border-[var(--blue)]";

function Round({
  id,
  seed,
  onNext,
}: {
  id: string;
  seed: number;
  onNext: () => void;
}) {
  const twist = useMemo(() => find(id).make(seed), [id, seed]);
  const { input, steps } = twist;
  const [flags, setFlags] = useState<Truth>({});
  const [chosen, setChosen] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const size = input.is === "break" ? { r: 1, s: 2, t: 3 }[input.property] : 0;
  const [tries, setTries] = useState<string[]>(Array(size).fill(""));
  const [pairs, setPairs] = useState<Pair[]>(
    input.is === "build" ? (input.start ?? []) : [],
  );
  const [result, setResult] = useState<"right" | "wrong" | "shown" | null>(
    null,
  );
  const [step, setStep] = useState(0);
  const over = result === "right" || result === "shown";

  const values = tries.map(number);
  const ready =
    input.is === "flags"
      ? flagsOf(input.truth).every((flag) => flags[flag] !== undefined)
      : input.is === "choice"
        ? chosen !== null
        : input.is === "number"
          ? !Number.isNaN(number(text))
          : input.is === "picks"
            ? picked.length > 0
            : input.is === "break"
              ? values.every((v) => !Number.isNaN(v))
              : pairs.length > 0;
  const truth =
    input.is === "build" ? { ...judge(input.labels.length, pairs) } : null;
  const correct = () => {
    switch (input.is) {
      case "flags":
        return flagsOf(input.truth).every(
          (flag) => flags[flag] === input.truth[flag],
        );
      case "choice":
        return chosen === input.right;
      case "number":
        return Math.abs(number(text) - input.right) < 1e-6;
      case "picks":
        return (
          picked.length === input.right.length &&
          input.right.every((v) =>
            picked.includes(input.items.indexOf(String(v))),
          )
        );
      case "break":
        return breaks(input, values);
      case "build":
        return (["r", "s", "t"] as const).every(
          (flag) => truth![flag] === input.want[flag],
        );
    }
  };
  const check = () => {
    if (correct()) {
      setResult("right");
      if (result === null) score(id);
    } else setResult("wrong");
  };
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      if (result === "wrong") setResult(null);
    };
  const setAny = change((next: () => void) => next());

  /** The picture must not give the answer away. */
  const plain: Show = twist.picture?.kind === "chain" ? { known: 1 } : {};
  const shown = over ? (steps[step]?.show ?? {}) : plain;
  const words = (p: number, q: number) =>
    input.is === "break"
      ? input.say.replaceAll("{a}", write(p)).replaceAll("{b}", write(q))
      : "";
  const trial =
    input.is === "break" && ready
      ? (input.property === "r"
          ? [[0, 0]]
          : input.property === "s"
            ? [
                [0, 1],
                [1, 0],
              ]
            : [
                [0, 1],
                [1, 2],
                [0, 2],
              ]
        ).map(([p, q]) => ({
          text: words(values[p], values[q]),
          ok: rule(input.rule)(values[p], values[q]),
        }))
      : [];
  const settled = steps
    .slice(0, step + 1)
    .flatMap((item): Flag[] => item.settles ?? []);
  const wide = input.is === "build" ? !over : !!twist.picture;

  return (
    <div
      className={`grid grid-cols-1 gap-5 ${wide || twist.picture ? "lg:grid-cols-2" : ""}`}
    >
      <div className="min-w-0">
        <p className="text-[16.5px] leading-8">
          <Say>{twist.ask}</Say>
        </p>
        <div className="mt-4">
          {input.is === "flags" && (
            <FlagInput
              truth={input.truth}
              value={flags}
              onChange={change(setFlags)}
              checked={over}
            />
          )}
          {input.is === "choice" && (
            <div className="grid grid-cols-1 gap-2">
              {input.options.map((option, i) => {
                const state =
                  over && i === input.right
                    ? "right"
                    : result === "wrong" && chosen === i
                      ? "wrong"
                      : chosen === i
                        ? "chosen"
                        : "";
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={over}
                    aria-pressed={chosen === i}
                    onClick={() => change(setChosen)(i)}
                    className={`rounded-lg border-2 px-4 py-2 text-left text-[16px] ${{ right: "border-[var(--green)] bg-[var(--green-tint)]", wrong: "border-[var(--red)] bg-[var(--red-tint)]", chosen: "border-[var(--blue)] bg-[var(--blue-tint)]", "": "border-[var(--line)] bg-white" }[state]}`}
                  >
                    <Say>{option}</Say>
                  </button>
                );
              })}
            </div>
          )}
          {input.is === "number" && (
            <input
              aria-label="Your answer"
              inputMode="text"
              placeholder="Your answer"
              disabled={over}
              value={text}
              onChange={(event) => change(setText)(event.target.value)}
              onKeyDown={(event) =>
                event.key === "Enter" && ready && !over && check()
              }
              className={`${box} max-w-52`}
            />
          )}
          {input.is === "picks" && (
            <div className="flex flex-wrap gap-2">
              {input.items.map((item, i) => {
                const should = input.right.map(String).includes(item);
                const on = picked.includes(i);
                return (
                  <button
                    key={item}
                    type="button"
                    disabled={over}
                    aria-pressed={on}
                    onClick={() =>
                      change(setPicked)(
                        on ? picked.filter((v) => v !== i) : [...picked, i],
                      )
                    }
                    className={`min-w-11 rounded-lg border-2 px-3 py-2 text-[16px] font-semibold ${over && should ? "border-[var(--green)] bg-[var(--green-tint)] text-[var(--green)]" : on ? "border-[var(--blue)] bg-[var(--blue-tint)] text-[var(--blue)]" : "border-[var(--line)] bg-white"}`}
                  >
                    {item.replace("-", "−")}
                  </button>
                );
              })}
            </div>
          )}
          {input.is === "break" && (
            <div>
              <div className="flex max-w-md gap-3">
                {tries.map((value, i) => (
                  <label
                    key={i}
                    className="flex flex-1 items-center gap-2 text-[16px]"
                  >
                    <Say>{`$${LETTERS[i]} =$`}</Say>
                    <input
                      aria-label={LETTERS[i]}
                      disabled={over}
                      value={value}
                      placeholder="?"
                      onChange={(event) =>
                        change(setTries)(
                          tries.map((old, k) =>
                            k === i ? event.target.value : old,
                          ),
                        )
                      }
                      className={box}
                    />
                  </label>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-[var(--soft)]">
                Decimals and fractions such as 1/2 are allowed.
              </p>
              {trial.length > 0 && (
                <ul className="mt-2 grid grid-cols-1 gap-1 text-[15px]">
                  {trial.map(({ text: line, ok }, i) => (
                    <li
                      key={i}
                      className={
                        ok ? "text-[var(--green)]" : "text-[var(--red)]"
                      }
                    >
                      {ok ? (
                        <Check size={16} className="mr-1.5 inline" />
                      ) : (
                        <X size={16} className="mr-1.5 inline" />
                      )}
                      {line} is {ok ? "true" : "false"}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {input.is === "build" && !over && (
            <div className="grid grid-cols-1 gap-3">
              <Lamps truth={truth!} settled={["r", "s", "t"]} />
              <button
                type="button"
                onClick={() => setAny(() => setPairs([]))}
                className="justify-self-start text-[14px] font-semibold text-[var(--blue)]"
              >
                Remove all arrows
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {!over && (
            <button
              type="button"
              disabled={!ready}
              onClick={check}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-5 py-2.5 text-[15px] font-semibold text-white disabled:bg-[#aebfdc]"
            >
              <Check size={17} /> Check
            </button>
          )}
          {!over && (
            <button
              type="button"
              onClick={() => setResult("shown")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-[15px] font-semibold"
            >
              <Eye size={17} /> Show the solution
            </button>
          )}
          <button
            type="button"
            onClick={onNext}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[15px] font-semibold ${over ? "bg-[var(--blue)] text-white" : "border border-[var(--line)] bg-white"}`}
          >
            <RefreshCw size={16} /> New sum
          </button>
        </div>
        <p
          aria-live="polite"
          className={`mx-pen mt-2 min-h-8 text-[23px] ${result === "wrong" ? "text-[var(--red)]" : "text-[var(--green)]"}`}
        >
          {result === "right"
            ? "Correct!"
            : result === "wrong"
              ? "Not yet. Look again, or see the solution."
              : ""}
        </p>
      </div>

      {input.is === "build" && !over ? (
        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
          <RelationPicture
            items={input.labels.map((label) => ({ label }))}
            pairs={pairs}
            onToggle={(a, b) =>
              setAny(() =>
                setPairs(
                  pairs.some(([p, q]) => p === a && q === b)
                    ? pairs.filter(([p, q]) => p !== a || q !== b)
                    : [...pairs, [a, b]],
                ),
              )
            }
          />
        </div>
      ) : (
        twist.picture && (
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
              <Picture spec={twist.picture} show={shown} />
            </div>
            <p className="mx-pen mt-1 min-h-7 text-center text-[20px] text-[var(--red)]">
              {shown.note}
            </p>
          </div>
        )
      )}

      {over && (
        <div
          className={`mx-rise mx-squares rounded-xl border border-[var(--line)] p-4 sm:p-5 ${wide || twist.picture ? "lg:col-span-2" : ""}`}
        >
          <ol className="grid grid-cols-1 gap-3">
            {steps.map((item, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-pressed={i === step}
                  className={`w-full rounded-lg border-l-4 px-3 py-1.5 text-left ${i === step ? "border-[var(--blue)] bg-[var(--blue-tint)]" : "border-transparent hover:border-[var(--line)]"}`}
                >
                  <span className="mx-pen block text-[21px] leading-7 text-[var(--blue)]">
                    {i + 1}. {item.title}
                  </span>
                  <span className="block text-[15.5px] leading-7">
                    <Say>{item.say}</Say>
                  </span>
                  {item.math?.map((line) => (
                    <Tex key={line} className="mt-1">
                      {line}
                    </Tex>
                  ))}
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-b-4 border-double border-[var(--green)] pb-1.5 text-[16.5px] font-semibold">
            <span className="mx-pen mr-2 text-[21px] text-[var(--green)]">
              Answer
            </span>
            <Say>{twist.answer}</Say>
          </p>
          {input.is === "flags" && (
            <div className="mt-3">
              <Lamps truth={input.truth} settled={settled} />
            </div>
          )}
          {steps.length > 1 && (
            <p className="mt-3 text-[13px] text-[var(--soft)]">
              Tap a step. The picture shows it.{" "}
              <ArrowRight size={13} className="inline" />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Endless new sums of one type. */
export function Trainer({ id }: { id: string }) {
  const [seed, setSeed] = useState<number | null>(null);
  const progress = useProgress();
  const right = progress.score[id] ?? 0;
  if (seed === null)
    return (
      <button
        type="button"
        onClick={() => setSeed(right + 1)}
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-3 text-[15.5px] font-semibold text-white"
      >
        <RefreshCw size={17} /> Give me a new sum
      </button>
    );
  return (
    <div className="rounded-xl border-2 border-[var(--blue)] bg-white p-4 sm:p-5">
      <p className="mb-3 flex items-center justify-between gap-3 text-[13.5px] font-semibold text-[var(--soft)]">
        <span>New sum of this type</span>
        <span aria-live="polite">{right} solved</span>
      </p>
      <Round key={seed} id={id} seed={seed} onNext={() => setSeed(seed + 1)} />
    </div>
  );
}
